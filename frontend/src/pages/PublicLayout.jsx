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
    <div className="public-shell relative overflow-hidden min-h-screen bg-paper">
      {/* Animated Background Blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-brass/10 rounded-full mix-blend-multiply filter blur-[100px] opacity-70 animate-blob"></div>
        <div className="absolute top-[20%] right-[-10%] w-[40%] h-[40%] bg-moss/5 rounded-full mix-blend-multiply filter blur-[100px] opacity-70 animate-blob" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-[-20%] left-[20%] w-[60%] h-[60%] bg-brass/10 rounded-full mix-blend-multiply filter blur-[100px] opacity-70 animate-blob" style={{ animationDelay: '4s' }}></div>
      </div>
      
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar siteText={siteText} />
        <main className="public-main flex-1">
          <Outlet context={{ siteText }} />
        </main>
        <Footer siteText={siteText} />
        <BottomBanner />
      </div>
    </div>
  )
}

function Navbar() {
  return (
    <div className="container">
      <nav className="nav">
        <Link to="/" className="flex items-center gap-3 hover:opacity-90 transition-opacity" aria-label="RentForge Ventures">
          <div className="w-12 h-12 bg-moss rounded-2xl flex items-center justify-center shadow-md border border-moss-light">
            <img src="/assets/logo/key-icon.png" alt="RentForge" className="w-7 h-7 object-contain brightness-0 invert" onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'block'; }} />
            <span className="text-white font-display font-bold text-xl hidden">RF</span>
          </div>
          <div className="flex flex-col justify-center">
            <span className="text-moss text-[22px] md:text-[28px] font-bold font-display tracking-tight leading-[1.1]">RentForge</span>
            <span className="text-[#e68a00] text-[10px] md:text-[12px] font-bold tracking-[0.3em] uppercase leading-none mt-0.5">Ventures</span>
          </div>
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
