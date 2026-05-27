import { useState } from 'react'
import '../styles/login.css'

type Props = {
  onLogin: (username: string) => void
}

function Login({ onLogin }: Props) {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (mode === 'signin') {
      if (username === 'admin' && password === '1234') {
        onLogin('admin')
      } else {
        setError('Invalid username or password. Try admin / 1234.')
      }
    } else {
      if (!username.trim() || username.length < 3) {
        setError('Username must be at least 3 characters.')
        return
      }
      if (password.length < 4) {
        setError('Password must be at least 4 characters.')
        return
      }
      if (password !== confirm) {
        setError('Passwords do not match.')
        return
      }
      onLogin(username.trim())
    }
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-side">
          <div className="brand-block">
            <span className="brand-mark big">S</span>
            <h1>ShopSphere</h1>
            <p>Discover great products at unbeatable prices.</p>
          </div>
          <ul className="perks">
            <li>✓ Free delivery over ₹999</li>
            <li>✓ 7 day easy returns</li>
            <li>✓ 100% secure payments</li>
            <li>✓ 24×7 customer support</li>
          </ul>
        </div>

        <form className="login-box" onSubmit={handleSubmit}>
          <div className="tabs">
            <button
              type="button"
              className={mode === 'signin' ? 'tab active' : 'tab'}
              onClick={() => {
                setMode('signin')
                setError('')
              }}
            >
              Sign In
            </button>
            <button
              type="button"
              className={mode === 'signup' ? 'tab active' : 'tab'}
              onClick={() => {
                setMode('signup')
                setError('')
              }}
            >
              Create Account
            </button>
          </div>

          <h2>{mode === 'signin' ? 'Welcome back' : 'Create your account'}</h2>

          <label>
            <span>Username</span>
            <input
              type="text"
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
            />
          </label>

          <label>
            <span>Password</span>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
            />
          </label>

          {mode === 'signup' && (
            <label>
              <span>Confirm Password</span>
              <input
                type="password"
                placeholder="Re-enter password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                autoComplete="new-password"
              />
            </label>
          )}

          {error && <p className="error">{error}</p>}

          <button type="submit">
            {mode === 'signin' ? 'Sign In' : 'Create Account'}
          </button>

          {mode === 'signin' && (
            <p className="hint">Demo credentials — admin / 1234</p>
          )}
        </form>
      </div>
    </div>
  )
}

export default Login
