import React from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'

export default function AdminLayout() {
  const navigate = useNavigate()

  const logout = () => {
    localStorage.removeItem('admin_token')
    navigate('/')
  }

  return (
    <div className="admin-shell">
      <header className="admin-topbar">
        <div className="admin-topbar-inner">
          <a href="/admin" className="admin-brand-link" aria-label="RentForge Admin">
            <img src="/assets/logo/key-icon.png" alt="RentForge Admin" className="admin-key-icon" />
            <span className="admin-brand-text">RentForge <span>Admin</span></span>
          </a>
          <nav className="admin-nav-links">
            <NavLink to="/admin" end>Investor Deals</NavLink>
            <NavLink to="/admin/rentals">Tenant Rentals</NavLink>
            <NavLink to="/admin/property-leads">Landlord Pipeline</NavLink>
            <NavLink to="/admin/leads">Enquiries</NavLink>
            <NavLink to="/admin/content">Change Site Text</NavLink>
            <NavLink to="/admin/password">Change Password</NavLink>
            <button onClick={logout} className="admin-logout-btn">Log Out</button>
          </nav>
        </div>
      </header>
      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  )
}
