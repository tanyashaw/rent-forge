import React, { useEffect, useState } from 'react'
import { api } from '../api/client.js'

export default function RentalsPage() {
  const [rentals, setRentals] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedRental, setSelectedRental] = useState(null)

  useEffect(() => {
    api.getRentals({ status: 'available' }).then(setRentals).catch(() => {}).finally(() => setLoading(false))
  }, [])

  return (
    <div className="w-full min-h-screen bg-paper flex flex-col">
      {/* Balanced Blurred Hero Header */}
      <div className="relative w-full h-[45vh] min-h-[350px] flex flex-col justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1556912173-3bb406ef7e77?auto=format&fit=crop&w=1920&q=80" 
            alt="Rentals background" 
            className="w-full h-full object-cover filter blur-[2px] scale-105 opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-moss/95 via-moss/80 to-moss/50 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-black/20"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full text-center">
          <div className="text-brass font-bold uppercase tracking-[0.2em] text-sm mb-4 inline-block px-4 py-1.5 border border-brass/30 rounded-full backdrop-blur-md bg-white/10 shadow-[0_0_15px_rgba(191,152,80,0.2)]">For Tenants</div>
          <h1 className="text-4xl md:text-6xl font-display text-white font-bold drop-shadow-xl mb-6">Available Rentals</h1>
          <p className="text-paper/90 text-lg md:text-xl max-w-2xl mx-auto font-light drop-shadow-md">Fully furnished, high-specification homes managed directly by RentForge Ventures.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16 w-full flex-1">
        {loading ? (
          <div className="flex justify-center items-center h-64 text-moss font-medium">Loading rental properties…</div>
        ) : rentals.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-center bg-white rounded-2xl border border-line shadow-sm p-8">
            <p className="text-gray-500 text-lg mb-4">No properties available right now.</p>
            <p className="text-sm text-gray-400">Check back soon or send us a viewing request.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {rentals.map(r => (
              <div className="group bg-white rounded-2xl border border-line shadow-sm hover:shadow-xl hover:border-brass/30 flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-2 cursor-pointer" key={r.id} onClick={() => setSelectedRental(r)}>
                <div className="h-64 w-full overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10"></div>
                  <img src={r.image_url || 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=600&q=80'} alt={r.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute top-4 right-4 z-20 bg-moss text-white text-sm font-bold px-3 py-1.5 rounded-full shadow-lg">£{r.monthly_rent}/mo</div>
                  <div className="absolute bottom-4 left-4 z-20 bg-white/20 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider px-2 py-1 rounded border border-white/30">{r.property_type}</div>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h4 className="text-xl font-display text-moss font-bold mb-2 group-hover:text-brass transition-colors">{r.title}</h4>
                  <p className="text-gray-500 text-sm mb-4 truncate">{r.address}</p>
                  
                  <div className="flex items-center gap-4 text-sm font-semibold text-moss pt-4 border-t border-dashed border-line mt-auto mb-6">
                    <span>{r.bedrooms} Bed</span>
                    <span className="w-1 h-1 rounded-full bg-brass"></span>
                    <span>{r.move_in_date || 'Available Now'}</span>
                  </div>
                  
                  <button className="w-full bg-white text-moss border border-line py-3 rounded-xl font-semibold group-hover:bg-moss group-hover:text-white group-hover:border-moss transition-colors shadow-sm">
                    Book Viewing →
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {selectedRental && (
        <TenantViewingModal
          rental={selectedRental}
          onClose={() => setSelectedRental(null)}
        />
      )}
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
