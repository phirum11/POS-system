import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { DEFAULT_EXCHANGE_RATE } from '../config/constants'
import {
  INITIAL_BRANCHES,
  INITIAL_CUSTOMERS,
  INITIAL_HARDWARE_RECEIPT,
  INITIAL_INVENTORY,
  INITIAL_KITCHEN_TICKETS,
  INITIAL_NOTIFICATIONS,
  INITIAL_PRODUCTS,
  INITIAL_REGISTER_LABEL,
  INITIAL_STAFF_PERMISSIONS,
  INITIAL_STORE_INFO,
  INITIAL_SUPPLIERS,
  INITIAL_TABLES,
  INITIAL_TAX_PRICING,
  INITIAL_TRANSACTIONS,
  INITIAL_TRANSFERS,
  INITIAL_USER,
} from '../data'
import { normalizeLanguage } from '../i18n'
import { AppContext } from './contexts'

const LANGUAGE_STORAGE_KEY = 'khmer-pos:language'

function readStoredLanguage() {
  if (typeof window === 'undefined') return 'km'
  try {
    return normalizeLanguage(window.localStorage.getItem(LANGUAGE_STORAGE_KEY))
  } catch {
    return 'km'
  }
}

const createInitialSettings = () => ({
  storeInfo: { ...INITIAL_STORE_INFO },
  languageCurrency: {
    language: readStoredLanguage(),
    currencyDisplay: 'KHR',
    exchangeRate: DEFAULT_EXCHANGE_RATE,
  },
  taxPricing: { ...INITIAL_TAX_PRICING },
  hardwareReceipt: { ...INITIAL_HARDWARE_RECEIPT },
  staffPermissions: { ...INITIAL_STAFF_PERMISSIONS },
  sync: {
    status: 'connected',
    pendingCount: 0,
    lastSyncedAt: null,
  },
})

export const AppProvider = ({ children }) => {
  const [branch, setBranch] = useState(INITIAL_BRANCHES[0] || null)
  const [branches, setBranches] = useState(INITIAL_BRANCHES)
  const [registerLabel, setRegisterLabel] = useState(INITIAL_REGISTER_LABEL)
  const [currentUser, setCurrentUser] = useState(INITIAL_USER)
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS)
  const [toasts, setToasts] = useState([])

  // Initialized from src/data mock datasets
  const [products, setProducts] = useState(INITIAL_PRODUCTS)
  const [transactions, setTransactions] = useState(INITIAL_TRANSACTIONS)
  const [customers, setCustomers] = useState(INITIAL_CUSTOMERS)
  const [inventory, setInventory] = useState(INITIAL_INVENTORY)
  const [suppliers, setSuppliers] = useState(INITIAL_SUPPLIERS)
  const [transfers, setTransfers] = useState(INITIAL_TRANSFERS)
  const [tables, setTables] = useState(INITIAL_TABLES)
  const [kitchenTickets, setKitchenTickets] = useState(INITIAL_KITCHEN_TICKETS)
  const [settings, setSettings] = useState(createInitialSettings)

  const activeLanguage = normalizeLanguage(settings.languageCurrency.language)

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = activeLanguage
    }
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(LANGUAGE_STORAGE_KEY, activeLanguage)
      } catch {
        // Ignore storage write restrictions
      }
    }
  }, [activeLanguage])

  const notify = useCallback((message, tone = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
    setToasts((prev) => [...prev, { id, message, tone }])
  }, [])

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const toggleLanguage = useCallback(() => {
    setSettings((prev) => ({
      ...prev,
      languageCurrency: {
        ...prev.languageCurrency,
        language: prev.languageCurrency.language === 'km' ? 'en' : 'km',
      },
    }))
  }, [])

  const updateSettingsSection = useCallback((section, payload) => {
    const normalizedPayload =
      section === 'languageCurrency' && payload && 'language' in payload
        ? { ...payload, language: normalizeLanguage(payload.language) }
        : payload

    setSettings((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        ...normalizedPayload,
      },
    }))

    if (section === 'storeInfo' && payload && 'branchSummary' in payload) {
      const raw = String(payload.branchSummary || '').trim()
      if (!raw) {
        setBranch(null)
        setBranches([])
      } else {
        const parsed = raw
          .split(/[·,،\n]+/)
          .map((item) => item.trim())
          .filter(Boolean)
          .map((name, idx) => ({ id: `branch-${idx + 1}`, name }))
        setBranches(parsed)
        setBranch(parsed[0] || null)
      }
    }

    if (section === 'hardwareReceipt' && payload && 'cashDrawer' in payload) {
      setRegisterLabel(String(payload.cashDrawer || '').trim())
    }
  }, [])

  const addProduct = useCallback(
    (product) => {
      setProducts((prev) => [product, ...prev])
      setInventory((prev) => {
        if (prev.some((row) => row.sku === product.sku || row.productId === product.id)) {
          return prev
        }
        return [
          {
            id: `inv-${product.id}`,
            productId: product.id,
            name: product.name,
            sku: product.sku,
            branchName: branch?.name || branches[0]?.name || 'សាខា បឹងកេងកង',
            quantity: Number(product.stock) || 0,
            minQuantity: Number(product.minStock) || 10,
            cost: Number(product.cost) || 0,
          },
          ...prev,
        ]
      })
    },
    [branch, branches],
  )

  const updateProduct = useCallback((id, patch) => {
    setProducts((prev) => prev.map((item) => (item.id === id ? { ...item, ...patch } : item)))
  }, [])

  const addCustomer = useCallback((customer) => {
    setCustomers((prev) => [customer, ...prev])
  }, [])

  const addTransaction = useCallback((tx) => {
    setTransactions((prev) => [tx, ...prev])

    if (tx?.status === 'paid' && Array.isArray(tx.items) && tx.items.length > 0) {
      const qtyByProductId = new Map()
      for (const item of tx.items) {
        if (!item?.productId) continue
        const qty = Number(item.quantity) || 0
        if (qty > 0) {
          qtyByProductId.set(item.productId, (qtyByProductId.get(item.productId) || 0) + qty)
        }
      }

      if (qtyByProductId.size > 0) {
        setProducts((prev) =>
          prev.map((prod) => {
            const sold = qtyByProductId.get(prod.id)
            return sold ? { ...prod, stock: Math.max(0, (Number(prod.stock) || 0) - sold) } : prod
          }),
        )
        setInventory((prev) =>
          prev.map((row) => {
            const sold = qtyByProductId.get(row.productId)
            return sold
              ? { ...row, quantity: Math.max(0, (Number(row.quantity) || 0) - sold) }
              : row
          }),
        )
      }
    }
  }, [])

  const refundTransaction = useCallback((id, refundMeta = {}) => {
    setTransactions((prev) =>
      prev.map((tx) => (tx.id === id ? { ...tx, status: 'refunded', refundMeta } : tx)),
    )
  }, [])

  const receiveStock = useCallback(
    (payload) => {
      const delta = Number(payload.quantity || 0)
      const branchName =
        payload.branchName || branch?.name || branches[0]?.name || 'សាខា បឹងកេងកង'
      const matchesProduct = (row) =>
        payload.productId
          ? row.productId === payload.productId || (!row.productId && row.sku === payload.sku)
          : row.sku === payload.sku

      setInventory((prev) => {
        const hasMatch = prev.some(
          (row) => matchesProduct(row) && row.branchName === branchName,
        )
        if (!hasMatch) {
          return [
            {
              id: `inv-${Date.now()}`,
              productId: payload.productId || payload.sku,
              name: payload.name || payload.sku,
              sku: payload.sku,
              branchName,
              quantity: Math.max(0, delta),
              minQuantity: Number(payload.minQuantity ?? 10),
              status: payload.status,
              cost: Number(payload.cost) || 0,
            },
            ...prev,
          ]
        }
        return prev.map((row) =>
          matchesProduct(row) && row.branchName === branchName
            ? {
                ...row,
                name: payload.name || row.name,
                sku: payload.sku || row.sku,
                quantity: (Number(row.quantity) || 0) + delta,
                minQuantity: Number(payload.minQuantity ?? row.minQuantity),
                status: payload.status ?? row.status,
              }
            : row,
        )
      })
      setProducts((prev) =>
        prev.map((item) =>
          item.sku === payload.sku || (payload.productId && item.id === payload.productId)
            ? {
                ...item,
                stock: Math.max(0, (Number(item.stock) || 0) + delta),
                minStock: Number(payload.minQuantity ?? item.minStock),
              }
            : item,
        ),
      )
    },
    [branch, branches],
  )

  const adjustStock = useCallback(
    (payload) => {
      const originalSku = payload.originalSku ?? payload.sku
      const updatedInventory = inventory.map((row) => {
        const matchesItem = payload.inventoryId
          ? row.id === payload.inventoryId
          : row.sku === originalSku
        if (!matchesItem) return row

        return {
          ...row,
          name: payload.name ?? row.name,
          sku: payload.sku ?? row.sku,
          branchName: payload.branchName ?? row.branchName,
          quantity: Number(payload.quantity ?? row.quantity),
          minQuantity: Number(payload.minQuantity ?? row.minQuantity),
          status: payload.status ?? row.status,
        }
      })

      setInventory(updatedInventory)
      setProducts((prev) =>
        prev.map((item) => {
          const matchesProduct = payload.productId
            ? item.id === payload.productId
            : item.sku === originalSku
          if (!matchesProduct) return item

          const totalStock = updatedInventory
            .filter((row) =>
              row.productId ? row.productId === item.id : row.sku === (payload.sku ?? item.sku),
            )
            .reduce((sum, row) => sum + (Number(row.quantity) || 0), 0)

          return {
            ...item,
            name: payload.name ?? item.name,
            sku: payload.sku ?? item.sku,
            stock: totalStock,
            minStock: Number(payload.minQuantity ?? item.minStock),
          }
        }),
      )
    },
    [inventory],
  )

  const deleteInventoryItem = useCallback(
    (inventoryId) => {
      const deletedItem = inventory.find((item) => item.id === inventoryId)
      if (!deletedItem) return

      const remainingInventory = inventory.filter((item) => item.id !== inventoryId)
      setInventory(remainingInventory)
      setProducts((prev) =>
        prev.map((product) => {
          const matchesProduct = deletedItem.productId
            ? product.id === deletedItem.productId
            : product.sku === deletedItem.sku
          if (!matchesProduct) return product

          const remainingQuantity = remainingInventory
            .filter((item) =>
              item.productId ? item.productId === product.id : item.sku === product.sku,
            )
            .reduce((sum, item) => sum + (Number(item.quantity) || 0), 0)

          return { ...product, stock: remainingQuantity }
        }),
      )
    },
    [inventory],
  )

  const transferStock = useCallback((transfer) => {
    setTransfers((prev) => [transfer, ...prev])
  }, [])

  const addPurchaseOrder = useCallback((po) => {
    setSuppliers((prev) => prev.map((s) => (s.id === po.supplierId ? { ...s, lastOrderAt: po.createdAt } : s)))
  }, [])

  const updateTableStatus = useCallback((tableId, status, extra = {}) => {
    setTables((prev) =>
      prev.map((table) => (table.id === tableId ? { ...table, status, ...extra } : table)),
    )
  }, [])

  const advanceKitchenTicket = useCallback((ticketId, nextStatus) => {
    setKitchenTickets((prev) =>
      prev.map((ticket) => (ticket.id === ticketId ? { ...ticket, status: nextStatus } : ticket)),
    )
  }, [])

  const value = useMemo(
    () => ({
      branch,
      setBranch,
      branches,
      setBranches,
      registerLabel,
      setRegisterLabel,
      currentUser,
      setCurrentUser,
      notifications,
      setNotifications,
      toasts,
      notify,
      dismissToast,
      products,
      setProducts,
      addProduct,
      updateProduct,
      transactions,
      setTransactions,
      addTransaction,
      refundTransaction,
      customers,
      setCustomers,
      addCustomer,
      inventory,
      setInventory,
      receiveStock,
      adjustStock,
      deleteInventoryItem,
      suppliers,
      setSuppliers,
      transfers,
      setTransfers,
      transferStock,
      addPurchaseOrder,
      tables,
      setTables,
      updateTableStatus,
      kitchenTickets,
      setKitchenTickets,
      advanceKitchenTicket,
      settings,
      setSettings,
      updateSettingsSection,
      toggleLanguage,
      language: activeLanguage,
      currency: settings.languageCurrency.currencyDisplay,
      exchangeRate: Number(settings.languageCurrency.exchangeRate) || DEFAULT_EXCHANGE_RATE,
      isOnline: settings.sync.status === 'connected',
    }),
    [
      branch,
      branches,
      registerLabel,
      currentUser,
      notifications,
      toasts,
      notify,
      dismissToast,
      products,
      addProduct,
      updateProduct,
      transactions,
      addTransaction,
      refundTransaction,
      customers,
      addCustomer,
      inventory,
      receiveStock,
      adjustStock,
      deleteInventoryItem,
      suppliers,
      transfers,
      transferStock,
      addPurchaseOrder,
      tables,
      updateTableStatus,
      kitchenTickets,
      advanceKitchenTicket,
      settings,
      activeLanguage,
      updateSettingsSection,
      toggleLanguage,
    ],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
