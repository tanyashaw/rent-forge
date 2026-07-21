import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './styles.css'

// Public Pages & Layout
import PublicLayout from './pages/PublicLayout.jsx'
import HomePage from './pages/HomePage.jsx'
import RentalsPage from './pages/RentalsPage.jsx'
import LandlordsPage from './pages/LandlordsPage.jsx'
import InvestorDealsPage from './pages/InvestorDealsPage.jsx'
import AboutPage from './pages/AboutPage.jsx'
import ContactPage from './pages/ContactPage.jsx'

// Admin Components
import AdminLogin from './admin/AdminLogin.jsx'
import AdminLayout from './admin/AdminLayout.jsx'
import AdminDeals from './admin/AdminDeals.jsx'
import AdminRentals from './admin/AdminRentals.jsx'
import AdminPropertyLeads from './admin/AdminPropertyLeads.jsx'
import AdminLeads from './admin/AdminLeads.jsx'
import AdminContent from './admin/AdminContent.jsx'
import AdminPassword from './admin/AdminPassword.jsx'
import RequireAuth from './admin/RequireAuth.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        {/* Public Multi-Page Routes */}
        <Route path="/" element={<PublicLayout />}>
          <Route index element={<HomePage />} />
          <Route path="rentals" element={<RentalsPage />} />
          <Route path="list-your-property" element={<LandlordsPage />} />
          <Route path="investor-deals" element={<InvestorDealsPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="contact" element={<ContactPage />} />
        </Route>

        {/* Admin Routes */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<RequireAuth><AdminLayout /></RequireAuth>}>
          <Route index element={<AdminDeals />} />
          <Route path="rentals" element={<AdminRentals />} />
          <Route path="property-leads" element={<AdminPropertyLeads />} />
          <Route path="leads" element={<AdminLeads />} />
          <Route path="content" element={<AdminContent />} />
          <Route path="password" element={<AdminPassword />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
)
