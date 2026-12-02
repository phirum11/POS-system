import React, { useCallback, useMemo, useState } from 'react'
import { INITIAL_HELD_ORDERS } from '../data'
import { CartContext } from './contexts'

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState([])
  const [orderNumber, setOrderNumber] = useState('')
  const [customer, setCustomer] = useState(null)
  const [orderType, setOrderType] = useState('takeaway')
  const [tableId, setTableId] = useState(null)
  const [discount, setDiscount] = useState({ type: 'amount', value: 0 })
  const [orderNote, setOrderNote] = useState('')
  const [heldOrders, setHeldOrders] = useState(INITIAL_HELD_ORDERS)
  const [lastReceipt, setLastReceipt] = useState(null)

  const addItem = useCallback((product, options = null) => {
    if (!product) return
    const optionKey = options ? JSON.stringify(options) : ''
    const lineKey = `${product.id}::${optionKey}`

    setItems((prev) => {
      const existing = prev.find((entry) => entry.lineKey === lineKey)
      if (existing) {
        return prev.map((entry) =>
          entry.lineKey === lineKey
            ? { ...entry, quantity: entry.quantity + (Number(options?.quantity) || 1) }
            : entry,
        )
      }
      return [
        ...prev,
        {
          lineKey,
          productId: product.id,
          name: product.name,
          sku: product.sku,
          price: Number(product.price) || 0,
          cost: Number(product.cost) || 0,
          unit: product.unit || '',
          unitKey: product.unitKey || '',
          image: product.image || '',
          quantity: Number(options?.quantity) || 1,
          options: options || null,
        },
      ]
    })
  }, [])

  const updateQuantity = useCallback((lineKey, delta) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.lineKey === lineKey
            ? { ...item, quantity: Math.max(0, Number((item.quantity + delta).toFixed(3))) }
            : item,
        )
        .filter((item) => item.quantity > 0),
    )
  }, [])

  const removeItem = useCallback((lineKey) => {
    setItems((prev) => prev.filter((item) => item.lineKey !== lineKey))
  }, [])

  const clearCart = useCallback(() => {
    setItems([])
    setDiscount({ type: 'amount', value: 0 })
    setOrderNote('')
    setCustomer(null)
    setTableId(null)
  }, [])

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items],
  )

  const discountAmount = useMemo(() => {
    const val = Number(discount?.value) || 0
    if (val <= 0 || subtotal <= 0) return 0
    if (discount?.type === 'percent') {
      return Math.min(subtotal, Math.round((subtotal * val) / 100))
    }
    return Math.min(subtotal, Math.round(val))
  }, [discount, subtotal])

  const total = useMemo(() => Math.max(0, subtotal - discountAmount), [subtotal, discountAmount])

  const holdCurrentOrder = useCallback(() => {
    if (items.length === 0) return null
    const held = {
      id: `hold-${Date.now()}`,
      orderNumber: orderNumber || '',
      items,
      customer,
      orderType,
      tableId,
      discount,
      orderNote,
      total,
      heldAt: new Date().toISOString(),
    }
    setHeldOrders((prev) => [held, ...prev])
    clearCart()
    return held
  }, [items, orderNumber, customer, orderType, tableId, discount, orderNote, total, clearCart])

  const resumeHeldOrder = useCallback((heldId) => {
    setHeldOrders((prev) => {
      const target = prev.find((order) => order.id === heldId)
      if (!target) return prev
      setItems(target.items || [])
      setOrderNumber(target.orderNumber || '')
      setCustomer(target.customer || null)
      setOrderType(target.orderType || 'takeaway')
      setTableId(target.tableId || null)
      setDiscount(target.discount || { type: 'amount', value: 0 })
      setOrderNote(target.orderNote || '')
      return prev.filter((order) => order.id !== heldId)
    })
  }, [])

  const value = useMemo(
    () => ({
      items,
      setItems,
      orderNumber,
      setOrderNumber,
      customer,
      setCustomer,
      orderType,
      setOrderType,
      tableId,
      setTableId,
      discount,
      setDiscount,
      orderNote,
      setOrderNote,
      heldOrders,
      setHeldOrders,
      lastReceipt,
      setLastReceipt,
      subtotal,
      discountAmount,
      total,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      holdCurrentOrder,
      resumeHeldOrder,
    }),
    [
      items,
      orderNumber,
      customer,
      orderType,
      tableId,
      discount,
      orderNote,
      heldOrders,
      lastReceipt,
      subtotal,
      discountAmount,
      total,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      holdCurrentOrder,
      resumeHeldOrder,
    ],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
