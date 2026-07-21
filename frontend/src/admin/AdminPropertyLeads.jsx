import React, { useEffect, useState } from 'react'
import { api } from '../api/client.js'

const STATUSES = [
  { value: 'new', label: 'New Submission', color: '#166534', bg: '#f0fdf4' },
  { value: 'reviewing', label: 'Under Review', color: '#854d0e', bg: '#fefce8' },
  { value: 'contacted', label: 'Contacted', color: '#1e40af', bg: '#eff6ff' },
  { value: 'declined', label: 'Declined / Archived', color: '#991b1b', bg: '#fef2f2' },
]

export default function AdminPropertyLeads() {
  const [leads, setLeads] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('')

  const load = () => {
    setLoading(true)
    api.getPropertyLeads(filter).then(setLeads).finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [filter])

  const handleStatusChange = async (id, newStatus) => {
    await api.updatePropertyLeadStatus(id, newStatus)
    load()
  }

  const remove = async (id) => {
    if (!confirm('Delete this landlord property submission?')) return
    await api.deletePropertyLead(id)
    load()
  }

  return (
    <div>
      <h1>Landlord Property Submissions (R2R Pipeline)</h1>
      <p className="admin-sub">Review and manage properties submitted by landlords for Rent-to-Rent leasing or sale.</p>

      <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
        <button className={`filter-btn ${filter === '' ? 'active' : ''}`} onClick={() => setFilter('')}>All Pipeline</button>
        {STATUSES.map(s => (
          <button
            key={s.value}
            className={`filter-btn ${filter === s.value ? 'active' : ''}`}
            onClick={() => setFilter(s.value)}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="admin-card">
        {loading ? (
          <p>Loading submissions…</p>
        ) : leads.length === 0 ? (
          <p>No property submissions in this stage.</p>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Submitted</th>
                <th>Owner Info</th>
                <th>Property Details</th>
                <th>Intent & Expectations</th>
                <th>Pipeline Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {leads.map(lead => (
                <tr key={lead.id}>
                  <td style={{ fontSize: 12, color: '#777', whiteSpace: 'nowrap' }}>
                    {new Date(lead.created_at).toLocaleDateString()}<br />
                    {new Date(lead.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </td>
                  <td>
                    <strong>{lead.owner_name}</strong><br />
                    <a href={`mailto:${lead.email}`} style={{ fontSize: 13, color: 'var(--moss)' }}>{lead.email}</a><br />
                    <span style={{ fontSize: 13, color: '#555' }}>{lead.phone}</span>
                  </td>
                  <td>
                    <strong>{lead.property_address}</strong><br />
                    <span style={{ fontSize: 13, color: '#555' }}>{lead.property_type} · {lead.bedrooms} Bedrooms</span><br />
                    {lead.current_rent && <span style={{ fontSize: 12, color: '#777' }}>Current rent: {lead.current_rent}</span>}
                  </td>
                  <td>
                    <span style={{
                      display: 'inline-block',
                      padding: '2px 8px',
                      borderRadius: 4,
                      fontSize: 12,
                      fontWeight: 600,
                      background: lead.wants_to_rent_or_sell === 'rent' ? '#e0f2fe' : '#fef3c7',
                      color: lead.wants_to_rent_or_sell === 'rent' ? '#0369a1' : '#b45309',
                      textTransform: 'uppercase',
                      marginBottom: 4,
                    }}>
                      Wants to {lead.wants_to_rent_or_sell}
                    </span><br />
                    {lead.asking_price_or_rent && (
                      <span style={{ fontSize: 13, fontWeight: 500 }}>Expectation: {lead.asking_price_or_rent}</span>
                    )}
                    {lead.notes && (
                      <p style={{ fontSize: 12, color: '#666', margin: '4px 0 0', maxWidth: 220, fontStyle: 'italic' }}>
                        "{lead.notes}"
                      </p>
                    )}
                  </td>
                  <td>
                    <select
                      value={lead.status}
                      onChange={e => handleStatusChange(lead.id, e.target.value)}
                      style={{
                        padding: '6px 10px',
                        borderRadius: 4,
                        fontSize: 13,
                        fontWeight: 600,
                        border: '1px solid var(--line)',
                        background: (STATUSES.find(s => s.value === lead.status) || {}).bg || '#fff',
                        color: (STATUSES.find(s => s.value === lead.status) || {}).color || '#000',
                        cursor: 'pointer'
                      }}
                    >
                      {STATUSES.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
                    </select>
                  </td>
                  <td>
                    <button className="btn-sm danger" onClick={() => remove(lead.id)}>Delete</button>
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
