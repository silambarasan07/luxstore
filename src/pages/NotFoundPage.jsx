import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FiHome, FiSearch, FiShoppingBag } from 'react-icons/fi'

export default function NotFoundPage() {
  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 aurora-bg opacity-20" />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center relative z-10"
      >
        {/* 404 text */}
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="text-[10rem] font-black leading-none mb-6 gradient-text"
          style={{ lineHeight: 1 }}
        >
          404
        </motion.div>

        <h1 className="text-4xl font-black mb-4" style={{ color: 'var(--text-primary)' }}>Page Not Found</h1>
        <p className="text-lg mb-10 max-w-md mx-auto" style={{ color: 'var(--text-secondary)' }}>
          Oops! The page you're looking for seems to have floated away. Let's get you back on track.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/">
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-2xl text-white font-bold flex items-center gap-2"
              style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))' }}>
              <FiHome /> Back to Home
            </motion.button>
          </Link>
          <Link to="/products">
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-2xl font-bold flex items-center gap-2"
              style={{ color: 'var(--primary)', border: '2px solid var(--primary)' }}>
              <FiShoppingBag /> Browse Products
            </motion.button>
          </Link>
        </div>

        {/* Floating particles */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="absolute rounded-full"
              style={{
                width: Math.random() * 8 + 2 + 'px',
                height: Math.random() * 8 + 2 + 'px',
                left: Math.random() * 100 + '%',
                top: Math.random() * 100 + '%',
                background: `hsl(${Math.random() * 60 + 250}, 80%, 70%)`,
                opacity: 0.6,
                animation: `float ${Math.random() * 4 + 4}s ease-in-out infinite`,
                animationDelay: Math.random() * 3 + 's',
              }} />
          ))}
        </div>
      </motion.div>
    </div>
  )
}
