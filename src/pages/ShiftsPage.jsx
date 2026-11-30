import React, { useState } from 'react'
import { Wallet } from 'lucide-react'
import Button from '../components/ui/Button'
import {
  CashInDialog,
  CashOutDialog,
  CloseShiftDialog,
  OpenShiftDialog,
  ShiftSummary,
} from '../features/shifts'
import { useApp } from '../store/contexts'
import { useShift } from '../store/contexts'

const ShiftsPage = () => {
  const { currentUser, registerLabel, notify } = useApp()
  const {
    activeShift,
    closedShifts,
    cashMovements,
    netCashMovement,
    expectedCash,
    openShift,
    closeShift,
    addCashMovement,
  } = useShift()

  const [openModal, setOpenModal] = useState(false)
  const [closeModal, setCloseModal] = useState(false)
  const [cashInOpen, setCashInOpen] = useState(false)
  const [cashOutOpen, setCashOutOpen] = useState(false)

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-[28px] sm:text-[32px] font-bold text-[var(--color-ink)]">វេនការងារ</h1>
          <p className="mt-1 text-sm text-[var(--color-muted)]">
            តាមដានថតលុយ និងផ្ទៀងផ្ទាត់ប្រាក់ចុងវេន
          </p>
        </div>

        <Button
          variant="primary"
          onClick={() => (activeShift ? setCloseModal(true) : setOpenModal(true))}
        >
          <Wallet className="h-4 w-4" strokeWidth={1.8} />
          <span>{activeShift ? 'បិទវេន' : 'បើកវេនថ្មី'}</span>
        </Button>
      </div>

      <ShiftSummary
        activeShift={activeShift}
        lastClosedShift={closedShifts[0] || null}
        cashMovements={cashMovements}
        netCashMovement={netCashMovement}
        expectedCash={expectedCash}
        onCashIn={() => setCashInOpen(true)}
        onCashOut={() => setCashOutOpen(true)}
      />

      <OpenShiftDialog
        open={openModal}
        onClose={() => setOpenModal(false)}
        onConfirm={({ openingCash, cashierName }) => {
          openShift({
            openingCash,
            cashierName: cashierName || currentUser?.name || '',
            registerName: registerLabel || '',
          })
          notify('បានបើកវេនថ្មីរួចរាល់')
        }}
      />

      <CloseShiftDialog
        open={closeModal}
        onClose={() => setCloseModal(false)}
        expectedCash={expectedCash}
        onConfirm={({ countedCash }) => {
          closeShift({ countedCash })
          notify('បានបិទវេនរួចរាល់')
        }}
      />

      <CashInDialog
        open={cashInOpen}
        onClose={() => setCashInOpen(false)}
        onConfirm={(payload) => {
          addCashMovement({ ...payload, actor: currentUser?.name || '' })
          notify('បានកត់ត្រាប្រាក់ចូលថតលុយ')
        }}
      />

      <CashOutDialog
        open={cashOutOpen}
        onClose={() => setCashOutOpen(false)}
        onConfirm={(payload) => {
          addCashMovement({ ...payload, actor: currentUser?.name || '' })
          notify('បានកត់ត្រាប្រាក់ចេញពីថតលុយ')
        }}
      />
    </div>
  )
}

export default ShiftsPage
