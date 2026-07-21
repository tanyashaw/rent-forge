import React, { useEffect, useState } from 'react'
import { api } from '../api/client.js'

// Editable text blocks — extend this list as needed and wire matching keys into PublicSite.jsx
const FIELDS = [
  { key: 'hero_heading', label: 'Homepage headline' },
  { key: 'hero_subtext', label: 'Homepage subtext' },
  { key: 'about_text', label: 'About section text' },
  { key: 'contact_email', label: 'Contact email (shown in footer)' },
  { key: 'contact_phone', label: 'Contact phone' },
]

export default function AdminContent() {
  const [values, setValues] = useState({})
  const [loading, setLoading] = useState(true)
  const [savingKey, setSavingKey] = useState(null)

  useEffect(() => {
    api.getContent().then(items => {
      const map = {}
      items.forEach(i => { map[i.key] = i.value })
      setValues(map)
    }).finally(() => setLoading(false))
  }, [])

  const save = async (key) => {
    setSavingKey(key)
    try {
      await api.setContent(key, values[key] || '')
    } finally {
      setSavingKey(null)
    }
  }

  return (
    <div>
      <h1>Change Site Text</h1>
      <p className="admin-sub">Edit the text shown on your public website without needing a developer.</p>

      {loading ? <p>Loading…</p> : (
        <div className="admin-card">
          <div className="admin-form">
            {FIELDS.map(f => (
              <div key={f.key}>
                <label>{f.label}</label>
                <textarea
                  value={values[f.key] || ''}
                  onChange={e => setValues({ ...values, [f.key]: e.target.value })}
                  rows={f.key.includes('text') ? 3 : 1}
                />
                <div className="btn-row">
                  <button className="btn-sm" type="button" onClick={() => save(f.key)} disabled={savingKey === f.key}>
                    {savingKey === f.key ? 'Saving…' : 'Save'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
