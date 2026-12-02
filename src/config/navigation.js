import { PATHS } from '../router/paths'

export const SIDEBAR_NAV_ITEMS = [
  { id: 'dashboard', labelKey: 'nav.dashboard', compactLabelKey: 'navCompact.dashboard', label: 'ផ្ទាំងគ្រប់គ្រង', compactLabel: 'ផ្ទាំងគ្រប់គ្រង', path: PATHS.DASHBOARD, icon: 'dashboard' },
  { id: 'register', labelKey: 'nav.register', compactLabelKey: 'navCompact.register', label: 'លក់ទំនិញ', compactLabel: 'លក់', path: PATHS.REGISTER, icon: 'register' },
  { id: 'transactions', labelKey: 'nav.transactions', compactLabelKey: 'navCompact.transactions', label: 'ប្រតិបត្តិការ', compactLabel: 'ប្រតិបត្តិការ', path: PATHS.TRANSACTIONS, icon: 'transactions' },
  { id: 'products', labelKey: 'nav.products', compactLabelKey: 'navCompact.products', label: 'ផលិតផល', compactLabel: 'ផលិតផល', path: PATHS.PRODUCTS, icon: 'products' },
  { id: 'inventory', labelKey: 'nav.inventory', compactLabelKey: 'navCompact.inventory', label: 'ស្តុកទំនិញ', compactLabel: 'ស្តុក', path: PATHS.INVENTORY, icon: 'inventory' },
  { id: 'customers', labelKey: 'nav.customers', compactLabelKey: 'navCompact.customers', label: 'អតិថិជន', compactLabel: 'អតិថិជន', path: PATHS.CUSTOMERS, icon: 'customers' },
  { id: 'reports', labelKey: 'nav.reports', compactLabelKey: 'navCompact.reports', label: 'របាយការណ៍', compactLabel: 'របាយការណ៍', path: PATHS.REPORTS, icon: 'reports' },
  { id: 'shifts', labelKey: 'nav.shifts', compactLabelKey: 'navCompact.shifts', label: 'វេនការងារ', compactLabel: 'វេន', path: PATHS.SHIFTS, icon: 'shifts' },
  { id: 'tables', labelKey: 'nav.tables', compactLabelKey: 'navCompact.tables', label: 'តុ និងផ្ទះបាយ', compactLabel: 'តុ', path: PATHS.TABLES, icon: 'tables' },
  { id: 'settings', labelKey: 'nav.settings', compactLabelKey: 'navCompact.settings', label: 'ការកំណត់', compactLabel: 'ការកំណត់', path: PATHS.SETTINGS, icon: 'settings' },
]

export const MOBILE_NAV_IDS = ['dashboard', 'register', 'inventory', 'reports']
export const TABLET_NAV_IDS = ['dashboard', 'register', 'transactions', 'inventory', 'reports', 'tables', 'settings']
