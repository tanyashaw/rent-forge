import React, { useEffect, useState } from 'react'
import { api } from '../api/client.js'

const TYPES = ['Flat', 'House', 'HMO Room', 'Studio', 'Commercial']
const EMPTY = {
  title: '',
  address: '',
  monthly_rent: 1500,
  deposit: 1500,
  bedrooms: 2,
  property_type: 'Flat',
  move_in_date: 'Available Immediately',
  description: '',
  image_url: '',
  status: 'available',
}

export default function AdminRentals() {
  const [rentals, setRentals] = useState([])
  const [editing, setEditing] = useState(null)
  const [loading, setLoading] = useState(true)

  const load = () => {
    setLoading(true)
    api.getRentals({ status: '' }).then(setRentals).finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const save = async (form) => {
    if (form.id) {
      await api.updateRental(form.id, form)
    } else {
      await api.createRental(form)
    }
    setEditing(null)
    load()
  }

  const remove = async (id) => {
    if (!confirm('Delete this rental property listing?')) return
    await api.deleteRental(id)
    load()
  }

  return (
    <div>
      <h1>Rent-to-Rent Property Listings (Tenants)</h1>
      <p className="admin-sub">Manage properties secured from landlords that are currently offered to tenants for rent.</p>

      {editing !== null ? (
        <RentalForm initial={editing} onCancel={() => setEditing(null)} onSave={save} />
      ) : (
        <>
          <div className="btn-row" style={{ marginBottom: 20 }}>
            <button className="btn-primary" onClick={() => setEditing({ ...EMPTY })}>+ Add new rental listing</button>
          </div>

          <div className="admin-card">
            {loading ? (
              <p>Loading…</p>
            ) : rentals.length === 0 ? (
              <p>No rental property listings yet. Add your first one above.</p>
            ) : (
              <table className="admin-table">
                <thead>
                  <tr><th>Title</th><th>Address</th><th>Rent</th><th>Beds</th><th>Status</th><th></th></tr>
                </thead>
                <tbody>
                  {rentals.map(r => (
                    <tr key={r.id}>
                      <td><strong>{r.title}</strong><br /><span style={{ fontSize: 12, color: '#777' }}>{r.property_type}</span></td>
                      <td>{r.address}</td>
                      <td>£{r.monthly_rent}/mo</td>
                      <td>{r.bedrooms} bed</td>
                      <td><span className={`status-pill ${r.status}`}>{r.status}</span></td>
                      <td>
                        <div className="btn-row">
                          <button className="btn-sm" onClick={() => setEditing(r)}>Edit</button>
                          <button className="btn-sm danger" onClick={() => remove(r.id)}>Delete</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </>
      )}
    </div>
  )
}

function RentalForm({ initial, onCancel, onSave }) {
  const [form, setForm] = useState(initial)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [uploadError, setUploadError] = useState('')

  const set = (k, v) => setForm({ ...form, [k]: v })

  const handleFileChange = async (e) => {
    const file = e.target.files[0]
    if (!file) return
    setUploadError('')
    setUploading(true)
    try {
      const { url } = await api.uploadImage(file)
      set('image_url', url)
    } catch (err) {
      setUploadError(err.message || 'Upload failed')
    } finally {
      setUploading(false)
      e.target.value = ''
    }
  }

  const submit = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      await onSave(form)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="admin-card">
      <form className="admin-form" onSubmit={submit}>
        <div>
          <label>Property Listing Title</label>
          <input required value={form.title} onChange={e => set('title', e.target.value)} placeholder="e.g. Luxury 2-Bed Modern Apartment" />
        </div>
        <div>
          <label>Full Property Address</label>
          <input required value={form.address} onChange={e => set('address', e.target.value)} placeholder="e.g. 14 Station Road, Mitcham, CR4 2HA" />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
          <div>
            <label>Monthly Rent (£)</label>
            <input required type="number" value={form.monthly_rent} onChange={e => set('monthly_rent', parseInt(e.target.value) || 0)} />
          </div>
          <div>
            <label>Deposit (£)</label>
            <input type="number" value={form.deposit || ''} onChange={e => set('deposit', parseInt(e.target.value) || 0)} />
          </div>
          <div>
            <label>Bedrooms</label>
            <input required type="number" value={form.bedrooms} onChange={e => set('bedrooms', parseInt(e.target.value) || 1)} />
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <div>
            <label>Property Type</label>
            <select value={form.property_type} onChange={e => set('property_type', e.target.value)}>
              {TYPES.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label>Move-in Availability</label>
            <input value={form.move_in_date || ''} onChange={e => set('move_in_date', e.target.value)} placeholder="e.g. Available Immediately" />
          </div>
        </div>
        <div>
          <label>Property Description (for tenants)</label>
          <textarea value={form.description || ''} onChange={e => set('description', e.target.value)} placeholder="Describe furnishings, kitchen, transport links, and key tenant features..." />
        </div>
        <div>
          <label>Property Photo</label>
          {form.image_url && (
            <img
              src={form.image_url}
              alt="Listing preview"
              style={{ width: '100%', maxWidth: 220, height: 120, objectFit: 'cover', borderRadius: 4, marginBottom: 10, border: '1px solid var(--line)' }}
            />
          )}
          <input type="file" accept="image/png, image/jpeg, image/webp, image/gif" onChange={handleFileChange} disabled={uploading} />
          {uploading && <p className="form-note">Uploading…</p>}
          {uploadError && <p className="error-text">{uploadError}</p>}
          <details style={{ marginTop: 8 }}>
            <summary style={{ fontSize: 13, color: '#6b7770', cursor: 'pointer' }}>Or paste a direct image URL</summary>
            <input
              style={{ marginTop: 8 }}
              value={form.image_url || ''}
              onChange={e => set('image_url', e.target.value)}
              placeholder="https://…"
            />
          </details>
        </div>
        <div>
          <label>Rental Status</label>
          <select value={form.status} onChange={e => set('status', e.target.value)}>
            <option value="available">Available (Visible to tenants)</option>
            <option value="let">Let Agreed / Occupied</option>
          </select>
        </div>
        <div className="btn-row">
          <button className="btn-primary" type="submit" disabled={saving}>{saving ? 'Saving…' : 'Save rental listing'}</button>
          <button className="btn-sm" type="button" onClick={onCancel}>Cancel</button>
        </div>
      </form>
    </div>
  )
}
