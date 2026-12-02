export const INITIAL_TABLES = [
  { id: 'tbl-01', name: 'តុ ០១', seats: 2, status: 'available' },
  { id: 'tbl-02', name: 'តុ ០២', seats: 2, status: 'occupied' },
  { id: 'tbl-03', name: 'តុ ០៣', seats: 4, status: 'billing' },
  { id: 'tbl-04', name: 'តុ ០៤', seats: 4, status: 'available' },
  { id: 'tbl-05', name: 'តុ ០៥', seats: 6, status: 'occupied' },
  { id: 'tbl-06', name: 'តុ ០៦', seats: 6, status: 'available' },
  { id: 'tbl-07', name: 'តុ ០៧ (ក្រៅហាង)', seats: 4, status: 'available' },
  { id: 'tbl-08', name: 'តុ VIP ០១', seats: 8, status: 'occupied' },
  { id: 'tbl-09', name: 'តុ ០៩', seats: 2, status: 'billing' },
]

export const INITIAL_KITCHEN_TICKETS = [
  {
    id: 'kt-101',
    orderNumber: 'KP-2048',
    targetLabel: 'តុ ០២',
    status: 'new',
    elapsedLabel: '២ នាទីមុន',
    items: [
      { name: 'កាហ្វេឡាតេទឹកកក', quantity: 2 },
      { name: 'នំក្រូសង់ប៊ឺ', quantity: 1 },
    ],
  },
  {
    id: 'kt-102',
    orderNumber: 'KP-2049',
    targetLabel: 'តុ ០៥',
    status: 'new',
    elapsedLabel: '៤ នាទីមុន',
    items: [
      { name: 'នំប៉័ងប័រ និង ពងទា', quantity: 2 },
      { name: 'ស្មូទីស្វាយទុំ', quantity: 2 },
    ],
  },
  {
    id: 'kt-103',
    orderNumber: 'KP-2046',
    targetLabel: 'តុ VIP ០១',
    status: 'preparing',
    elapsedLabel: '៧ នាទីមុន',
    items: [
      { name: 'បាយឡុកឡាក់សាច់គោ', quantity: 2 },
      { name: 'ម៉ាត់ឆាទឹកដោះគោទឹកកក', quantity: 3 },
      { name: 'នំម៉ាហ្វីនសូកូឡា', quantity: 2 },
    ],
  },
  {
    id: 'kt-104',
    orderNumber: 'KP-2044',
    targetLabel: 'តុ ០៣',
    status: 'ready',
    elapsedLabel: '១១ នាទីមុន',
    items: [
      { name: 'កាហ្វេខ្មៅទឹកកក', quantity: 1 },
      { name: 'តែក្រូចឆ្មារផ្លែប៉េស', quantity: 1 },
    ],
  },
]
