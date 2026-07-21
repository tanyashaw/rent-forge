import React, { useState } from 'react'
import { api } from '../api/client.js'

export default function LandlordsPage() {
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
    <div className="landlord-section">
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
