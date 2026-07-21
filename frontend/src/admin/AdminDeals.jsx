import React, { useEffect, useState } from 'react'
import { api } from '../api/client.js'

const CATEGORIES = ['Rent-to-Rent', 'Commercial JV', 'Deal Package']
const EMPTY = { title: '', category: CATEGORIES[0], location: '', description: '', terms: '', image_url: '', status: 'active' }

export default function AdminDeals() {
  const [deals, setDeals] = useState([])
  const [editing, setEditing] = useState(null) // null = closed, {} = new, {...} = editing
  const [loading, setLoading] = useState(true)

  const load = () => {
    setLoading(true)
    api.getDeals({ status: '' }).then(setDeals).finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const save = async (form) => {
    if (form.id) {
      await api.updateDeal(form.id, form)
    } else {
      await api.createDeal(form)
    }
    setEditing(null)
    load()
  }

  const remove = async (id) => {
    if (!confirm('Delete this deal opportunity? This cannot be undone.')) return
    await api.deleteDeal(id)
    load()
  }

  return (
    <div>
      <h1>Investment Opportunities</h1>
      <p className="admin-sub">Manage listed B2B deals shown on the public site for landlords and investors.</p>

      {editing !== null ? (
        <DealForm initial={editing} onCancel={() => setEditing(null)} onSave={save} />
      ) : (
        <>
          <div className="btn-row" style={{ marginBottom: 20 }}>
            <button className="btn-primary" onClick={() => setEditing({ ...EMPTY })}>+ Add new deal opportunity</button>
          </div>

          <div className="admin-card">
            {loading ? (
              <p>Loading…</p>
            ) : deals.length === 0 ? (
              <p>No opportunities listed yet. Add your first deal above.</p>
            ) : (
              <table className="admin-table">
                <thead>
                  <tr><th>Title</th><th>Category</th><th>Status</th><th>Location</th><th></th></tr>
                </thead>
                <tbody>
                  {deals.map(d => (
                    <tr key={d.id}>
                      <td>{d.title}</td>
                      <td>{d.category}</td>
                      <td><span className={`status-pill ${d.status}`}>{d.status}</span></td>
                      <td>{d.location || '—'}</td>
                      <td>
                        <div className="btn-row">
                          <button className="btn-sm" onClick={() => setEditing(d)}>Edit</button>
                          <button className="btn-sm danger" onClick={() => remove(d.id)}>Delete</button>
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

function DealForm({ initial, onCancel, onSave }) {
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
      e.target.value = '' // allow re-selecting the same file later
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
          <label>Opportunity Title</label>
          <input required value={form.title} onChange={e => set('title', e.target.value)} placeholder="e.g. Luxury 4-Bed HMO — High Yield Opportunity" />
        </div>
        <div>
          <label>Service Category</label>
          <select value={form.category} onChange={e => set('category', e.target.value)}>
            {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label>Location</label>
          <input value={form.location || ''} onChange={e => set('location', e.target.value)} placeholder="e.g. Croydon, London (CR0)" />
        </div>
        <div>
          <label>Full Property / Deal Description</label>
          <textarea value={form.description || ''} onChange={e => set('description', e.target.value)} placeholder="Comprehensive property & deal breakdown visible to interested landlords and investors." />
        </div>
        <div>
          <label>Investment & Lease Terms (e.g. rent guarantee, yield, JV split)</label>
          <input value={form.terms || ''} onChange={e => set('terms', e.target.value)} placeholder="e.g. £1,800/mo guaranteed rent · 3-year term · Expected net £850/mo profit" />
        </div>
        <div>
          <label>Property Photo</label>
          {form.image_url && (
            <img
              src={form.image_url}
              alt="Deal preview"
              style={{ width: '100%', maxWidth: 220, height: 120, objectFit: 'cover', borderRadius: 4, marginBottom: 10, border: '1px solid var(--line)' }}
            />
          )}
          <input type="file" accept="image/png, image/jpeg, image/webp, image/gif" onChange={handleFileChange} disabled={uploading} />
          {uploading && <p className="form-note">Uploading…</p>}
          {uploadError && <p className="error-text">{uploadError}</p>}
          <details style={{ marginTop: 8 }}>
            <summary style={{ fontSize: 13, color: '#6b7770', cursor: 'pointer' }}>Or paste a direct image URL instead</summary>
            <input
              style={{ marginTop: 8 }}
              value={form.image_url || ''}
              onChange={e => set('image_url', e.target.value)}
              placeholder="https://…"
            />
          </details>
        </div>
        <div>
          <label>Listing Status</label>
          <select value={form.status} onChange={e => set('status', e.target.value)}>
            <option value="active">Active (Visible to public visitors)</option>
            <option value="closed">Closed (Archived from public site)</option>
          </select>
        </div>
        <div className="btn-row">
          <button className="btn-primary" type="submit" disabled={saving}>{saving ? 'Saving…' : 'Save opportunity'}</button>
          <button className="btn-sm" type="button" onClick={onCancel}>Cancel</button>
        </div>
      </form>
    </div>
  )
}
