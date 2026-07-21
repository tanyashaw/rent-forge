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
    <div className="w-full min-h-screen bg-paper flex flex-col">
      {/* Balanced Blurred Hero Header */}
      <div className="relative w-full h-[45vh] min-h-[350px] flex flex-col justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=80" 
            alt="Investment Deals background" 
            className="w-full h-full object-cover filter blur-[2px] scale-105 opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-moss/95 via-moss/80 to-moss/50 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-black/20"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full text-center">
          <div className="text-brass font-bold uppercase tracking-[0.2em] text-sm mb-4 inline-block px-4 py-1.5 border border-brass/30 rounded-full backdrop-blur-md bg-white/10 shadow-[0_0_15px_rgba(191,152,80,0.2)]">For Investors</div>
          <h1 className="text-4xl md:text-6xl font-display text-white font-bold drop-shadow-xl mb-6">Investor Deal Pipeline</h1>
          <p className="text-paper/90 text-lg md:text-xl max-w-2xl mx-auto font-light drop-shadow-md">Pre-vetted Commercial Joint Ventures and Deal Packages for property investors.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16 w-full flex-1">
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {['All', ...INVESTOR_CATEGORIES].map(c => (
            <button
              key={c}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 shadow-sm ${filter === c ? 'bg-moss text-white shadow-md scale-105' : 'bg-white text-moss border border-line hover:bg-moss/5'}`}
              onClick={() => setFilter(c)}
            >
              {c}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64 text-moss font-medium">Loading investor opportunities…</div>
        ) : deals.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-center bg-white rounded-2xl border border-line shadow-sm p-8">
            <p className="text-gray-500 text-lg mb-4">No investor deals listed in this category right now.</p>
            <p className="text-sm text-gray-400">Check back soon or enquire for bespoke sourcing.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {deals.map(deal => (
              <div className="group bg-white rounded-2xl border border-line shadow-sm hover:shadow-xl hover:border-brass/30 flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-2 cursor-pointer" key={deal.id}>
                <div className="h-56 w-full overflow-hidden relative" onClick={() => setSelectedDeal(deal)}>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent z-10"></div>
                  <img src={deal.image_url || 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80'} alt={deal.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute top-4 left-4 z-20 bg-brass text-white text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full shadow-lg">{deal.category}</div>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h4 className="text-xl font-display text-moss font-bold mb-2 group-hover:text-brass transition-colors" onClick={() => setSelectedDeal(deal)}>{deal.title}</h4>
                  {deal.location && <p className="text-gray-500 text-sm mb-4 truncate">{deal.location}</p>}
                  {deal.terms && <p className="text-sm text-gray-600 line-clamp-2 border-t border-dashed border-line pt-4 mt-auto mb-6">{deal.terms}</p>}
                  
                  <div className="flex items-center gap-3">
                    <button className="flex-1 bg-white text-moss border border-line py-2.5 rounded-xl text-sm font-semibold hover:bg-paper transition-colors" onClick={() => setSelectedDeal(deal)}>View Details</button>
                    <button className="flex-1 bg-moss text-white py-2.5 rounded-xl text-sm font-semibold hover:bg-moss-light shadow-md hover:shadow-lg transition-all" onClick={() => handleEnquireDeal(deal)}>Enquire →</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <hr className="my-16 border-line" />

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
