import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FiCheckCircle, FiPackage, FiShoppingBag, FiHome } from 'react-icons/fi'
import { useStore } from '../store/useStore'
import confetti from 'canvas-confetti'
import { useEffect } from 'react'

export default function PaymentSuccessPage() {
  const { orders } = useStore()
  const latestOrder = orders[0]

  useEffect(() => {
    // Confetti effect
    const duration = 3 * 1000
    const end = Date.now() + duration
    const frame = () => {
      confetti({ particleCount: 3, angle: 60, spread: 55, origin: { x: 0 }, colors: ['#8B5CF6', '#22D3EE', '#F472B6'] })
      confetti({ particleCount: 3, angle: 120, spread: 55, origin: { x: 1 }, colors: ['#8B5CF6', '#22D3EE', '#F472B6'] })
      if (Date.now() < end) requestAnimationFrame(frame)
    }
    try { frame() } catch {}
  }, [])

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        className="text-center max-w-md"
      >
        {/* Animated check */}
        <motion.div
          animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6"
          style={{ background: 'linear-gradient(135deg, #22C55E, #16A34A)' }}
        >
          <FiCheckCircle className="text-white" size={48} />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-4xl font-black mb-3"
          style={{ color: 'var(--text-primary)' }}
        >
          Order Placed! 🎉
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mb-8 text-lg"
          style={{ color: 'var(--text-secondary)' }}
        >
          Thank you for your order! We're preparing it with love.
        </motion.p>

        {latestOrder && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="p-5 rounded-2xl mb-8 text-left"
            style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
          >
            <p className="text-sm font-bold mb-3 gradient-text">Order Summary</p>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span style={{ color: 'var(--text-secondary)' }}>Order ID</span>
                <span className="font-mono font-semibold" style={{ color: 'var(--text-primary)' }}>#{latestOrder.id}</span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: 'var(--text-secondary)' }}>Items</span>
                <span style={{ color: 'var(--text-primary)' }}>{latestOrder.items?.length || 0} items</span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: 'var(--text-secondary)' }}>Total Paid</span>
                <span className="font-bold gradient-text">₹{latestOrder.total?.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: 'var(--text-secondary)' }}>Estimated Delivery</span>
                <span style={{ color: '#22C55E', fontWeight: 600 }}>2-4 Business Days</span>
              </div>
            </div>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="flex flex-col sm:flex-row gap-3"
        >
          <Link to="/dashboard" className="flex-1">
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              className="w-full py-3 rounded-2xl font-bold text-white flex items-center justify-center gap-2"
              style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))' }}>
              <FiPackage /> Track Order
            </motion.button>
          </Link>
          <Link to="/" className="flex-1">
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              className="w-full py-3 rounded-2xl font-bold flex items-center justify-center gap-2"
              style={{ color: 'var(--text-primary)', border: '1px solid var(--border)' }}>
              <FiHome /> Back Home
            </motion.button>
          </Link>
        </motion.div>
      </motion.div>
    </div>
  )
}
