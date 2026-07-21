import React from 'react'
import { useOutletContext } from 'react-router-dom'

export default function AboutPage() {
  const { siteText } = useOutletContext()
  const text = siteText?.about_text || 'We work directly with property landlords, private investors, and commercial partners to structure high-yield property deals.'

  return (
    <div className="about" style={{ padding: '60px 0' }}>
      <div className="container about-compact-container">
        <div className="about-compact-card" style={{ maxWidth: 840, margin: '0 auto' }}>
          <div className="owner-avatar-wrap">
            <img src="/assets/photos/owner.jpg" alt="Founder & Principal Director" className="owner-avatar-img" />
          </div>
          <div className="about-compact-body">
            <span className="owner-role">Founder & Principal Director</span>
            <h3>RentForge Ventures Ltd</h3>
            <p className="compact-about-text" style={{ fontSize: 16, lineHeight: 1.65 }}>{text}</p>
            <address className="compact-address">
              Mitcham, Surrey CR4 4GG, United Kingdom
            </address>
          </div>
        </div>
      </div>
    </div>
  )
}
