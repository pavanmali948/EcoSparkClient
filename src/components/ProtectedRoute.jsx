import React from 'react'
import { Navigate, useLocation } from 'react-router-dom'

const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const location = useLocation()
  
  // Get user from localStorage
  const storedUser = localStorage.getItem('user')
  let user = null
  
  if (storedUser) {
    try {
      user = JSON.parse(storedUser)
    } catch (error) {
      console.error('Error parsing user data:', error)
    }
  }

  // If no user, redirect to login
  if (!user || !user.role) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  // If role-based access is required and user role is not allowed
  if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
    // Redirect to their role's home page
    const roleHomeMap = {
      user: '/user/home',
      worker: '/worker/home',
      pump_admin: '/admin/home',
      super_admin: '/super-admin/home'
    }
    return <Navigate to={roleHomeMap[user.role] || '/login'} replace />
  }

  return children
}

export default ProtectedRoute

