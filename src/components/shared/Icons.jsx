import React from 'react'
import {
  ChartColumn,
  LayoutGrid,
  Package,
  ReceiptText,
  Settings,
  Store,
  Users,
  Wallet,
  createLucideIcon,
} from 'lucide-react'

const TableCounterLucide = createLucideIcon('table-counter', [
  ['path', { d: 'M3 6h18', key: 'top' }],
  ['path', { d: 'M6 6v13', key: 'left-leg' }],
  ['path', { d: 'M18 6v13', key: 'right-leg' }],
  ['path', { d: 'M6 10h12', key: 'bar' }],
])

const BarcodeScanLucide = createLucideIcon('barcode-scan', [
  ['path', { d: 'M4 5v14', key: 'b1' }],
  ['path', { d: 'M8 5v14', key: 'b2' }],
  ['path', { d: 'M12 5v14', key: 'b3' }],
  ['path', { d: 'M16 5v14', key: 'b4' }],
  ['path', { d: 'M20 5v14', key: 'b5' }],
  ['path', { d: 'M2 12h20', key: 'scan' }],
])

export const TableCounterIcon = (props) => <TableCounterLucide {...props} />

export const BarcodeScanIcon = (props) => <BarcodeScanLucide {...props} />

const NAV_ICON_MAP = {
  dashboard: LayoutGrid,
  register: Store,
  transactions: ReceiptText,
  products: LayoutGrid,
  inventory: Package,
  customers: Users,
  reports: ChartColumn,
  shifts: Wallet,
  tables: TableCounterIcon,
  settings: Settings,
}

export const NavIcon = ({ name, className = 'w-5 h-5', strokeWidth = 1.8 }) => {
  const IconComponent = NAV_ICON_MAP[name] || LayoutGrid
  return <IconComponent className={className} strokeWidth={strokeWidth} aria-hidden="true" />
}
