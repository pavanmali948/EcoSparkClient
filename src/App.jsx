import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute'
import PublicRoute from './components/PublicRoute'
import HomeLayout from './pages/HomeLayout'
import Login from './pages/Login'
import Register from './pages/Register'
import NotFound from './pages/NotFound'

// User Routes
import UserHome from './pages/user/Home'
import BookSlot from './pages/user/BookSlot'
import UserHistory from './pages/user/History'

// Admin Routes
import AdminHome from './pages/admin/Home'
import ManageSlots from './pages/admin/ManageSlots'
import ManageWorkers from './pages/admin/ManageWorkers'

// Worker Routes
import WorkerHome from './pages/worker/Home'
import CustomersHandled from './pages/worker/CustomersHandled'
import ScanQR from './pages/worker/ScanQR'

const App = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route 
        path="/login" 
        element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        } 
      />
      <Route 
        path="/register" 
        element={
          <PublicRoute>
            <Register />
          </PublicRoute>
        } 
      />

      {/* Protected Routes - User */}
      <Route
        path="/user/*"
        element={
          <ProtectedRoute allowedRoles={['user']}>
            <HomeLayout />
          </ProtectedRoute>
        }
      >
        <Route path="home" element={<UserHome />} />
        <Route path="bookslot" element={<BookSlot />} />
        <Route path="history" element={<UserHistory />} />
        <Route index element={<Navigate to="/user/home" replace />} />
      </Route>

      {/* Protected Routes - Worker */}
      <Route
        path="/worker/*"
        element={
          <ProtectedRoute allowedRoles={['worker']}>
            <HomeLayout />
          </ProtectedRoute>
        }
      >
        <Route path="home" element={<WorkerHome />} />
        <Route path="customersHandled" element={<CustomersHandled />} />
        <Route path="scanQR" element={<ScanQR />} />
        <Route index element={<Navigate to="/worker/home" replace />} />
      </Route>

      {/* Protected Routes - Pump Admin */}
      <Route
        path="/admin/*"
        element={
          <ProtectedRoute allowedRoles={['pump_admin']}>
            <HomeLayout />
          </ProtectedRoute>
        }
      >
        <Route path="home" element={<AdminHome />} />
        <Route path="manageSlots" element={<ManageSlots />} />
        <Route path="manageWorkers" element={<ManageWorkers />} />
        <Route index element={<Navigate to="/admin/home" replace />} />
      </Route>

      {/* Protected Routes - Super Admin */}
      <Route
        path="/super-admin/*"
        element={
          <ProtectedRoute allowedRoles={['super_admin']}>
            <HomeLayout />
          </ProtectedRoute>
        }
      >
        <Route path="home" element={<div className="p-6"><h1 className="text-2xl font-bold">Super Admin Dashboard</h1></div>} />
        <Route index element={<Navigate to="/super-admin/home" replace />} />
      </Route>

      {/* Default redirects */}
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default App
