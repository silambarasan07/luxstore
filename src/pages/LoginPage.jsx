import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi'
import { HiSparkles } from 'react-icons/hi'
import { useStore } from '../store/useStore'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { setUser, addToast } = useStore()
  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    if (!email || !password) return setError('Please fill in all fields')
    setLoading(true)
    await new Promise(r => setTimeout(r, 1000))
    const name = email.split('@')[0]
    setUser({ name, email })
    addToast(`👋 Welcome back, ${name}!`)
    navigate('/')
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-10 relative overflow-hidden aurora-bg">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <div key={i} className="absolute rounded-full opacity-20"
            style={{
              width: Math.random() * 8 + 2 + 'px', height: Math.random() * 8 + 2 + 'px',
              left: Math.random() * 100 + '%', top: Math.random() * 100 + '%',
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
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 text-white text-2xl"
            style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))' }}>
            <HiSparkles />
          </div>
          <h1 className="text-2xl font-black gradient-text">Welcome Back</h1>
          <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>Sign in to your LuxStore account</p>
        </div>

        {/* Social */}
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

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold mb-1.5" style={{ color: 'var(--text-secondary)' }}>Email Address</label>
            <div className="relative">
              <FiMail className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-secondary)' }} />
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com"
                className="w-full pl-10 pr-4 py-3 rounded-xl text-sm glass input-neon"
                style={{ color: 'var(--text-primary)', border: '1px solid var(--border)' }} />
            </div>
          </div>

          <div>
            <div className="flex justify-between mb-1.5">
              <label className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>Password</label>
              <button type="button" className="text-xs hover:underline" style={{ color: 'var(--primary)' }}>Forgot password?</button>
            </div>
            <div className="relative">
              <FiLock className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-secondary)' }} />
              <input type={showPw ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••"
                className="w-full pl-10 pr-10 py-3 rounded-xl text-sm glass input-neon"
                style={{ color: 'var(--text-primary)', border: '1px solid var(--border)' }} />
              <button type="button" onClick={() => setShowPw(!showPw)}
                className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-secondary)' }}>
                {showPw ? <FiEyeOff /> : <FiEye />}
              </button>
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
            <span>{loading ? '⟳ Signing in...' : 'Sign In'}</span>
          </motion.button>
        </form>

        <p className="text-center text-sm mt-5" style={{ color: 'var(--text-secondary)' }}>
          Don't have an account?{' '}
          <Link to="/signup" className="font-bold hover:underline" style={{ color: 'var(--primary)' }}>Create Account</Link>
        </p>
      </motion.div>
    </div>
  )
}
