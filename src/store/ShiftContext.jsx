import React, { useCallback, useMemo, useState } from 'react'
import { ShiftContext } from './contexts'

export const ShiftProvider = ({ children }) => {
  const [activeShift, setActiveShift] = useState(null)
  const [closedShifts, setClosedShifts] = useState([])
  const [cashMovements, setCashMovements] = useState([])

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
        label: 'បើកវេន',
        note: 'ប្រាក់ដើម',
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
      label: type === 'out' ? 'ប្រាក់ចេញ' : 'ប្រាក់ចូល',
      note: note || '',
      amount: signedAmount,
      actor: actor || '',
    }
    setCashMovements((prev) => [entry, ...prev])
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
    ],
  )

  return <ShiftContext.Provider value={value}>{children}</ShiftContext.Provider>
}
