import React, { useState } from 'react'
import { User, ChevronDown, Menu, Fuel } from 'lucide-react'
import themeClasses from '../utils/themeClasses'

const Topbar = ({ userRole = 'woker', userName, userEmail, isSidebarOpen, setIsSidebarOpen }) => {
  const [showProfileMenu, setShowProfileMenu] = useState(false)
  
  // Get theme based on user role (same as Sidebar)
  const roleColorMap = {
    user: 'blue',
    worker: 'orange',
    pump_admin: 'emerald',
    super_admin: 'rose'
  }
  
  const themeColor = roleColorMap[userRole] || 'blue'
  const theme = themeClasses[themeColor]
  
  // Format user role display name
  const roleDisplayName = userRole === 'pump_admin' 
    ? 'Pump Admin' 
    : userRole.charAt(0).toUpperCase() + userRole.slice(1)
  
  // Get user initials for avatar
  const getUserInitials = () => {
    if (userName) {
      const names = userName.split(' ')
      if (names.length >= 2) {
        return (names[0][0] + names[names.length - 1][0]).toUpperCase()
      }
      return userName.substring(0, 2).toUpperCase()
    }
    return roleDisplayName.substring(0, 2).toUpperCase()
  }

  return (
    <header className={`${theme.bg} text-white shadow-md fixed top-0 left-0 right-0 z-30`}>
      <div className="flex items-center justify-between px-4 lg:px-6 py-4">
        {/* Left side - Hamburger Menu & Logo */}
        <div className="flex items-center gap-4">
          {/* Hamburger Menu Button - Hidden on desktop */}
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-white/20 transition-colors focus:outline-none focus:ring-2 focus:ring-white/50"
            aria-label="Toggle sidebar"
          >
            <Menu size={24} className="text-white" />
          </button>
          
          {/* FuelStation Connect Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 backdrop-blur rounded-lg flex items-center justify-center">
              <Fuel size={24} className="text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold">FuelStation</h2>
              <p className="text-xs opacity-75">Connect</p>
            </div>
          </div>
        </div>

        {/* Right side - User Profile */}
        <div className="relative">
          <button
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className={`
              flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200
              hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/50
            `}
            aria-label="User profile menu"
          >
            {/* User Avatar */}
            <div className={`
              w-10 h-10 rounded-full ${theme.lightBg} ${theme.text} 
              flex items-center justify-center font-semibold text-sm
              border-2 border-white/30
            `}>
              {getUserInitials()}
            </div>
            
            {/* User Info (hidden on mobile, shown on larger screens) */}
            <div className="hidden md:block text-left">
              <p className="text-sm font-medium">{userName || roleDisplayName}</p>
              <p className="text-xs opacity-75">{userEmail || `${roleDisplayName} Account`}</p>
            </div>
            
            {/* Dropdown Icon */}
            <ChevronDown 
              size={18} 
              className={`transition-transform duration-200 ${showProfileMenu ? 'rotate-180' : ''}`}
            />
          </button>

          {/* Profile Dropdown Menu */}
          {showProfileMenu && (
            <>
              {/* Backdrop to close menu */}
              <div
                className="fixed inset-0 z-40"
                onClick={() => setShowProfileMenu(false)}
              />
              
              {/* Dropdown Content */}
              <div className={`
                absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl z-50
                border border-gray-200 overflow-hidden
              `}>
                {/* User Info Section */}
                <div className={`${theme.lightBg} px-4 py-3 border-b ${theme.border}`}>
                  <p className="text-sm font-semibold text-gray-900">
                    {userName || roleDisplayName}
                  </p>
                  <p className="text-xs text-gray-600 mt-1">
                    {userEmail || `${roleDisplayName} Account`}
                  </p>
                  <div className={`mt-2 inline-block px-2 py-1 rounded text-xs font-medium ${theme.bg} text-white`}>
                    {roleDisplayName}
                  </div>
                </div>

                {/* Menu Items */}
                <div className="py-1">
                  <button
                    onClick={() => {
                      setShowProfileMenu(false)
                      // Add profile navigation here
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors flex items-center gap-2"
                  >
                    <User size={16} className={theme.text} />
                    View Profile
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  )
}

export default Topbar

