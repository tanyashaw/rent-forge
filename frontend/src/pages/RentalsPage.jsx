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
    <div className="rentals-section">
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
                  onClick={() => setSelectedRental(r)}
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
                  <h4 onClick={() => setSelectedRental(r)} style={{ cursor: 'pointer' }}>{r.title}</h4>
                  <p className="deal-loc">{r.address}</p>
                  <p className="rental-specs">{r.bedrooms} Bed · {r.move_in_date || 'Available Now'}</p>
                  <div className="deal-card-actions">
                    <button className="deal-btn-primary" onClick={() => setSelectedRental(r)} style={{ width: '100%' }}>
                      Book a Viewing / Register Interest →
                    </button>
                  </div>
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
