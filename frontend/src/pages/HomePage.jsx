import React from 'react'
import { Link, useOutletContext } from 'react-router-dom'

export default function HomePage() {
  const { siteText } = useOutletContext()

  return (
    <div>
      <Hero siteText={siteText} />
      <AudienceSplit />
      <ServicesSection />
    </div>
  )
}

function Hero({ siteText }) {
  const heading = siteText.hero_heading
  const subtext = siteText.hero_subtext

  return (
    <div className="hero">
      <div className="container">
        <div className="hero-eyebrow">Property Deal Sourcing & Management</div>
        <h1>{heading}</h1>
        <p>{subtext}</p>
        <div className="hero-actions">
          <Link to="/rentals" className="btn-primary">Browse Rentals</Link>
          <Link to="/list-your-property" className="btn-secondary">Landlords: Get Guaranteed Rent</Link>
          <Link to="/investor-deals" className="btn-secondary">Investors: View Pipeline</Link>
        </div>
      </div>
    </div>
  )
}

function AudienceSplit() {
  return (
    <div className="audience-split">
      <div className="container audience-grid">
        <Link to="/rentals" className="audience-card">
          <span className="audience-badge">For Tenants</span>
          <h3>Looking to Rent?</h3>
          <p>Browse our quality, fully managed rental properties available across South London & Surrey.</p>
          <span className="audience-link">Browse Available Properties →</span>
        </Link>
        <Link to="/list-your-property" className="audience-card audience-card--highlight">
          <span className="audience-badge">For Landlords</span>
          <h3>Have a Property?</h3>
          <p>Get guaranteed fixed monthly rent with zero void periods and 100% hands-off property management.</p>
          <span className="audience-link">Submit Property for Guaranteed Rent →</span>
        </Link>
        <Link to="/investor-deals" className="audience-card">
          <span className="audience-badge">For Investors</span>
          <h3>Looking for Deals?</h3>
          <p>Access high-yield commercial joint ventures and turnkey pre-vetted property deal packages.</p>
          <span className="audience-link">View Investor Deal Pipeline →</span>
        </Link>
      </div>
    </div>
  )
}

function ServicesSection() {
  const items = [
    {
      title: 'Rent-to-Rent (For Landlords)',
      desc: 'We lease your property on a long-term fixed rent contract with guaranteed monthly income, zero void periods, and complete management.',
      link: '/list-your-property'
    },
    {
      title: 'Commercial JVs (For Capital Partners)',
      desc: 'Partner your investment capital with our commercial deal expertise. We co-structure high-margin commercial opportunities and split profits on transparent terms.',
      link: '/investor-deals'
    },
    {
      title: 'Deal Packages (For Property Investors)',
      desc: 'Access turnkey, pre-vetted property investment opportunities ready for action. Fully packaged below-market-value (BMV) deals without sourcing legwork.',
      link: '/investor-deals'
    },
  ]

  return (
    <div className="services" id="services">
      <div className="container">
        <div className="section-label">Service Lines</div>
        <h2 className="section-title">Three ways we create property value</h2>
        <div className="service-grid">
          {items.map((item, i) => (
            <div className="service-card" key={item.title}>
              <div className="service-num">0{i + 1}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
              <Link to={item.link}>Explore Service →</Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
