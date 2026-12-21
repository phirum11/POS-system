import React from 'react'
import { PATHS } from './paths'
import RouteGuard from './RouteGuard'
import AppShell from '../layouts/AppShell'
import CheckoutLayout from '../layouts/CheckoutLayout'
import DashboardPage from '../pages/DashboardPage'
import RegisterPage from '../pages/RegisterPage'
import SelectCustomerPage from '../pages/SelectCustomerPage'
import CheckoutPage from '../pages/CheckoutPage'
import ReceiptPage from '../pages/ReceiptPage'
import TransactionsPage from '../pages/TransactionsPage'
import ProductsPage from '../pages/ProductsPage'
import InventoryPage from '../pages/InventoryPage'
import CustomersPage from '../pages/CustomersPage'
import ReportsPage from '../pages/ReportsPage'
import ShiftsPage from '../pages/ShiftsPage'
import TablesPage from '../pages/TablesPage'
import KitchenPage from '../pages/KitchenPage'
import SettingsPage from '../pages/SettingsPage'
import NotFoundPage from '../pages/NotFoundPage'

export const routeDefinitions = [
  {
    path: PATHS.LOGIN,
    lazy: async () => ({ Component: (await import('../pages/LoginPage')).default }),
    hydrateFallbackElement: <></>,
  },
  {
    path: PATHS.DASHBOARD,
    element: (
      <RouteGuard>
        <AppShell />
      </RouteGuard>
    ),
    children: [
      { index: true, element: <DashboardPage /> },
      {
        path: PATHS.REGISTER.slice(1),
        element: <RegisterPage />,
        children: [
          { 
            path: 'select-customer', element: <SelectCustomerPage /> 
          }
        ],
      },
      { path: PATHS.TRANSACTIONS.slice(1), element: <TransactionsPage /> },
      { path: PATHS.PRODUCTS.slice(1), element: <ProductsPage /> },
      { path: PATHS.INVENTORY.slice(1), element: <InventoryPage /> },
      { path: PATHS.CUSTOMERS.slice(1), element: <CustomersPage /> },
      { path: PATHS.REPORTS.slice(1), element: <ReportsPage /> },
      { path: PATHS.SHIFTS.slice(1), element: <ShiftsPage /> },
      { path: PATHS.TABLES.slice(1), element: <TablesPage /> },
      { path: PATHS.KITCHEN.slice(1), element: <KitchenPage /> },
      { path: PATHS.SETTINGS.slice(1), element: <SettingsPage /> },
    ],
  },
  {
    path: PATHS.CHECKOUT,
    element: (
      <RouteGuard>
        <CheckoutLayout />
      </RouteGuard>
    ),
    children: [
      { index: true, element: <CheckoutPage /> },
      { path: 'receipt/:orderId', element: <ReceiptPage /> },
    ],
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
]
