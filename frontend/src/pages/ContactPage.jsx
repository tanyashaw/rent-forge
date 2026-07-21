import React, { useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import { api } from '../api/client.js'

export default function ContactPage() {
  const { siteText } = useOutletContext()
  const [form, setForm] = useState({ name: '', email: '', phone: '', interest: 'Commercial JV', message: '' })
  const [status, setStatus] = useState('idle')

  const submit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      await api.submitLead(form)
      setStatus('sent')
      setForm({ name: '', email: '', phone: '', interest: 'Commercial JV', message: '' })
    } catch {
      setStatus('error')
    }
  }

  const email = siteText?.contact_email
  const phone = siteText?.contact_phone

  return (
    <div className="contact" style={{ padding: '60px 0 80px' }}>
      <div className="container">
        <div className="section-label" style={{ margin: '0 auto' }}>Get in touch</div>
        <h2>General & Business Enquiries</h2>
        <p>Whether you are an investor, landlord, or business partner, send us a message below.</p>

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
            <option value="Rent-to-Rent">Rent-to-Rent (Landlords)</option>
            <option value="General">General Business Enquiry</option>
          </select>
          <textarea
            required
            rows={4}
            placeholder="Tell us about your enquiry or proposal..."
            value={form.message}
            onChange={e => setForm({ ...form, message: e.target.value })}
          />
          <button className="btn-primary" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send Message'}
          </button>
          {status === 'sent' && <p className="form-note">Thanks — your message has been sent. We will be in touch shortly.</p>}
          {status === 'error' && <p className="error-text">Submission failed, please try again.</p>}
        </form>
      </div>
    </div>
  )
}
