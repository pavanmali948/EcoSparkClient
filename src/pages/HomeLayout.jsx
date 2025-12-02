import React, { useState, useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import Topbar from '../components/Topbar'
import Sidebar from '../components/Sidebar'

const HomeLayout = () => {
  // Sidebar should be open by default on desktop
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)
  const [userRole, setUserRole] = useState('user')
  const [userName, setUserName] = useState('')
  const [userEmail, setUserEmail] = useState('')

  useEffect(() => {
    // Get user data from localStorage
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      try {
        const userData = JSON.parse(storedUser)
        setUserRole(userData.role || 'user')
        setUserName(userData.name || userData.identifier || '')
        setUserEmail(userData.email || '')
      } catch (error) {
        console.error('Error parsing user data:', error)
      }
    }
  }, [])

  // Keep sidebar open on desktop by default
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsSidebarOpen(true)
      }
    }
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('user')
    window.location.href = '/login'
  }

  return (
    <div className="h-screen bg-gray-50 overflow-hidden">
      <Topbar 
        userRole={userRole}
        userName={userName}
        userEmail={userEmail}
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
      />
      <Sidebar 
        userRole={userRole}
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
        onLogout={handleLogout}
      />
      {/* Main Content Area */}
      <main 
        className="fixed top-[73px] left-0 right-0 lg:left-56 overflow-y-auto"
        style={{ height: 'calc(100vh - 73px)' }}
      >
        <Outlet />
      </main>
    </div>
  )
}

export default HomeLayout
