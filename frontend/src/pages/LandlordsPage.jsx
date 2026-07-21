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
    <div className="w-full min-h-screen bg-paper flex flex-col relative z-10">
      
      {/* Balanced Blurred Hero Header */}
      <div className="relative w-full h-[55vh] min-h-[450px] flex flex-col justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1920&q=80" 
            alt="Landlord properties" 
            className="w-full h-full object-cover filter blur-[2px] scale-105 opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-moss/95 via-moss/80 to-moss/40 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-black/20"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full text-center mt-8">
          <div className="text-brass font-bold uppercase tracking-[0.2em] text-sm mb-4 inline-block px-4 py-1.5 border border-brass/30 rounded-full backdrop-blur-md bg-white/10 shadow-[0_0_15px_rgba(191,152,80,0.2)]">For Landlords & Property Owners</div>
          <h1 className="text-4xl md:text-6xl font-display text-white font-bold drop-shadow-xl mb-6 max-w-4xl mx-auto leading-tight">Get Guaranteed Rent for Your Property</h1>
          <p className="text-paper/90 text-lg md:text-xl max-w-3xl mx-auto font-light drop-shadow-md leading-relaxed">
            Lease your property to RentForge Ventures for 3–5 years. Enjoy guaranteed monthly rent, zero void periods, zero tenant management hassle, and complete peace of mind.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 w-full -mt-24 relative z-20 pb-24">
        <div className="bg-white/95 backdrop-blur-xl border border-white/40 shadow-[0_20px_60px_rgba(13,40,30,0.1)] rounded-3xl p-8 md:p-12 lg:p-16">
          <form className="flex flex-col gap-6" onSubmit={submit}>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-moss">Full Name *</label>
                <input required value={form.owner_name} onChange={e => setForm({ ...form, owner_name: e.target.value })} placeholder="e.g. David Miller" className="w-full p-3.5 border border-line rounded-xl text-sm bg-paper focus:outline-none focus:border-brass focus:bg-white focus:ring-4 focus:ring-brass/10 transition-all duration-200" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-moss">Email Address *</label>
                <input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="david@example.com" className="w-full p-3.5 border border-line rounded-xl text-sm bg-paper focus:outline-none focus:border-brass focus:bg-white focus:ring-4 focus:ring-brass/10 transition-all duration-200" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-moss">Phone Number *</label>
                <input required value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="+44 7700 900123" className="w-full p-3.5 border border-line rounded-xl text-sm bg-paper focus:outline-none focus:border-brass focus:bg-white focus:ring-4 focus:ring-brass/10 transition-all duration-200" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-moss">Property Address *</label>
                <input required value={form.property_address} onChange={e => setForm({ ...form, property_address: e.target.value })} placeholder="e.g. 42 Elm Road, Croydon" className="w-full p-3.5 border border-line rounded-xl text-sm bg-paper focus:outline-none focus:border-brass focus:bg-white focus:ring-4 focus:ring-brass/10 transition-all duration-200" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-moss">Property Type</label>
                <select value={form.property_type} onChange={e => setForm({ ...form, property_type: e.target.value })} className="w-full p-3.5 border border-line rounded-xl text-sm bg-paper focus:outline-none focus:border-brass focus:bg-white focus:ring-4 focus:ring-brass/10 transition-all duration-200 appearance-none">
                  <option value="House">House</option>
                  <option value="Flat">Flat / Apartment</option>
                  <option value="HMO">HMO House</option>
                  <option value="Commercial">Commercial Property</option>
                </select>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-moss">Bedrooms</label>
                <input type="number" min="1" max="20" value={form.bedrooms} onChange={e => setForm({ ...form, bedrooms: parseInt(e.target.value) || 1 })} className="w-full p-3.5 border border-line rounded-xl text-sm bg-paper focus:outline-none focus:border-brass focus:bg-white focus:ring-4 focus:ring-brass/10 transition-all duration-200" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-moss">Preference</label>
                <select value={form.wants_to_rent_or_sell} onChange={e => setForm({ ...form, wants_to_rent_or_sell: e.target.value })} className="w-full p-3.5 border border-line rounded-xl text-sm bg-paper focus:outline-none focus:border-brass focus:bg-white focus:ring-4 focus:ring-brass/10 transition-all duration-200 appearance-none">
                  <option value="rent">Rent to us (Guaranteed)</option>
                  <option value="sell">Sell to us</option>
                  <option value="either">Open to either</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-moss">Current Rent (if let)</label>
                <input value={form.current_rent} onChange={e => setForm({ ...form, current_rent: e.target.value })} placeholder="e.g. £1,400/mo or Vacant" className="w-full p-3.5 border border-line rounded-xl text-sm bg-paper focus:outline-none focus:border-brass focus:bg-white focus:ring-4 focus:ring-brass/10 transition-all duration-200" />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-moss">Asking Price/Rent</label>
                <input value={form.asking_price_or_rent} onChange={e => setForm({ ...form, asking_price_or_rent: e.target.value })} placeholder="e.g. £1,600/mo guaranteed" className="w-full p-3.5 border border-line rounded-xl text-sm bg-paper focus:outline-none focus:border-brass focus:bg-white focus:ring-4 focus:ring-brass/10 transition-all duration-200" />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-moss">Additional Notes</label>
              <textarea rows={3} value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} placeholder="Any details on property condition, refurbishment needs, or lease timeline..." className="w-full p-3.5 border border-line rounded-xl text-sm bg-paper focus:outline-none focus:border-brass focus:bg-white focus:ring-4 focus:ring-brass/10 transition-all duration-200 resize-none" />
            </div>

            <button className="mt-4 w-full bg-moss text-white py-4 px-6 rounded-full font-semibold hover:bg-moss-light shadow-[0_4px_15px_rgba(13,40,30,0.2)] hover:shadow-[0_8px_20px_rgba(13,40,30,0.3)] hover:-translate-y-0.5 transition-all duration-250 text-[15px]" type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Submitting Property…' : 'Submit Property for Guaranteed Rent Review →'}
            </button>
            {status === 'sent' && <p className="text-green-700 bg-green-50 p-4 rounded-xl text-sm border border-green-200 mt-2 font-medium">Thank you! Your property details have been submitted directly to our acquisitions pipeline. We will review and contact you shortly.</p>}
            {status === 'error' && <p className="text-red-700 bg-red-50 p-4 rounded-xl text-sm border border-red-200 mt-2 font-medium">Submission failed. Please check your details and try again.</p>}
          </form>
        </div>
      </div>
    </div>
  )
}
