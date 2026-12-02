const now = Date.now()
const hoursAgo = (h) => new Date(now - h * 60 * 60 * 1000).toISOString()

export const INITIAL_BRANCHES = [
  { id: 'branch-1', name: 'សាខា បឹងកេងកង' },
  { id: 'branch-2', name: 'សាខា ទួលគោក' },
  { id: 'branch-3', name: 'សាខា ជ្រោយចង្វារ' },
]

export const INITIAL_USER = {
  id: 'staff-01',
  name: 'សុខ ដារ៉ា',
  role: 'ប្រធានវេន',
}

export const INITIAL_REGISTER_LABEL = 'បញ្ជរ ០១'

export const INITIAL_STORE_INFO = {
  name: 'ហាងកាហ្វេ និងលក់រាយ',
  businessType: 'ហាងកាហ្វេ · លក់រាយ',
  branchSummary: 'សាខា បឹងកេងកង · សាខា ទួលគោក · សាខា ជ្រោយចង្វារ',
}

export const INITIAL_HARDWARE_RECEIPT = {
  printer: 'ម៉ាស៊ីនព្រីនកំដៅ 80mm',
  scanner: 'USB Barcode Scanner',
  cashDrawer: 'បញ្ជរ ០១',
}

export const INITIAL_TAX_PRICING = {
  taxMode: 'រួមបញ្ចូលអាករ',
  rounding: '១០០ ៛',
  discountPermission: 'ប្រធានវេន និងអ្នកគ្រប់គ្រង',
}

export const INITIAL_STAFF_PERMISSIONS = {
  cashierRole: 'លក់ ទទួលប្រាក់ និងបោះពុម្ពបង្កាន់ដៃ',
  supervisorRole: 'បញ្ចុះតម្លៃ ពិនិត្យថតប្រាក់ និងបង្វិលសង',
  managerRole: 'គ្រប់គ្រងស្តុក របាយការណ៍ និងការកំណត់',
}

export const INITIAL_NOTIFICATIONS = [
  { id: 'notif-1', message: 'ទំនិញ ៥ មុខជិតអស់ស្តុកនៅ សាខា បឹងកេងកង' },
  { id: 'notif-2', message: 'ការផ្ទេរស្តុក TR-1042 ត្រូវបានបញ្ចូនរួចរាល់' },
  { id: 'notif-3', message: 'បានធ្វើសមកាលកម្មវិក្កយបត្រថ្មីៗទាំងអស់' },
]

export const INITIAL_ACTIVE_SHIFT = {
  id: 'SH-1024',
  status: 'open',
  openingCash: 200000,
  cashSales: 245000,
  cashSalesCount: 9,
  cashierName: 'សុខ ដារ៉ា',
  registerName: 'បញ្ជរ ០១',
  openedAt: hoursAgo(4),
}

export const INITIAL_CLOSED_SHIFTS = [
  {
    id: 'SH-1023',
    status: 'closed',
    openingCash: 200000,
    cashSales: 640000,
    cashSalesCount: 24,
    countedCash: 840000,
    cashierName: 'ចាន់ វិសាល',
    registerName: 'បញ្ជរ ០១',
    openedAt: hoursAgo(28),
    closedAt: hoursAgo(16),
  },
]

export const INITIAL_CASH_MOVEMENTS = [
  {
    id: 'mov-1',
    time: hoursAgo(4),
    type: 'open',
    label: 'open',
    note: '',
    amount: 200000,
    actor: 'សុខ ដារ៉ា',
  },
  {
    id: 'mov-2',
    time: hoursAgo(2.5),
    type: 'in',
    label: 'in',
    note: 'បន្ថែមប្រាក់សម្រាប់អាប់',
    amount: 50000,
    actor: 'សុខ ដារ៉ា',
  },
  {
    id: 'mov-3',
    time: hoursAgo(1.2),
    type: 'out',
    label: 'out',
    note: 'ទិញទឹកកក និងក្រដាសជូតមាត់',
    amount: -24000,
    actor: 'សុខ ដារ៉ា',
  },
]
