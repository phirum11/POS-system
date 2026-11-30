export const DEFAULT_EXCHANGE_RATE = 4100

export const PRODUCT_CATEGORIES = [
  { id: 'all', label: 'ទាំងអស់' },
  { id: 'coffee', label: 'កាហ្វេ' },
  { id: 'drinks', label: 'ភេសជ្ជៈ' },
  { id: 'bakery', label: 'នំ' },
  { id: 'food', label: 'អាហារ' },
  { id: 'groceries', label: 'គ្រឿងទេស' },
  { id: 'favorites', label: 'ចំណូលចិត្ត' },
]

export const ORDER_TYPES = [
  { id: 'takeaway', label: 'យកទៅក្រៅ' },
  { id: 'dine_in', label: 'ញ៉ាំនៅហាង' },
  { id: 'delivery', label: 'ដឹកជញ្ជូន' },
]

export const PAYMENT_METHODS = [
  { id: 'khqr', label: 'KHQR' },
  { id: 'cash', label: 'សាច់ប្រាក់' },
  { id: 'card', label: 'កាត' },
  { id: 'split', label: 'បង់រួម' },
]

export const TRANSACTION_STATUS_TABS = [
  { id: 'all', label: 'ទាំងអស់' },
  { id: 'paid', label: 'បានបង់' },
  { id: 'held', label: 'រង់ចាំ' },
  { id: 'refunded', label: 'បានសងប្រាក់' },
]

export const INVENTORY_TABS = [
  { id: 'stock', label: 'ស្តុកបច្ចុប្បន្ន' },
  { id: 'suppliers', label: 'អ្នកផ្គត់ផ្គង់' },
  { id: 'transfers', label: 'ការផ្ទេរ' },
]

export const KITCHEN_COLUMNS = [
  { id: 'new', label: 'ទើបទទួល', badgeTone: 'blue' },
  { id: 'preparing', label: 'កំពុងរៀបចំ', badgeTone: 'amber' },
  { id: 'ready', label: 'រួចរាល់', badgeTone: 'mint' },
]

export const TABLE_STATUS_META = {
  available: { label: 'ទំនេរ', tone: 'mint', dotColor: 'var(--color-brand)' },
  occupied: { label: 'កំពុងប្រើ', tone: 'amber', dotColor: 'var(--color-amber)' },
  billing: { label: 'ត្រៀមបង់', tone: 'blue', dotColor: 'var(--color-blue)' },
}

export const QUICK_CASH_KHR = [10000, 20000, 50000, 100000]
export const QUICK_CASH_USD = [1, 5, 10, 20]
