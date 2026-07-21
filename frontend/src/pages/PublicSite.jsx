import React, { useEffect, useState } from 'react'
import { api } from '../api/client.js'

const INVESTOR_CATEGORIES = ['Commercial JV', 'Deal Package']

// Default copy
const DEFAULTS = {
  hero_heading: 'Guaranteed Rent for Landlords · Premium Homes for Tenants · High-Yield Deals for Investors.',
  hero_subtext:
    'RentForge Ventures bridges property owners, quality tenants, and capital partners — offering long-term Rent-to-Rent leases for landlords, quality rental homes for tenants, and vetted investment deals for investors.',
  about_text:
    'We work directly with property landlords, private investors, and commercial partners. Whether we are leasing properties on long-term guaranteed rent or co-structuring commercial joint ventures, every opportunity is transparent, professional, and built for long-term value.',
  contact_email: '',
  contact_phone: '',
}

export default function PublicSite() {
  const [deals, setDeals] = useState([])
  const [rentals, setRentals] = useState([])
  const [dealFilter, setDealFilter] = useState('All')
  const [loadingDeals, setLoadingDeals] = useState(true)
  const [loadingRentals, setLoadingRentals] = useState(true)
  const [siteText, setSiteText] = useState(DEFAULTS)

  // Modals state
  const [selectedDeal, setSelectedDeal] = useState(null)
  const [selectedRental, setSelectedRental] = useState(null)
  const [prefilledEnquiry, setPrefilledEnquiry] = useState(null)

  useEffect(() => {
    // Load investor deals
    api.getDeals().then(setDeals).catch(() => {}).finally(() => setLoadingDeals(false))

    // Load tenant rentals
    api.getRentals({ status: 'available' }).then(setRentals).catch(() => {}).finally(() => setLoadingRentals(false))

    // Load editable site text
    api.getContent().then(items => {
      const map = {}
      items.forEach(i => { map[i.key] = i.value })
      setSiteText({ ...DEFAULTS, ...map })
    }).catch(() => {})
  }, [])

  const handleEnquireDeal = (deal) => {
    setSelectedDeal(null)
    setPrefilledEnquiry({
      interest: deal.category || 'Commercial JV',
      message: `I am interested in inquiring about the investment opportunity: "${deal.title}" (Ref #${deal.id}, ${deal.location || 'UK'}). Please provide full terms.`,
      dealTitle: deal.title,
    })
    const el = document.getElementById('contact')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const filteredDeals = dealFilter === 'All' ? deals : deals.filter(d => d.category === dealFilter)

  return (
    <div>
      <Nav />
      <Hero siteText={siteText} />
      <AudienceSplit />

      {/* TENANTS SECTION */}
      <RentalsSection
        rentals={rentals}
        loading={loadingRentals}
        onSelectRental={setSelectedRental}
      />

      {/* LANDLORDS SECTION */}
      <LandlordSection />

      {/* INVESTORS SECTION */}
      <DealsSection
        deals={filteredDeals}
        filter={dealFilter}
        setFilter={setDealFilter}
        loading={loadingDeals}
        onSelectDeal={setSelectedDeal}
        onEnquireDeal={handleEnquireDeal}
      />

      <ServicesSection />
      <ContactSection siteText={siteText} prefilledEnquiry={prefilledEnquiry} setPrefilledEnquiry={setPrefilledEnquiry} />
      <AboutSection siteText={siteText} />
      <Footer siteText={siteText} />
      <BottomBanner />

      {/* Modals */}
      {selectedDeal && (
        <DealModal
          deal={selectedDeal}
          onClose={() => setSelectedDeal(null)}
          onEnquire={() => handleEnquireDeal(selectedDeal)}
        />
      )}

      {selectedRental && (
        <TenantViewingModal
          rental={selectedRental}
          onClose={() => setSelectedRental(null)}
        />
      )}
    </div>
  )
}

function Nav() {
  return (
    <div className="container">
      <nav className="nav">
        <a href="/" className="nav-logo-link" aria-label="RentForge Ventures">
          <img src="/assets/logo/key-icon.png" alt="RentForge Ventures" className="brand-key-icon" />
          <span className="brand-title">RentForge <span>Ventures</span></span>
        </a>
        <div className="nav-links">
          <a href="#rentals">Available Rentals</a>
          <a href="#landlord-submit">List Your Property</a>
          <a href="#deals">Investor Deals</a>
          <a href="#about">About</a>
          <a href="/admin/login" className="nav-admin-link">Admin Login</a>
          <a href="#contact" className="nav-cta">Get in touch</a>
        </div>
      </nav>
    </div>
  )
}

function Hero({ siteText }) {
  const heading = siteText.hero_heading || DEFAULTS.hero_heading
  const subtext  = siteText.hero_subtext  || DEFAULTS.hero_subtext

  return (
    <div className="hero">
      <div className="container">
        <div className="hero-eyebrow">Property Deal Sourcing & Management</div>
        <h1>{heading}</h1>
        <p>{subtext}</p>
        <div className="hero-actions">
          <a href="#rentals" className="btn-primary">Browse Rentals</a>
          <a href="#landlord-submit" className="btn-secondary">Landlords: Get Guaranteed Rent</a>
          <a href="#deals" className="btn-secondary">Investors: View Pipeline</a>
        </div>
      </div>
    </div>
  )
}

function AudienceSplit() {
  return (
    <div className="audience-split">
      <div className="container audience-grid">
        <a href="#rentals" className="audience-card">
          <span className="audience-badge">For Tenants</span>
          <h3>Looking to Rent?</h3>
          <p>Browse our quality, fully managed rental properties available across South London & Surrey.</p>
          <span className="audience-link">Browse Available Properties →</span>
        </a>
        <a href="#landlord-submit" className="audience-card audience-card--highlight">
          <span className="audience-badge">For Landlords</span>
          <h3>Have a Property?</h3>
          <p>Get guaranteed fixed monthly rent with zero void periods and 100% hands-off property management.</p>
          <span className="audience-link">Submit Property for Guaranteed Rent →</span>
        </a>
        <a href="#deals" className="audience-card">
          <span className="audience-badge">For Investors</span>
          <h3>Looking for Deals?</h3>
          <p>Access high-yield commercial joint ventures and turnkey pre-vetted property deal packages.</p>
          <span className="audience-link">View Investor Deal Pipeline →</span>
        </a>
      </div>
    </div>
  )
}

/* 1. TENANTS SECTION */
function RentalsSection({ rentals, loading, onSelectRental }) {
  return (
    <div className="rentals-section" id="rentals">
      <div className="container">
        <div className="section-label">For Tenants</div>
        <h2 className="section-title">Available Rental Properties</h2>
        <p className="section-sub">Fully furnished, high-specification homes managed directly by RentForge Ventures under our Rent-to-Rent program.</p>

        {loading ? (
          <div className="empty-state">Loading rental properties…</div>
        ) : rentals.length === 0 ? (
          <div className="empty-state">No properties available right now — check back soon or send us a viewing request.</div>
        ) : (
          <div className="deal-grid">
            {rentals.map(r => (
              <div className="deal-card rental-card" key={r.id}>
                <div
                  className="deal-image"
                  onClick={() => onSelectRental(r)}
                  style={{
                    cursor: 'pointer',
                    backgroundImage: r.image_url ? `url(${r.image_url})` : 'none',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }}
                >
                  <span className="rental-price-tag">£{r.monthly_rent}/mo</span>
                  <span className="deal-tag">{r.property_type}</span>
                </div>
                <div className="deal-body">
                  <h4 onClick={() => onSelectRental(r)} style={{ cursor: 'pointer' }}>{r.title}</h4>
                  <p className="deal-loc">{r.address}</p>
                  <p className="rental-specs">{r.bedrooms} Bed · {r.move_in_date || 'Available Now'}</p>
                  <div className="deal-card-actions">
                    <button className="deal-btn-primary" onClick={() => onSelectRental(r)} style={{ width: '100%' }}>
                      Book a Viewing / Register Interest →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function TenantViewingModal({ rental, onClose }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', move_date: '', message: '' })
  const [status, setStatus] = useState('idle')

  const submit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      await api.submitLead({
        name: form.name,
        email: form.email,
        phone: form.phone,
        interest: `Tenant Viewing: ${rental.title}`,
        message: `[TENANT VIEWING REQUEST for "${rental.title}" at ${rental.address}]\nPreferred Move-in: ${form.move_date || 'Flexible'}\nMessage: ${form.message}`
      })
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className="deal-modal-backdrop" onClick={onClose}>
      <div className="deal-modal-content" onClick={e => e.stopPropagation()}>
        <button className="deal-modal-close" onClick={onClose}>✕</button>
        {rental.image_url && <div className="deal-modal-image" style={{ backgroundImage: `url(${rental.image_url})` }} />}
        
        <div className="deal-modal-header">
          <span className="rental-price-tag" style={{ position: 'static', display: 'inline-block', marginBottom: 6 }}>£{rental.monthly_rent}/mo</span>
          <h2>{rental.title}</h2>
          <p className="deal-loc">{rental.address}</p>
        </div>

        <div className="deal-modal-body">
          <div className="deal-modal-terms-box" style={{ marginBottom: 16 }}>
            <p><strong>Property Specs:</strong> {rental.bedrooms} Bedroom {rental.property_type} · Deposit: £{rental.deposit || rental.monthly_rent} · {rental.move_in_date || 'Available Immediately'}</p>
          </div>
          {rental.description && <p>{rental.description}</p>}

          <hr style={{ margin: '20px 0', borderColor: 'var(--line)' }} />

          <h4 style={{ margin: '0 0 12px' }}>Book a Viewing / Register Interest</h4>
          {status === 'sent' ? (
            <p className="form-note" style={{ color: 'var(--moss)', fontWeight: 600 }}>Thank you! Your viewing request has been received. We will contact you shortly.</p>
          ) : (
            <form onSubmit={submit} className="contact-form" style={{ margin: 0, maxWidth: '100%' }}>
              <input required placeholder="Full Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <input required type="email" placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                <input required placeholder="Phone Number" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
              </div>
              <input placeholder="Preferred Move-in Date (optional)" value={form.move_date} onChange={e => setForm({ ...form, move_date: e.target.value })} />
              <textarea placeholder="Any questions or tenant details..." value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} rows={3} />
              <button className="btn-primary" type="submit" disabled={status === 'sending'}>
                {status === 'sending' ? 'Submitting…' : 'Submit Viewing Request'}
              </button>
              {status === 'error' && <p className="error-text">Submission failed, please try again.</p>}
            </form>
          )}
        </div>
      </div>
    </div>
  )
}

/* 2. LANDLORDS SECTION */
function LandlordSection() {
  const [form, setForm] = useState({
    owner_name: '',
    email: '',
    phone: '',
    property_address: '',
    property_type: 'House',
    bedrooms: 3,
    current_rent: '',
    wants_to_rent_or_sell: 'rent',
    asking_price_or_rent: '',
    notes: ''
  })
  const [status, setStatus] = useState('idle')

  const submit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      await api.submitPropertyLead(form)
      setStatus('sent')
      setForm({
        owner_name: '',
        email: '',
        phone: '',
        property_address: '',
        property_type: 'House',
        bedrooms: 3,
        current_rent: '',
        wants_to_rent_or_sell: 'rent',
        asking_price_or_rent: '',
        notes: ''
      })
    } catch {
      setStatus('error')
    }
  }

  return (
    <div className="landlord-section" id="landlord-submit">
      <div className="container">
        <div className="landlord-card-wrapper">
          <div className="section-label">For Landlords & Property Owners</div>
          <h2>Get Guaranteed Rent for Your Property</h2>
          <p className="section-sub">
            Lease your property to RentForge Ventures for 3–5 years. Enjoy guaranteed monthly rent, zero void periods, zero tenant management hassle, and complete peace of mind.
          </p>

          <form className="landlord-form" onSubmit={submit}>
            <div className="form-grid-2">
              <div>
                <label>Full Name *</label>
                <input required value={form.owner_name} onChange={e => setForm({ ...form, owner_name: e.target.value })} placeholder="e.g. David Miller" />
              </div>
              <div>
                <label>Email Address *</label>
                <input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="david@example.com" />
              </div>
            </div>

            <div className="form-grid-2">
              <div>
                <label>Phone Number *</label>
                <input required value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="+44 7700 900123" />
              </div>
              <div>
                <label>Property Address *</label>
                <input required value={form.property_address} onChange={e => setForm({ ...form, property_address: e.target.value })} placeholder="e.g. 42 Elm Road, Croydon, CR0 2EE" />
              </div>
            </div>

            <div className="form-grid-3">
              <div>
                <label>Property Type</label>
                <select value={form.property_type} onChange={e => setForm({ ...form, property_type: e.target.value })}>
                  <option value="House">House</option>
                  <option value="Flat">Flat / Apartment</option>
                  <option value="HMO">HMO House</option>
                  <option value="Commercial">Commercial Property</option>
                </select>
              </div>
              <div>
                <label>Number of Bedrooms</label>
                <input type="number" min="1" max="20" value={form.bedrooms} onChange={e => setForm({ ...form, bedrooms: parseInt(e.target.value) || 1 })} />
              </div>
              <div>
                <label>Option Preference</label>
                <select value={form.wants_to_rent_or_sell} onChange={e => setForm({ ...form, wants_to_rent_or_sell: e.target.value })}>
                  <option value="rent">Rent to us (Guaranteed Rent)</option>
                  <option value="sell">Sell to us</option>
                  <option value="either">Open to either Rent or Sell</option>
                </select>
              </div>
            </div>

            <div className="form-grid-2">
              <div>
                <label>Current Monthly Rent (if currently let)</label>
                <input value={form.current_rent} onChange={e => setForm({ ...form, current_rent: e.target.value })} placeholder="e.g. £1,400/mo or Vacant" />
              </div>
              <div>
                <label>Asking Rent / Price Expectation</label>
                <input value={form.asking_price_or_rent} onChange={e => setForm({ ...form, asking_price_or_rent: e.target.value })} placeholder="e.g. £1,600/mo guaranteed" />
              </div>
            </div>

            <div>
              <label>Additional Property Details / Notes</label>
              <textarea rows={3} value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} placeholder="Any details on property condition, refurbishment needs, or lease timeline..." />
            </div>

            <button className="btn-primary" type="submit" disabled={status === 'sending'} style={{ marginTop: 10 }}>
              {status === 'sending' ? 'Submitting Property…' : 'Submit Property for Guaranteed Rent Review →'}
            </button>
            {status === 'sent' && <p className="form-note" style={{ color: 'var(--moss)', fontWeight: 600 }}>Thank you! Your property details have been submitted directly to our acquisitions pipeline. We will review and contact you shortly.</p>}
            {status === 'error' && <p className="error-text">Submission failed. Please check your details and try again.</p>}
          </form>
        </div>
      </div>
    </div>
  )
}

/* 3. INVESTORS SECTION */
function DealsSection({ deals, filter, setFilter, loading, onSelectDeal, onEnquireDeal }) {
  return (
    <div className="deals" id="deals">
      <div className="container">
        <div className="deals-header">
          <div>
            <div className="section-label">For Investors</div>
            <h2 className="section-title" style={{ marginBottom: 0 }}>Investor Deal Pipeline</h2>
            <p style={{ color: '#6b7770', fontSize: 14, margin: '6px 0 0' }}>Pre-vetted Commercial Joint Ventures and Deal Packages for property investors.</p>
          </div>
          <div className="filter-row">
            {['All', ...INVESTOR_CATEGORIES].map(c => (
              <button
                key={c}
                className={`filter-btn ${filter === c ? 'active' : ''}`}
                onClick={() => setFilter(c)}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="empty-state">Loading investor opportunities…</div>
        ) : deals.length === 0 ? (
          <div className="empty-state">No investor deals listed in this category right now — check back soon or enquire for bespoke sourcing.</div>
        ) : (
          <div className="deal-grid">
            {deals.map(deal => (
              <div className="deal-card" key={deal.id}>
                <div
                  className="deal-image"
                  onClick={() => onSelectDeal(deal)}
                  style={{
                    cursor: 'pointer',
                    backgroundImage: deal.image_url ? `url(${deal.image_url})` : 'none',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }}
                >
                  <span className="deal-tag">{deal.category}</span>
                </div>
                <div className="deal-body">
                  <h4 onClick={() => onSelectDeal(deal)} style={{ cursor: 'pointer' }}>{deal.title}</h4>
                  {deal.location && <p className="deal-loc">{deal.location}</p>}
                  {deal.terms && <p className="deal-terms">{deal.terms}</p>}
                  <div className="deal-card-actions">
                    <button className="deal-btn-secondary" onClick={() => onSelectDeal(deal)}>View Details</button>
                    <button className="deal-btn-primary" onClick={() => onEnquireDeal(deal)}>Enquire →</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function DealModal({ deal, onClose, onEnquire }) {
  return (
    <div className="deal-modal-backdrop" onClick={onClose}>
      <div className="deal-modal-content" onClick={e => e.stopPropagation()}>
        <button className="deal-modal-close" onClick={onClose}>✕</button>
        {deal.image_url && <div className="deal-modal-image" style={{ backgroundImage: `url(${deal.image_url})` }} />}
        
        <div className="deal-modal-header">
          <span className="deal-tag">{deal.category}</span>
          {deal.location && <span className="deal-modal-loc">{deal.location}</span>}
          <h2>{deal.title}</h2>
        </div>

        <div className="deal-modal-body">
          {deal.description && (
            <div className="deal-modal-section">
              <h5>Investment Overview</h5>
              <p>{deal.description}</p>
            </div>
          )}
          {deal.terms && (
            <div className="deal-modal-section deal-modal-terms-box">
              <h5>Financial Terms & Structure</h5>
              <p>{deal.terms}</p>
            </div>
          )}
        </div>

        <div className="deal-modal-footer">
          <button className="btn-secondary" onClick={onClose}>Close</button>
          <button className="btn-primary" onClick={onEnquire}>Enquire About This Opportunity →</button>
        </div>
      </div>
    </div>
  )
}

function ServicesSection() {
  const items = [
    {
      title: 'Rent-to-Rent (For Landlords)',
      desc: 'We lease your property on a long-term fixed rent contract with guaranteed monthly income, zero void periods, and complete management.',
    },
    {
      title: 'Commercial JVs (For Capital Partners)',
      desc: 'Partner your investment capital with our commercial deal expertise. We co-structure high-margin commercial opportunities and split profits on transparent terms.',
    },
    {
      title: 'Deal Packages (For Property Investors)',
      desc: 'Access turnkey, pre-vetted property investment opportunities ready for action. Fully packaged below-market-value (BMV) deals without sourcing legwork.',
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
              <a href="#contact">Discuss Service →</a>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function ContactSection({ siteText, prefilledEnquiry, setPrefilledEnquiry }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', interest: 'Commercial JV', message: '' })
  const [status, setStatus] = useState('idle')

  useEffect(() => {
    if (prefilledEnquiry) {
      setForm(prev => ({
        ...prev,
        interest: prefilledEnquiry.interest || prev.interest,
        message: prefilledEnquiry.message || prev.message
      }))
    }
  }, [prefilledEnquiry])

  const submit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      await api.submitLead(form)
      setStatus('sent')
      setForm({ name: '', email: '', phone: '', interest: 'Commercial JV', message: '' })
      setPrefilledEnquiry(null)
    } catch {
      setStatus('error')
    }
  }

  const email = siteText.contact_email
  const phone = siteText.contact_phone

  return (
    <div className="contact" id="contact">
      <div className="container">
        <div className="section-label">General & Investor Enquiries</div>
        <h2>General Contact Form</h2>
        <p>For investor queries, commercial JV proposals, or general company business.</p>

        {prefilledEnquiry && prefilledEnquiry.dealTitle && (
          <div className="contact-prefill-badge">
            ✓ Inquiring about investor deal: <strong>"{prefilledEnquiry.dealTitle}"</strong>
            <button className="prefill-clear-btn" onClick={() => setPrefilledEnquiry(null)}>Clear</button>
          </div>
        )}

        {(email || phone) && (
          <div className="contact-details">
            {email && <span><a href={`mailto:${email}`}>{email}</a></span>}
            {phone && <span>{phone}</span>}
          </div>
        )}

        <form className="contact-form" onSubmit={submit}>
          <input required placeholder="Full name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
          <input required type="email" placeholder="Business email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
          <input placeholder="Phone number (optional)" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
          <select value={form.interest} onChange={e => setForm({ ...form, interest: e.target.value })}>
            <option value="Commercial JV">Commercial JV (Capital Partners)</option>
            <option value="Deal Package">Deal Package (Property Investors)</option>
            <option value="General">General Business Query</option>
          </select>
          <textarea
            required
            rows={4}
            placeholder="Tell us about your enquiry or proposal..."
            value={form.message}
            onChange={e => setForm({ ...form, message: e.target.value })}
          />
          <button className="btn-primary" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send General Enquiry'}
          </button>
          {status === 'sent' && <p className="form-note">Thanks — your message has been sent. We'll be in touch shortly.</p>}
          {status === 'error' && <p className="error-text">Submission failed, please try again.</p>}
        </form>
      </div>
    </div>
  )
}

function AboutSection({ siteText }) {
  const text = siteText.about_text || DEFAULTS.about_text

  return (
    <div className="about" id="about">
      <div className="container about-compact-container">
        <div className="about-compact-card">
          <div className="owner-avatar-wrap">
            <img src="/assets/photos/owner.jpg" alt="Founder & Principal Director" className="owner-avatar-img" />
          </div>
          <div className="about-compact-body">
            <span className="owner-role">Founder & Principal Director</span>
            <h3>RentForge Ventures Ltd</h3>
            <p className="compact-about-text">{text}</p>
            <address className="compact-address">
              Mitcham, Surrey CR4 4GG, United Kingdom
            </address>
          </div>
        </div>
      </div>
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
