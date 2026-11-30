import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { routeDefinitions } from './routes'

const router = createBrowserRouter(routeDefinitions)

const AppRouter = () => {
  return <RouterProvider router={router} />
}

export default AppRouter
