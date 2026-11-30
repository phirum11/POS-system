import React from 'react'
import { AppProvider } from './store/AppContext'
import { ShiftProvider } from './store/ShiftContext'
import { CartProvider } from './store/CartContext'
import AppRouter from './router'

const App = () => {
  return (
    <AppProvider>
      <ShiftProvider>
        <CartProvider>
          <AppRouter />
        </CartProvider>
      </ShiftProvider>
    </AppProvider>
  )
}

export default App
