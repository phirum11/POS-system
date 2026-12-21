export const DEFAULT_EXCHANGE_RATE = 4100

export const PRODUCT_CATEGORIES = [
  { id: 'all', labelKey: 'categories.all', label: 'ទាំងអស់' },
  { id: 'coffee', labelKey: 'categories.coffee', label: 'កាហ្វេ' },
  { id: 'drinks', labelKey: 'categories.drinks', label: 'ភេសជ្ជៈ' },
  { id: 'bakery', labelKey: 'categories.bakery', label: 'នំ' },
  { id: 'food', labelKey: 'categories.food', label: 'អាហារ' },
  { id: 'groceries', labelKey: 'categories.groceries', label: 'គ្រឿងទេស' },
  { id: 'favorites', labelKey: 'categories.favorites', label: 'ចំណូលចិត្ត' },
]

export const ORDER_TYPES = [
  { id: 'takeaway', labelKey: 'orderTypes.takeaway', label: 'យកទៅក្រៅ' },
  { id: 'dine_in', labelKey: 'orderTypes.dine_in', label: 'ញ៉ាំនៅហាង' },
  { id: 'delivery', labelKey: 'orderTypes.delivery', label: 'ដឹកជញ្ជូន' },
]

export const PAYMENT_METHODS = [
  { id: 'khqr', labelKey: 'paymentMethods.khqr', label: 'KHQR' },
  { id: 'cash', labelKey: 'paymentMethods.cash', label: 'សាច់ប្រាក់' },
  { id: 'card', labelKey: 'paymentMethods.card', label: 'កាត' },
  { id: 'split', labelKey: 'paymentMethods.split', label: 'បង់រួម' },
]

export const TRANSACTION_STATUS_TABS = [
  { id: 'all', labelKey: 'txStatus.all', label: 'ទាំងអស់' },
  { id: 'paid', labelKey: 'txStatus.paid', label: 'បានបង់' },
  { id: 'held', labelKey: 'txStatus.held', label: 'រង់ចាំ' },
  { id: 'refunded', labelKey: 'txStatus.refunded', label: 'បានសងប្រាក់' },
]

export const INVENTORY_TABS = [
  { id: 'stock', labelKey: 'inventoryTabs.stock', label: 'ស្តុកបច្ចុប្បន្ន' },
  { id: 'suppliers', labelKey: 'inventoryTabs.suppliers', label: 'អ្នកផ្គត់ផ្គង់' },
  { id: 'transfers', labelKey: 'inventoryTabs.transfers', label: 'ការផ្ទេរ' },
]

export const KITCHEN_COLUMNS = [
  { id: 'new', labelKey: 'kitchenColumns.new', label: 'ទើបទទួល', badgeTone: 'blue' },
  { id: 'preparing', labelKey: 'kitchenColumns.preparing', label: 'កំពុងរៀបចំ', badgeTone: 'amber' },
  { id: 'ready', labelKey: 'kitchenColumns.ready', label: 'រួចរាល់', badgeTone: 'mint' },
]

export const TABLE_STATUS_META = {
  available: { labelKey: 'tableStatus.available', label: 'ទំនេរ', tone: 'mint', dotColor: 'var(--color-success)' },
  occupied: { labelKey: 'tableStatus.occupied', label: 'កំពុងប្រើ', tone: 'amber', dotColor: 'var(--color-amber)' },
  billing: { labelKey: 'tableStatus.billing', label: 'ត្រៀមបង់', tone: 'blue', dotColor: 'var(--color-blue)' },
}

export const QUICK_CASH_KHR = [10000, 20000, 50000, 100000]
export const QUICK_CASH_USD = [1, 5, 10, 20]
