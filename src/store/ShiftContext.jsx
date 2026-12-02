import React, { useCallback, useMemo, useState } from 'react'
import {
  INITIAL_ACTIVE_SHIFT,
  INITIAL_CASH_MOVEMENTS,
  INITIAL_CLOSED_SHIFTS,
} from '../data'
import { ShiftContext } from './contexts'

export const ShiftProvider = ({ children }) => {
  const [activeShift, setActiveShift] = useState(INITIAL_ACTIVE_SHIFT)
  const [closedShifts, setClosedShifts] = useState(INITIAL_CLOSED_SHIFTS)
  const [cashMovements, setCashMovements] = useState(INITIAL_CASH_MOVEMENTS)

  const openShift = useCallback(({ openingCash = 0, cashierName = '', registerName = '' }) => {
    const now = new Date().toISOString()
    const numericCash = Number(openingCash) || 0
    const nextShift = {
      id: `SH-${Date.now()}`,
      status: 'open',
      openingCash: numericCash,
      cashSales: 0,
      cashSalesCount: 0,
      cashierName,
      registerName,
      openedAt: now,
    }
    setActiveShift(nextShift)
    setCashMovements([
      {
        id: `mov-${Date.now()}`,
        time: now,
        type: 'open',
        label: 'open',
        note: '',
        amount: numericCash,
        actor: cashierName || '',
      },
    ])
    return nextShift
  }, [])

  const addCashMovement = useCallback(({ type, amount, note, actor }) => {
    const numeric = Math.abs(Number(amount) || 0)
    if (numeric <= 0) return
    const signedAmount = type === 'out' ? -numeric : numeric
    const entry = {
      id: `mov-${Date.now()}`,
      time: new Date().toISOString(),
      type,
      label: type === 'out' ? 'out' : 'in',
      note: note || '',
      amount: signedAmount,
      actor: actor || '',
    }
    setCashMovements((prev) => [entry, ...prev])
  }, [])

  const recordCashSale = useCallback((amount) => {
    const numeric = Math.max(0, Number(amount) || 0)
    if (numeric <= 0) return
    setActiveShift((prev) =>
      prev
        ? {
            ...prev,
            cashSales: (Number(prev.cashSales) || 0) + numeric,
            cashSalesCount: (Number(prev.cashSalesCount) || 0) + 1,
          }
        : prev,
    )
  }, [])

  const closeShift = useCallback(
    ({ countedCash = 0 }) => {
      if (!activeShift) return null
      const closed = {
        ...activeShift,
        status: 'closed',
        countedCash: Number(countedCash) || 0,
        closedAt: new Date().toISOString(),
      }
      setClosedShifts((prev) => [closed, ...prev])
      setActiveShift(null)
      return closed
    },
    [activeShift],
  )

  const netCashMovement = useMemo(
    () =>
      cashMovements
        .filter((m) => m.type === 'in' || m.type === 'out')
        .reduce((sum, m) => sum + (Number(m.amount) || 0), 0),
    [cashMovements],
  )

  const expectedCash = useMemo(() => {
    if (!activeShift) return 0
    return (Number(activeShift.openingCash) || 0) + (Number(activeShift.cashSales) || 0) + netCashMovement
  }, [activeShift, netCashMovement])

  const value = useMemo(
    () => ({
      activeShift,
      setActiveShift,
      closedShifts,
      cashMovements,
      setCashMovements,
      netCashMovement,
      expectedCash,
      openShift,
      closeShift,
      addCashMovement,
      recordCashSale,
    }),
    [
      activeShift,
      closedShifts,
      cashMovements,
      netCashMovement,
      expectedCash,
      openShift,
      closeShift,
      addCashMovement,
      recordCashSale,
    ],
  )

  return <ShiftContext.Provider value={value}>{children}</ShiftContext.Provider>
}
