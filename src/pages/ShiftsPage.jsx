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
import { useApp, useShift } from '../store/contexts'
import { useI18n } from '../i18n'

const ShiftsPage = () => {
  const { currentUser, registerLabel, notify } = useApp()
  const { t } = useI18n()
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
          <h1 className="text-[28px] sm:text-[32px] font-bold text-[var(--color-ink)]">
            {t('shifts.title')}
          </h1>
          <p className="mt-1 text-sm text-[var(--color-muted)]">{t('shifts.subtitle')}</p>
        </div>

        <Button
          variant="primary"
          onClick={() => (activeShift ? setCloseModal(true) : setOpenModal(true))}
        >
          <Wallet className="h-4 w-4" strokeWidth={1.8} />
          <span>{activeShift ? t('shifts.closeShiftBtn') : t('shifts.openShiftBtn')}</span>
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
          notify(t('shifts.openedToast'))
        }}
      />

      <CloseShiftDialog
        open={closeModal}
        onClose={() => setCloseModal(false)}
        expectedCash={expectedCash}
        onConfirm={({ countedCash }) => {
          closeShift({ countedCash })
          notify(t('shifts.closedToast'))
        }}
      />

      <CashInDialog
        open={cashInOpen}
        onClose={() => setCashInOpen(false)}
        onConfirm={(payload) => {
          addCashMovement({ ...payload, actor: currentUser?.name || '' })
          notify(t('shifts.cashInToast'))
        }}
      />

      <CashOutDialog
        open={cashOutOpen}
        onClose={() => setCashOutOpen(false)}
        onConfirm={(payload) => {
          addCashMovement({ ...payload, actor: currentUser?.name || '' })
          notify(t('shifts.cashOutToast'))
        }}
      />
    </div>
  )
}

export default ShiftsPage
