import React, { useState } from 'react'
import { api } from '../api/client.js'

export default function AdminPassword() {
  const [form, setForm] = useState({ current: '', next: '', confirm: '' })
  const [status, setStatus] = useState('idle') // idle | saving | success | error
  const [errorMsg, setErrorMsg] = useState('')

  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    setErrorMsg('')

    if (form.next !== form.confirm) {
      setErrorMsg('New password and confirmation do not match.')
      return
    }
    if (form.next.length < 8) {
      setErrorMsg('New password must be at least 8 characters.')
      return
    }

    setStatus('saving')
    try {
      await api.changePassword(form.current, form.next)
      setStatus('success')
      setForm({ current: '', next: '', confirm: '' })
    } catch (err) {
      setStatus('error')
      setErrorMsg(err.message || 'Something went wrong. Please try again.')
    }
  }

  return (
    <div>
      <h1>Change Password</h1>
      <p className="admin-sub">Update the admin account password. You'll need your current password to confirm.</p>

      <div className="admin-card" style={{ maxWidth: 440 }}>
        <form className="admin-form" onSubmit={submit}>
          <div>
            <label htmlFor="pwd-current">Current password</label>
            <input
              id="pwd-current"
              type="password"
              required
              autoComplete="current-password"
              value={form.current}
              onChange={set('current')}
            />
          </div>
          <div>
            <label htmlFor="pwd-new">New password</label>
            <input
              id="pwd-new"
              type="password"
              required
              autoComplete="new-password"
              value={form.next}
              onChange={set('next')}
            />
          </div>
          <div>
            <label htmlFor="pwd-confirm">Confirm new password</label>
            <input
              id="pwd-confirm"
              type="password"
              required
              autoComplete="new-password"
              value={form.confirm}
              onChange={set('confirm')}
            />
          </div>

          {errorMsg && (
            <p style={{ color: '#b33', fontSize: '13.5px', margin: '2px 0 0' }}>{errorMsg}</p>
          )}
          {status === 'success' && (
            <p style={{ color: 'var(--moss)', fontSize: '13.5px', margin: '2px 0 0' }}>
              ✓ Password updated successfully.
            </p>
          )}

          <div className="btn-row" style={{ marginTop: 4 }}>
            <button
              className="btn-sm"
              type="submit"
              disabled={status === 'saving'}
              style={{ background: 'var(--moss)', color: '#fff', borderColor: 'var(--moss)' }}
            >
              {status === 'saving' ? 'Saving…' : 'Update password'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
