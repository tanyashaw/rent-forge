import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

// ── Demo credentials ──────────────────────────────────────────────────────────
const DEMO_EMAIL    = 'admin@demo.com'
const DEMO_PASSWORD = 'admin123'
const DEMO_TOKEN    = 'demo-token'
// ─────────────────────────────────────────────────────────────────────────────

export default function AdminLogin() {
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [error, setError]       = useState('')
  const [loading, setLoading]   = useState(false)
  const navigate = useNavigate()

  const submit = (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    // Simulate a brief network delay for realism
    setTimeout(() => {
      if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
        localStorage.setItem('admin_token', DEMO_TOKEN)
        navigate('/admin')
      } else {
        setError('Invalid email or password')
      }
      setLoading(false)
    }, 500)
  }

  return (
    <div className="login-shell">
      <div className="login-card">
        <h1>RentForge Ventures</h1>
        <p>Sign in to manage your website</p>

        {/* Demo hint */}
        <div style={{
          background: '#f0f7f3',
          border: '1px solid #c4ddd0',
          borderRadius: 4,
          padding: '10px 14px',
          marginBottom: 20,
          fontSize: 13,
          color: '#2f4a3c',
          lineHeight: 1.6,
        }}>
          <strong>Demo credentials</strong><br />
          Email: <code style={{ background: '#e0ede7', padding: '1px 5px', borderRadius: 3 }}>{DEMO_EMAIL}</code><br />
          Password: <code style={{ background: '#e0ede7', padding: '1px 5px', borderRadius: 3 }}>{DEMO_PASSWORD}</code>
        </div>

        <form className="admin-form" onSubmit={submit}>
          <div>
            <label>Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label>Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
          </div>
          <button className="btn-primary" type="submit" disabled={loading} style={{ marginTop: 8 }}>
            {loading ? 'Signing in…' : 'Sign in'}
          </button>
          {error && <p className="error-text">{error}</p>}
        </form>
      </div>
    </div>
  )
}
