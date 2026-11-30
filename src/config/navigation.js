import { PATHS } from '../router/paths'

export const SIDEBAR_NAV_ITEMS = [
  { id: 'dashboard', label: 'ទិដ្ឋភាពទូទៅ', compactLabel: 'ទិដ្ឋភាព', path: PATHS.DASHBOARD, icon: 'dashboard' },
  { id: 'register', label: 'លក់ទំនិញ', compactLabel: 'លក់', path: PATHS.REGISTER, icon: 'register' },
  { id: 'transactions', label: 'ប្រតិបត្តិការ', compactLabel: 'ប្រតិបត្តិការ', path: PATHS.TRANSACTIONS, icon: 'transactions' },
  { id: 'products', label: 'ផលិតផល', compactLabel: 'ផលិតផល', path: PATHS.PRODUCTS, icon: 'products' },
  { id: 'inventory', label: 'ស្តុកទំនិញ', compactLabel: 'ស្តុក', path: PATHS.INVENTORY, icon: 'inventory' },
  { id: 'customers', label: 'អតិថិជន', compactLabel: 'អតិថិជន', path: PATHS.CUSTOMERS, icon: 'customers' },
  { id: 'reports', label: 'របាយការណ៍', compactLabel: 'របាយការណ៍', path: PATHS.REPORTS, icon: 'reports' },
  { id: 'shifts', label: 'វេនការងារ', compactLabel: 'វេន', path: PATHS.SHIFTS, icon: 'shifts' },
  { id: 'tables', label: 'តុ និងផ្ទះបាយ', compactLabel: 'តុ', path: PATHS.TABLES, icon: 'tables' },
  { id: 'settings', label: 'ការកំណត់', compactLabel: 'ការកំណត់', path: PATHS.SETTINGS, icon: 'settings' },
]

export const MOBILE_NAV_IDS = ['dashboard', 'register', 'inventory', 'reports']
export const TABLET_NAV_IDS = ['dashboard', 'register', 'transactions', 'inventory', 'reports', 'tables', 'settings']
