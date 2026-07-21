import React, { useEffect, useState } from 'react'
import { api } from '../api/client.js'

export default function AdminLeads() {
  const [leads, setLeads] = useState([])
  const [loading, setLoading] = useState(true)

  const load = () => {
    setLoading(true)
    api.getLeads().then(setLeads).finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [])

  const markRead = async (id) => {
    await api.markLeadRead(id)
    load()
  }

  const remove = async (id) => {
    if (!confirm('Delete this enquiry?')) return
    await api.deleteLead(id)
    load()
  }

  return (
    <div>
      <h1>Enquiries</h1>
      <p className="admin-sub">Messages submitted through your website's contact form.</p>

      <div className="admin-card">
        {loading ? (
          <p>Loading…</p>
        ) : leads.length === 0 ? (
          <p>No enquiries yet.</p>
        ) : (
          <table className="admin-table">
            <thead>
              <tr><th>Name</th><th>Contact</th><th>Interest</th><th>Message</th><th>Received</th><th></th></tr>
            </thead>
            <tbody>
              {leads.map(l => (
                <tr key={l.id} style={{ fontWeight: l.read ? 400 : 700 }}>
                  <td>{l.name}</td>
                  <td>{l.email}<br />{l.phone}</td>
                  <td>{l.interest}</td>
                  <td style={{ maxWidth: 260 }}>{l.message}</td>
                  <td>{new Date(l.created_at).toLocaleDateString()}</td>
                  <td>
                    <div className="btn-row">
                      {!l.read && <button className="btn-sm" onClick={() => markRead(l.id)}>Mark read</button>}
                      <button className="btn-sm danger" onClick={() => remove(l.id)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
