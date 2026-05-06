import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { products, categories } from '../data/products'
import ProductCard from '../components/ProductCard'
import { HiLightningBolt } from 'react-icons/hi'
import { FiArrowRight } from 'react-icons/fi'
import { useState, useEffect } from 'react'

function Countdown({ end }) {
  const [time, setTime] = useState({ h: 0, m: 0, s: 0 })
  useEffect(() => {
    const update = () => {
      const diff = Math.max(0, end - Date.now())
      setTime({ h: Math.floor(diff / 3600000), m: Math.floor((diff % 3600000) / 60000), s: Math.floor((diff % 60000) / 1000) })
    }
    update()
    const t = setInterval(update, 1000)
    return () => clearInterval(t)
  }, [end])
  return (
    <div className="flex gap-2">
      {[{ val: String(time.h).padStart(2, '0'), l: 'H' }, { val: String(time.m).padStart(2, '0'), l: 'M' }, { val: String(time.s).padStart(2, '0'), l: 'S' }].map((t) => (
        <div key={t.l} className="text-center">
          <div className="w-12 h-12 rounded-xl glass flex items-center justify-center text-lg font-black text-white"
            style={{ border: '1px solid rgba(255,255,255,0.2)' }}>
            {t.val}
          </div>
          <p className="text-xs text-white/50">{t.l}</p>
        </div>
      ))}
    </div>
  )
}

const FLASH_END = Date.now() + 3 * 3600000 + 45 * 60000
const flashDeals = products.filter(p => p.discount >= 35).slice(0, 8)

export default function OffersPage() {

  return (
    <div>
      {/* Hero */}
      <div className="relative py-20 px-4 overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #1a0533, #0c1445, #0F172A)' }}>
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div className="flex items-center justify-center gap-2 mb-4">
            <HiLightningBolt className="text-yellow-400 text-2xl" />
            <span className="text-yellow-400 font-bold uppercase tracking-widest">Flash Sale</span>
          </div>
          <h1 className="text-5xl lg:text-7xl font-black text-white mb-4">
            Up to <span className="gradient-text">50% Off</span>
          </h1>
          <p className="text-white/60 mb-8 text-lg">Exclusive deals on premium products. Limited time only!</p>
          <Countdown end={FLASH_END} />
        </div>
      </div>

      {/* Deals grid */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-black mb-8" style={{ color: 'var(--text-primary)' }}>Today's Best Deals</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {flashDeals.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
      </div>

      {/* Coupon section */}
      <div className="max-w-7xl mx-auto px-4 pb-16">
        <h2 className="text-2xl font-black mb-6" style={{ color: 'var(--text-primary)' }}>Available Coupons</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { code: 'LUXE20', discount: '20% OFF', min: '₹999+', color: 'var(--primary)', exp: 'Expires in 2 days' },
            { code: 'FIRST10', discount: '10% OFF', min: 'First order', color: 'var(--secondary)', exp: 'New users only' },
            { code: 'FLASH50', discount: '50% OFF', min: '₹5000+', color: 'var(--accent)', exp: 'Today only' },
            { code: 'PREMIUM30', discount: '30% OFF', min: '₹2000+', color: '#F59E0B', exp: 'Premium members' },
          ].map((c) => (
            <motion.div key={c.code}
              whileHover={{ y: -4, scale: 1.02 }}
              className="p-5 rounded-2xl relative overflow-hidden"
              style={{ background: 'var(--card)', border: `2px dashed ${c.color}44` }}>
              <div className="absolute top-0 right-0 w-20 h-20 rounded-full opacity-10"
                style={{ background: c.color, transform: 'translate(30%, -30%)' }} />
              <p className="text-2xl font-black mb-1" style={{ color: c.color }}>{c.discount}</p>
              <p className="text-xs mb-3" style={{ color: 'var(--text-secondary)' }}>Min. purchase: {c.min}</p>
              <div className="flex items-center justify-between">
                <code className="text-sm font-bold px-3 py-1 rounded-lg" style={{ background: `${c.color}22`, color: c.color }}>{c.code}</code>
                <button onClick={() => navigator.clipboard.writeText(c.code)}
                  className="text-xs font-semibold" style={{ color: c.color }}>Copy</button>
              </div>
              <p className="text-xs mt-2" style={{ color: 'var(--text-secondary)' }}>{c.exp}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
