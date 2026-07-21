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
    <div className="py-16 md:py-24 relative z-10">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 items-start">
        
        {/* Left Column: Info & Image */}
        <div className="flex flex-col gap-6">
          <div>
            <div className="text-brass font-bold uppercase tracking-widest text-sm mb-3">Get in touch</div>
            <h2 className="text-4xl md:text-5xl font-display text-moss font-bold mb-4">General & Business Enquiries</h2>
            <p className="text-gray-600 text-lg leading-relaxed">Whether you are an investor, landlord, or business partner, send us a message below.</p>
          </div>

          {(email || phone) && (
            <div className="flex flex-col gap-3 mt-2 bg-white/50 backdrop-blur-sm p-6 rounded-xl border border-line">
              {email && <div className="text-[15px]">
                <strong className="text-moss">Email:</strong> <a href={`mailto:${email}`} className="text-moss font-medium hover:text-brass transition-colors">{email}</a>
              </div>}
              {phone && <div className="text-[15px]">
                <strong className="text-moss">Phone:</strong> <span className="text-gray-700">{phone}</span>
              </div>}
            </div>
          )}
          
          
        </div>

        {/* Right Column: Form */}
        <div className="relative">
          {/* Decorative background element behind the form */}
          <div className="absolute -inset-4 bg-brass/5 rounded-3xl blur-xl z-0"></div>
          
          <form className="relative z-10 bg-white p-8 md:p-10 rounded-2xl shadow-xl border border-line flex flex-col gap-5" onSubmit={submit}>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-moss">Full Name</label>
              <input required placeholder="Your name" className="w-full p-3.5 border border-line rounded-xl text-sm bg-paper focus:outline-none focus:border-brass focus:bg-white focus:ring-4 focus:ring-brass/10 transition-all duration-200" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
            </div>
            
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-moss">Business Email</label>
              <input required type="email" placeholder="Your email address" className="w-full p-3.5 border border-line rounded-xl text-sm bg-paper focus:outline-none focus:border-brass focus:bg-white focus:ring-4 focus:ring-brass/10 transition-all duration-200" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-moss">Phone Number (Optional)</label>
              <input placeholder="Your phone number" className="w-full p-3.5 border border-line rounded-xl text-sm bg-paper focus:outline-none focus:border-brass focus:bg-white focus:ring-4 focus:ring-brass/10 transition-all duration-200" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-moss">Enquiry Type</label>
              <select className="w-full p-3.5 border border-line rounded-xl text-sm bg-paper focus:outline-none focus:border-brass focus:bg-white focus:ring-4 focus:ring-brass/10 transition-all duration-200 appearance-none" value={form.interest} onChange={e => setForm({ ...form, interest: e.target.value })}>
                <option value="Commercial JV">Commercial JV (Capital Partners)</option>
                <option value="Deal Package">Deal Package (Property Investors)</option>
                <option value="Rent-to-Rent">Rent-to-Rent (Landlords)</option>
                <option value="General">General Business Enquiry</option>
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-moss">Message</label>
              <textarea
                required
                rows={4}
                placeholder="Tell us about your enquiry or proposal..."
                className="w-full p-3.5 border border-line rounded-xl text-sm bg-paper focus:outline-none focus:border-brass focus:bg-white focus:ring-4 focus:ring-brass/10 transition-all duration-200 resize-none"
                value={form.message}
                onChange={e => setForm({ ...form, message: e.target.value })}
              />
            </div>

            <button className="mt-2 w-full bg-moss text-white py-4 px-6 rounded-full font-semibold hover:bg-moss-light shadow-[0_4px_15px_rgba(13,40,30,0.2)] hover:shadow-[0_8px_20px_rgba(13,40,30,0.3)] hover:-translate-y-0.5 transition-all duration-250" type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Send Message'}
            </button>
            {status === 'sent' && <p className="text-green-700 bg-green-50 p-4 rounded-xl text-sm border border-green-200 mt-2 font-medium">Thanks — your message has been sent. We will be in touch shortly.</p>}
            {status === 'error' && <p className="text-red-700 bg-red-50 p-4 rounded-xl text-sm border border-red-200 mt-2 font-medium">Submission failed, please try again.</p>}
          </form>
        </div>
      </div>
    </div>
  )
}
