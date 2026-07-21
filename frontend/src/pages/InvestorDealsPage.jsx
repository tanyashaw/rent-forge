import React, { useEffect, useState } from 'react'
import { api } from '../api/client.js'

const INVESTOR_CATEGORIES = ['Commercial JV', 'Deal Package']

export default function InvestorDealsPage() {
  const [deals, setDeals] = useState([])
  const [filter, setFilter] = useState('All')
  const [loading, setLoading] = useState(true)
  const [selectedDeal, setSelectedDeal] = useState(null)
  const [prefilledEnquiry, setPrefilledEnquiry] = useState(null)

  useEffect(() => {
    api.getDeals().then(setDeals).catch(() => {}).finally(() => setLoading(false))
  }, [])

  const handleEnquireDeal = (deal) => {
    setSelectedDeal(null)
    setPrefilledEnquiry({
      interest: deal.category || 'Commercial JV',
      message: `I am interested in inquiring about the investment opportunity: "${deal.title}" (Ref #${deal.id}, ${deal.location || 'UK'}). Please provide full terms.`,
      dealTitle: deal.title,
    })
    const el = document.getElementById('investor-contact-form')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const filtered = filter === 'All' ? deals : deals.filter(d => d.category === filter)

  return (
    <div className="deals">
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
                  onClick={() => setSelectedDeal(deal)}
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
                  <h4 onClick={() => setSelectedDeal(deal)} style={{ cursor: 'pointer' }}>{deal.title}</h4>
                  {deal.location && <p className="deal-loc">{deal.location}</p>}
                  {deal.terms && <p className="deal-terms">{deal.terms}</p>}
                  <div className="deal-card-actions">
                    <button className="deal-btn-secondary" onClick={() => setSelectedDeal(deal)}>View Details</button>
                    <button className="deal-btn-primary" onClick={() => handleEnquireDeal(deal)}>Enquire →</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <hr style={{ margin: '60px 0 40px', borderColor: 'var(--line)' }} />

        <div id="investor-contact-form">
          <InvestorEnquiryForm prefilledEnquiry={prefilledEnquiry} setPrefilledEnquiry={setPrefilledEnquiry} />
        </div>
      </div>

      {selectedDeal && (
        <DealModal
          deal={selectedDeal}
          onClose={() => setSelectedDeal(null)}
          onEnquire={() => handleEnquireDeal(selectedDeal)}
        />
      )}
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

function InvestorEnquiryForm({ prefilledEnquiry, setPrefilledEnquiry }) {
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

  return (
    <div className="contact" style={{ padding: 0 }}>
      <div className="section-label" style={{ margin: '0 auto' }}>Investor Enquiry</div>
      <h2>Enquire About Investor Deals</h2>
      <p style={{ margin: '0 auto 20px' }}>Contact our sourcing team regarding Commercial JVs or pre-vetted deal packages.</p>

      {prefilledEnquiry && prefilledEnquiry.dealTitle && (
        <div className="contact-prefill-badge">
          Inquiring about deal: <strong>"{prefilledEnquiry.dealTitle}"</strong>
          <button className="prefill-clear-btn" onClick={() => setPrefilledEnquiry(null)}>Clear</button>
        </div>
      )}

      <form className="contact-form" onSubmit={submit}>
        <input required placeholder="Full name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        <input required type="email" placeholder="Business email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
        <input placeholder="Phone number (optional)" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
        <select value={form.interest} onChange={e => setForm({ ...form, interest: e.target.value })}>
          <option value="Commercial JV">Commercial JV (Capital Partners)</option>
          <option value="Deal Package">Deal Package (Property Investors)</option>
        </select>
        <textarea
          required
          rows={4}
          placeholder="Tell us about your capital budget, ROI targets, or specific pipeline queries..."
          value={form.message}
          onChange={e => setForm({ ...form, message: e.target.value })}
        />
        <button className="btn-primary" type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Submit Investor Enquiry'}
        </button>
        {status === 'sent' && <p className="form-note">Thanks — your investment enquiry has been sent. We will be in touch shortly.</p>}
        {status === 'error' && <p className="error-text">Submission failed, please try again.</p>}
      </form>
    </div>
  )
}
