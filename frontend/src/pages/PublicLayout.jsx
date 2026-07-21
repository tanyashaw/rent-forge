import React, { useEffect, useState } from 'react'
import { NavLink, Link, Outlet } from 'react-router-dom'
import { api } from '../api/client.js'

const DEFAULTS = {
  hero_heading: 'Guaranteed Rent for Landlords · Premium Homes for Tenants · High-Yield Deals for Investors.',
  hero_subtext:
    'RentForge Ventures bridges property owners, quality tenants, and capital partners — offering long-term Rent-to-Rent leases for landlords, quality rental homes for tenants, and vetted investment deals for investors.',
  about_text:
    'We work directly with property landlords, private investors, and commercial partners. Whether we are leasing properties on long-term guaranteed rent or co-structuring commercial joint ventures, every opportunity is transparent, professional, and built for long-term value.',
  contact_email: '',
  contact_phone: '',
}

export default function PublicLayout() {
  const [siteText, setSiteText] = useState(DEFAULTS)

  useEffect(() => {
    api.getContent().then(items => {
      const map = {}
      items.forEach(i => { map[i.key] = i.value })
      setSiteText({ ...DEFAULTS, ...map })
    }).catch(() => {})
  }, [])

  return (
    <div className="public-shell">
      <Navbar siteText={siteText} />
      <main className="public-main">
        <Outlet context={{ siteText }} />
      </main>
      <Footer siteText={siteText} />
      <BottomBanner />
    </div>
  )
}

function Navbar() {
  return (
    <div className="container">
      <nav className="nav">
        <Link to="/" className="nav-logo-link" aria-label="RentForge Ventures">
          <img src="/assets/logo/key-icon.png" alt="RentForge Ventures" className="brand-key-icon" />
          <span className="brand-title">RentForge <span>Ventures</span></span>
        </Link>
        <div className="nav-links">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/rentals">Rentals</NavLink>
          <NavLink to="/list-your-property">List Your Property</NavLink>
          <NavLink to="/investor-deals">Investor Deals</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/contact">Contact</NavLink>
          <Link to="/admin/login" className="nav-admin-link">Admin Login</Link>
          <Link to="/contact" className="nav-cta">Get in touch</Link>
        </div>
      </nav>
    </div>
  )
}

function Footer({ siteText }) {
  const email = siteText.contact_email

  return (
    <footer className="site-footer">
      <div className="container footer-content">
        <span>© {new Date().getFullYear()} RentForge Ventures Ltd. All rights reserved.</span>
        {email && <a href={`mailto:${email}`}>{email}</a>}
      </div>
    </footer>
  )
}

function BottomBanner() {
  return (
    <div className="bottom-banner">
      <div className="container">
        <span>RentForge Ventures Ltd · Certified & Registered Property Deal Sourcing Specialists (UK)</span>
      </div>
    </div>
  )
}
