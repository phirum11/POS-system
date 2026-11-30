import React, { useCallback, useMemo, useState } from 'react'
import { DEFAULT_EXCHANGE_RATE } from '../config/constants'
import { AppContext } from './contexts'

const INITIAL_SETTINGS = {
  storeInfo: {
    name: '',
    businessType: '',
    branchSummary: '',
  },
  languageCurrency: {
    language: 'km',
    currencyDisplay: 'KHR',
    exchangeRate: DEFAULT_EXCHANGE_RATE,
  },
  taxPricing: {
    taxMode: '',
    rounding: '',
    discountPermission: '',
  },
  hardwareReceipt: {
    printer: '',
    scanner: '',
    cashDrawer: '',
  },
  staffPermissions: {
    cashierRole: '',
    supervisorRole: '',
    managerRole: '',
  },
  sync: {
    status: 'connected',
    pendingCount: 0,
    lastSyncedAt: null,
  },
}

export const AppProvider = ({ children }) => {
  const [branch, setBranch] = useState(null)
  const [branches, setBranches] = useState([])
  const [registerLabel, setRegisterLabel] = useState('')
  const [currentUser, setCurrentUser] = useState(null)
  const [notifications, setNotifications] = useState([])
  const [toasts, setToasts] = useState([])

  // Collections hydrated by backend APIs (zero mock data)
  const [products, setProducts] = useState([])
  const [transactions, setTransactions] = useState([])
  const [customers, setCustomers] = useState([])
  const [inventory, setInventory] = useState([])
  const [suppliers, setSuppliers] = useState([])
  const [transfers, setTransfers] = useState([])
  const [tables, setTables] = useState([])
  const [kitchenTickets, setKitchenTickets] = useState([])
  const [settings, setSettings] = useState(INITIAL_SETTINGS)

  const notify = useCallback((message, tone = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
    setToasts((prev) => [...prev, { id, message, tone }])
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 3200)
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
    setSettings((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        ...payload,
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

  const addProduct = useCallback((product) => {
    setProducts((prev) => [product, ...prev])
  }, [])

  const updateProduct = useCallback((id, patch) => {
    setProducts((prev) => prev.map((item) => (item.id === id ? { ...item, ...patch } : item)))
  }, [])

  const addCustomer = useCallback((customer) => {
    setCustomers((prev) => [customer, ...prev])
  }, [])

  const addTransaction = useCallback((tx) => {
    setTransactions((prev) => [tx, ...prev])
  }, [])

  const refundTransaction = useCallback((id, refundMeta = {}) => {
    setTransactions((prev) =>
      prev.map((tx) => (tx.id === id ? { ...tx, status: 'refunded', refundMeta } : tx)),
    )
  }, [])

  const receiveStock = useCallback((payload) => {
    setInventory((prev) =>
      prev.map((row) =>
        row.sku === payload.sku || row.productId === payload.productId
          ? { ...row, quantity: (Number(row.quantity) || 0) + Number(payload.quantity || 0) }
          : row,
      ),
    )
  }, [])

  const adjustStock = useCallback((payload) => {
    setInventory((prev) =>
      prev.map((row) =>
        row.sku === payload.sku || row.productId === payload.productId
          ? { ...row, quantity: Number(payload.quantity ?? row.quantity) }
          : row,
      ),
    )
  }, [])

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
      language: settings.languageCurrency.language,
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
      suppliers,
      transfers,
      transferStock,
      addPurchaseOrder,
      tables,
      updateTableStatus,
      kitchenTickets,
      advanceKitchenTicket,
      settings,
      updateSettingsSection,
      toggleLanguage,
    ],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
