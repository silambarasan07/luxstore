import { motion } from 'framer-motion'
import { useStore } from '../store/useStore'
import { FiPackage, FiMapPin, FiCheck, FiClock, FiTruck } from 'react-icons/fi'
import { Link } from 'react-router-dom'

const STATUS_STEPS = [
  { label: "Order Confirmed", icon: <FiCheck />, color: '#22C55E' },
  { label: "Processing", icon: <FiClock />, color: 'var(--primary)' },
  { label: "Shipped", icon: <FiTruck />, color: 'var(--secondary)' },
  { label: "Out for Delivery", icon: <FiMapPin />, color: 'var(--accent)' },
  { label: "Delivered", icon: <FiPackage />, color: '#22C55E' },
]

export default function OrderTrackingPage() {
  const { orders } = useStore()
  const latestOrder = orders[0]

  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-black mb-2" style={{ color: 'var(--text-primary)' }}>Track Your Order</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Real-time order tracking</p>
      </div>

      {!latestOrder ? (
        <div className="text-center py-20 rounded-3xl" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
          <div className="text-6xl mb-4">📦</div>
          <h2 className="text-xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>No orders to track</h2>
          <p className="mb-6" style={{ color: 'var(--text-secondary)' }}>Place an order first to track it here</p>
          <Link to="/products">
            <button className="px-6 py-3 rounded-xl text-white font-semibold"
              style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))' }}>
              Start Shopping
            </button>
          </Link>
        </div>
      ) : (
        <div className="rounded-3xl p-8" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
          <div className="flex items-center justify-between mb-8">
            <div>
              <p className="text-sm font-semibold" style={{ color: 'var(--text-secondary)' }}>Order ID</p>
              <p className="font-mono font-bold text-lg gradient-text">#{latestOrder.id}</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold" style={{ color: 'var(--text-secondary)' }}>Order Date</p>
              <p className="font-semibold" style={{ color: 'var(--text-primary)' }}>{new Date(latestOrder.date).toLocaleDateString()}</p>
            </div>
          </div>

          {/* Tracking steps */}
          <div className="relative">
            <div className="absolute left-5 top-0 bottom-0 w-0.5"
              style={{ background: 'linear-gradient(to bottom, #22C55E, var(--primary))' }} />
            <div className="space-y-8">
              {STATUS_STEPS.map((s, i) => (
                <motion.div key={s.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.15 }}
                  className="flex items-start gap-6 relative">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-white flex-shrink-0 relative z-10"
                    style={{
                      background: i <= 1 ? s.color : 'var(--card)',
                      border: `2px solid ${i <= 1 ? s.color : 'var(--border)'}`,
                      color: i <= 1 ? 'white' : 'var(--text-secondary)',
                    }}>
                    {s.icon}
                  </div>
                  <div>
                    <p className="font-semibold" style={{ color: i <= 1 ? 'var(--text-primary)' : 'var(--text-secondary)' }}>{s.label}</p>
                    {i === 0 && <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                      {new Date(latestOrder.date).toLocaleString()}
                    </p>}
                    {i === 1 && <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>Your order is being processed</p>}
                    {i > 1 && <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>Estimated in 1-3 days</p>}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="mt-8 p-4 rounded-2xl" style={{ background: 'var(--primary)11', border: '1px solid var(--primary)' }}>
            <p className="text-sm font-semibold" style={{ color: 'var(--primary)' }}>📍 Delivery Address</p>
            <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
              {latestOrder.address?.flat && `${latestOrder.address.flat}, `}
              {latestOrder.address?.area && `${latestOrder.address.area}, `}
              {latestOrder.address?.city}
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
