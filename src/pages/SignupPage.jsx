import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { FiMail, FiLock, FiEye, FiEyeOff, FiUser, FiPhone } from 'react-icons/fi'
import { HiSparkles } from 'react-icons/hi'
import { useStore } from '../store/useStore'

// Stable particle data (generated once at module level)
const signupParticles = Array.from({ length: 20 }, (_, i) => ({
  key: i,
  left: ((i * 97 + 13) % 100).toFixed(1) + '%',
  top: ((i * 61 + 7) % 100).toFixed(1) + '%',
  size: (((i * 1.618) % 6) + 2).toFixed(1) + 'px',
  hue: Math.round((i * 137.5) % 60 + 250),
  dur: (((i * 1.618) % 8) + 6).toFixed(1),
  delay: ((i * 0.7) % 5).toFixed(1),
}))

function PasswordStrength({ password }) {
  const strength = password.length === 0 ? 0 : password.length < 6 ? 1 : password.length < 10 ? 2 : /[A-Z]/.test(password) && /[0-9]/.test(password) ? 4 : 3
  const labels = ['', 'Weak', 'Fair', 'Good', 'Strong']
  const colors = ['', '#EF4444', '#F59E0B', '#22C55E', '#8B5CF6']
  return password ? (
    <div className="mt-1.5">
      <div className="flex gap-1 mb-1">
        {[1, 2, 3, 4].map(i => (
          <div key={i} className="flex-1 h-1.5 rounded-full transition-all"
            style={{ background: i <= strength ? colors[strength] : 'var(--border)' }} />
        ))}
      </div>
      <p className="text-xs" style={{ color: colors[strength] }}>{labels[strength]}</p>
    </div>
  ) : null
}

export default function SignupPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '' })
  const [showPw, setShowPw] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { setUser, addToast } = useStore()
  const navigate = useNavigate()

  const handleSignup = async (e) => {
    e.preventDefault()
    setError('')
    if (form.password !== form.confirm) return setError('Passwords do not match')
    if (form.password.length < 6) return setError('Password must be at least 6 characters')
    setLoading(true)
    await new Promise(r => setTimeout(r, 1200))
    setUser({ name: form.name, email: form.email, phone: form.phone })
    addToast(`🎉 Welcome to LuxStore, ${form.name}!`)
    navigate('/')
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10 relative overflow-hidden aurora-bg">
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div key={i} className="absolute rounded-full opacity-20"
            style={{
              width: Math.random() * 8 + 2 + 'px',
              height: Math.random() * 8 + 2 + 'px',
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
              background: `hsl(${Math.random() * 60 + 250}, 80%, 70%)`,
              animation: `particleFloat ${Math.random() * 8 + 6}s ease-in-out infinite`,
              '--x': `${Math.random() * 200 - 100}px`,
              animationDelay: Math.random() * 5 + 's',
            }} />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        className="w-full max-w-md rounded-3xl p-8 relative"
        style={{ background: 'var(--card)', border: '1px solid var(--border)', boxShadow: '0 30px 80px rgba(0,0,0,0.3)' }}
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 text-white text-2xl"
            style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))' }}>
            <HiSparkles />
          </div>
          <h1 className="text-2xl font-black gradient-text">Create Account</h1>
          <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>Join LuxStore and start shopping</p>
        </div>

        {/* Social login */}
        <div className="flex gap-3 mb-6">
          {[{ icon: "🔵", label: "Google" }, { icon: "⚫", label: "Apple" }].map((s) => (
            <motion.button key={s.label} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              className="flex-1 py-2.5 rounded-xl flex items-center justify-center gap-2 text-sm font-medium glass"
              style={{ border: '1px solid var(--border)', color: 'var(--text-primary)' }}>
              {s.icon} {s.label}
            </motion.button>
          ))}
        </div>

        <div className="flex items-center gap-3 mb-6">
          <div className="flex-1 h-px" style={{ background: 'var(--border)' }} />
          <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>or continue with email</span>
          <div className="flex-1 h-px" style={{ background: 'var(--border)' }} />
        </div>

        <form onSubmit={handleSignup} className="space-y-4">
          {[
            { key: 'name', label: 'Full Name', type: 'text', icon: <FiUser /> },
            { key: 'email', label: 'Email Address', type: 'email', icon: <FiMail /> },
            { key: 'phone', label: 'Phone Number', type: 'tel', icon: <FiPhone /> },
          ].map((f) => (
            <div key={f.key}>
              <label className="block text-xs font-semibold mb-1.5" style={{ color: 'var(--text-secondary)' }}>{f.label}</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-secondary)' }}>{f.icon}</span>
                <input type={f.type} required
                  value={form[f.key]} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                  placeholder={f.label}
                  className="w-full pl-10 pr-4 py-3 rounded-xl text-sm glass input-neon"
                  style={{ color: 'var(--text-primary)', border: '1px solid var(--border)' }} />
              </div>
            </div>
          ))}

          <div>
            <label className="block text-xs font-semibold mb-1.5" style={{ color: 'var(--text-secondary)' }}>Password</label>
            <div className="relative">
              <FiLock className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-secondary)' }} />
              <input type={showPw ? 'text' : 'password'} required
                value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="Create password"
                className="w-full pl-10 pr-10 py-3 rounded-xl text-sm glass input-neon"
                style={{ color: 'var(--text-primary)', border: '1px solid var(--border)' }} />
              <button type="button" onClick={() => setShowPw(!showPw)}
                className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-secondary)' }}>
                {showPw ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>
            <PasswordStrength password={form.password} />
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1.5" style={{ color: 'var(--text-secondary)' }}>Confirm Password</label>
            <div className="relative">
              <FiLock className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-secondary)' }} />
              <input type="password" required
                value={form.confirm} onChange={(e) => setForm({ ...form, confirm: e.target.value })}
                placeholder="Confirm password"
                className="w-full pl-10 pr-4 py-3 rounded-xl text-sm glass input-neon"
                style={{ color: 'var(--text-primary)', border: '1px solid var(--border)' }} />
            </div>
          </div>

          {error && (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm" style={{ color: '#EF4444' }}>
              ⚠️ {error}
            </motion.p>
          )}

          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
            type="submit" disabled={loading}
            className="w-full py-3.5 rounded-2xl font-bold text-white ripple"
            style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))' }}>
            <span>{loading ? '⟳ Creating account...' : 'Create Account'}</span>
          </motion.button>
        </form>

        <p className="text-center text-sm mt-5" style={{ color: 'var(--text-secondary)' }}>
          Already have an account?{' '}
          <Link to="/login" className="font-bold hover:underline" style={{ color: 'var(--primary)' }}>Sign In</Link>
        </p>
      </motion.div>
    </div>
  )
}
