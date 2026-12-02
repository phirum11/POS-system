import { INITIAL_PRODUCTS } from './products'

const nowMs = Date.now()
const startOfToday = new Date(nowMs)
startOfToday.setHours(0, 0, 0, 0)
const elapsedTodayMs = Math.max(60 * 60 * 1000, nowMs - startOfToday.getTime())

function pastTimestamp(daysAgo, slotRatio = 0.5) {
  if (daysAgo === 0) {
    return new Date(startOfToday.getTime() + Math.round(elapsedTodayMs * slotRatio)).toISOString()
  }
  const day = new Date(startOfToday)
  day.setDate(day.getDate() - daysAgo)
  const hour = Math.min(20, Math.max(8, Math.round(8 + slotRatio * 12)))
  day.setHours(hour, Math.round((slotRatio * 60) % 60), 0, 0)
  return day.toISOString()
}

const TX_BRANCHES = ['សាខា បឹងកេងកង', 'សាខា ទួលគោក', 'សាខា ជ្រោយចង្វារ']

const byId = (id) => INITIAL_PRODUCTS.find((p) => p.id === id) || INITIAL_PRODUCTS[0]

function buildTx({
  num,
  daysAgo,
  slotRatio = 0.5,
  customerName,
  paymentMethod,
  status = 'paid',
  cashierName = 'សុខ ដារ៉ា',
  branchName = TX_BRANCHES[Number(num) % TX_BRANCHES.length],
  lineSpecs,
}) {
  const items = lineSpecs.map(([productId, quantity]) => {
    const p = byId(productId)
    return {
      lineKey: `${p.id}::`,
      productId: p.id,
      name: p.name,
      sku: p.sku,
      price: p.price,
      cost: p.cost,
      unit: p.unit,
      image: p.image,
      quantity,
      options: null,
    }
  })

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const totalCost = items.reduce((sum, item) => sum + (item.cost || 0) * item.quantity, 0)
  const profit = Math.max(0, subtotal - totalCost)

  return {
    id: `tx-${num}`,
    orderNumber: `KP-${num}`,
    items,
    subtotal,
    discountAmount: 0,
    total: subtotal,
    profit,
    customerName,
    paymentMethod,
    paymentMethodLabel: paymentMethod.toUpperCase(),
    paidKHR: subtotal,
    changeKHR: 0,
    cashierName,
    branchName,
    registerName: 'បញ្ជរ ០១',
    status,
    createdAt: pastTimestamp(daysAgo, slotRatio),
  }
}

export const INITIAL_TRANSACTIONS = [
  // Today
  buildTx({
    num: 2051,
    daysAgo: 0,
    slotRatio: 0.92,
    customerName: 'សុខ ចន្ទ្រា',
    paymentMethod: 'khqr',
    lineSpecs: [
      ['prod-001', 2],
      ['prod-002', 2],
    ],
  }),
  buildTx({
    num: 2050,
    daysAgo: 0,
    slotRatio: 0.72,
    customerName: 'ចាន់ វិសាល',
    paymentMethod: 'cash',
    lineSpecs: [
      ['prod-004', 2],
      ['prod-003', 1],
      ['prod-012', 2],
    ],
  }),
  buildTx({
    num: 2049,
    daysAgo: 0,
    slotRatio: 0.45,
    customerName: 'ភ្ញៀវទូទៅ',
    paymentMethod: 'khqr',
    lineSpecs: [
      ['prod-011', 3],
      ['prod-006', 2],
    ],
  }),
  buildTx({
    num: 2048,
    daysAgo: 0,
    slotRatio: 0.18,
    customerName: 'លី ស្រីពេជ្រ',
    paymentMethod: 'card',
    lineSpecs: [
      ['prod-071', 2],
      ['prod-005', 2],
    ],
  }),

  // Days 1 - 6 (within 7d)
  buildTx({
    num: 2047,
    daysAgo: 1,
    slotRatio: 0.65,
    customerName: 'ហេង សុវណ្ណារី',
    paymentMethod: 'khqr',
    lineSpecs: [
      ['prod-019', 2],
      ['prod-009', 2],
      ['prod-010', 2],
    ],
  }),
  buildTx({
    num: 2046,
    daysAgo: 1,
    slotRatio: 0.3,
    customerName: 'កែវ បញ្ញា',
    paymentMethod: 'split',
    lineSpecs: [
      ['prod-091', 1],
      ['prod-013', 1],
      ['prod-001', 2],
    ],
  }),
  buildTx({
    num: 2045,
    daysAgo: 2,
    slotRatio: 0.55,
    customerName: 'ភ្ញៀវទូទៅ',
    paymentMethod: 'cash',
    lineSpecs: [
      ['prod-020', 4],
      ['prod-007', 4],
    ],
  }),
  buildTx({
    num: 2044,
    daysAgo: 3,
    slotRatio: 0.6,
    customerName: 'វង្ស ម៉ាលីស',
    paymentMethod: 'khqr',
    lineSpecs: [
      ['prod-076', 2],
      ['prod-004', 2],
    ],
  }),
  buildTx({
    num: 2043,
    daysAgo: 4,
    slotRatio: 0.4,
    customerName: 'ម៉ៅ រតនា',
    paymentMethod: 'cash',
    lineSpecs: [
      ['prod-087', 2],
      ['prod-096', 2],
      ['prod-012', 6],
    ],
  }),
  buildTx({
    num: 2042,
    daysAgo: 5,
    slotRatio: 0.7,
    customerName: 'ពេជ្រ ដានី',
    paymentMethod: 'card',
    lineSpecs: [
      ['prod-051', 2],
      ['prod-017', 2],
    ],
  }),
  buildTx({
    num: 2041,
    daysAgo: 6,
    slotRatio: 0.5,
    customerName: 'គឹម ធារ៉ា',
    paymentMethod: 'khqr',
    lineSpecs: [
      ['prod-008', 2],
      ['prod-001', 2],
    ],
  }),

  // Held & refunded
  buildTx({
    num: 2040,
    daysAgo: 0,
    slotRatio: 0.25,
    customerName: 'សែម ពិសិដ្ឋ',
    paymentMethod: 'cash',
    status: 'held',
    lineSpecs: [
      ['prod-011', 2],
      ['prod-002', 1],
    ],
  }),
  buildTx({
    num: 2039,
    daysAgo: 2,
    slotRatio: 0.2,
    customerName: 'នួន កក្កដា',
    paymentMethod: 'khqr',
    status: 'refunded',
    lineSpecs: [['prod-098', 1]],
  }),

  // Days 8 - 28 (for rich 30d trend)
  buildTx({ num: 2038, daysAgo: 8, slotRatio: 0.6, customerName: 'សុខ ចន្ទ្រា', paymentMethod: 'khqr', lineSpecs: [['prod-013', 1], ['prod-001', 3]] }),
  buildTx({ num: 2037, daysAgo: 10, slotRatio: 0.4, customerName: 'ភ្ញៀវទូទៅ', paymentMethod: 'cash', lineSpecs: [['prod-068', 2], ['prod-019', 2]] }),
  buildTx({ num: 2036, daysAgo: 12, slotRatio: 0.5, customerName: 'លី ស្រីពេជ្រ', paymentMethod: 'card', lineSpecs: [['prod-083', 1], ['prod-091', 1]] }),
  buildTx({ num: 2035, daysAgo: 14, slotRatio: 0.7, customerName: 'ហេង សុវណ្ណារី', paymentMethod: 'khqr', lineSpecs: [['prod-004', 4], ['prod-055', 2]] }),
  buildTx({ num: 2034, daysAgo: 16, slotRatio: 0.3, customerName: 'ចាន់ វិសាល', paymentMethod: 'split', lineSpecs: [['prod-100', 1], ['prod-011', 2]] }),
  buildTx({ num: 2033, daysAgo: 18, slotRatio: 0.6, customerName: 'កែវ បញ្ញា', paymentMethod: 'cash', lineSpecs: [['prod-071', 2], ['prod-005', 3]] }),
  buildTx({ num: 2032, daysAgo: 20, slotRatio: 0.5, customerName: 'វង្ស ម៉ាលីស', paymentMethod: 'khqr', lineSpecs: [['prod-025', 2], ['prod-002', 3]] }),
  buildTx({ num: 2031, daysAgo: 22, slotRatio: 0.4, customerName: 'អ៊ុង សុភ័ក្រ', paymentMethod: 'cash', lineSpecs: [['prod-088', 2], ['prod-093', 2]] }),
  buildTx({ num: 2030, daysAgo: 25, slotRatio: 0.7, customerName: 'គឹម ធារ៉ា', paymentMethod: 'khqr', lineSpecs: [['prod-077', 2], ['prod-021', 3]] }),
  buildTx({ num: 2029, daysAgo: 27, slotRatio: 0.5, customerName: 'ពេជ្រ ដានី', paymentMethod: 'card', lineSpecs: [['prod-059', 2], ['prod-017', 3]] }),
]

export const INITIAL_HELD_ORDERS = [
  {
    id: 'tx-2040',
    orderNumber: 'KP-2040',
    items: INITIAL_TRANSACTIONS.find((tx) => tx.id === 'tx-2040')?.items || [],
    customer: { id: 'cust-08', name: 'សែម ពិសិដ្ឋ', phone: '069 555 214' },
    orderType: 'dine_in',
    tableId: 'tbl-02',
    discount: { type: 'amount', value: 0 },
    orderNote: 'មិនដាក់ទឹកកក',
    total: 22500,
    heldAt: pastTimestamp(0, 0.25),
  },
]
