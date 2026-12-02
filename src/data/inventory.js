import { INITIAL_PRODUCTS } from './products'

const BRANCH_NAMES = ['សាខា បឹងកេងកង', 'សាខា ទួលគោក', 'សាខា ជ្រោយចង្វារ']

export const INITIAL_INVENTORY = INITIAL_PRODUCTS.map((product, idx) => ({
  id: `inv-${String(idx + 1).padStart(3, '0')}`,
  productId: product.id,
  name: product.name,
  sku: product.sku,
  branchName: BRANCH_NAMES[idx % BRANCH_NAMES.length],
  quantity: product.stock,
  minQuantity: product.minStock,
  cost: product.cost,
}))
