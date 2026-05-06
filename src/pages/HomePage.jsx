import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useEffect, useRef, useState, useMemo } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination, Navigation, EffectCreative } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'
import 'swiper/css/effect-creative'
import { FiArrowRight, FiShoppingBag, FiTrendingUp, FiStar, FiChevronRight } from 'react-icons/fi'
import { HiSparkles, HiLightningBolt } from 'react-icons/hi'
import ProductCard from '../components/ProductCard'
import { products, categories } from '../data/products'
import { useStore } from '../store/useStore'

// Pre-generated stable particle data (generated once at module level, not during render)
const makeParticles = (n) => Array.from({ length: n }, (_, i) => ({
  key: i,
  width: (((i * 137.5) % 6) + 2).toFixed(1) + 'px',
  height: (((i * 137.5) % 6) + 2).toFixed(1) + 'px',
  hue: Math.round((i * 137.5) % 60 + 250),
  duration: (((i * 1.618) % 8) + 6).toFixed(1),
  x: Math.round((i * 73) % 200 - 100),
  left: ((i * 97) % 100).toFixed(1) + '%',
  top: ((i * 61) % 100).toFixed(1) + '%',
  delay: ((i * 0.7) % 5).toFixed(1),
}))

const heroParticles = makeParticles(20)
const flashParticles = makeParticles(10)
const appParticles = makeParticles(15)

const Particle = ({ p }) => (
  <div className="absolute rounded-full pointer-events-none"
    style={{
      width: p.width, height: p.height,
      background: `hsl(${p.hue}, 80%, 70%)`,
      animation: `particleFloat ${p.duration}s ease-in-out infinite`,
      '--x': `${p.x}px`,
      left: p.left, top: p.top,
      animationDelay: p.delay + 's',
    }}
  />
)

// Stable flash end time (module level, set once)
const FLASH_END = Date.now() + 2 * 3600000 + 34 * 60000 + 15000

const heroSlides = [
  {
    title: "Luxury Reimagined",
    subtitle: "Discover premium products curated for the discerning buyer",
    gradient: "from-purple-900 via-blue-900 to-indigo-900",
    tag: "New Collection 2026",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80",
    cta: "Shop Now",
    path: "/products",
    accent: "#8B5CF6",
  },
  {
    title: "Flash Sale Starts",
    subtitle: "Up to 50% off on top brands. Limited time offer — don't miss out!",
    gradient: "from-pink-900 via-rose-900 to-red-900",
    tag: "Flash Sale 🔥",
    image: "https://images.unsplash.com/photo-1607082349566-187342175e2f?w=800&q=80",
    cta: "View Deals",
    path: "/offers",
    accent: "#EC4899",
  },
  {
    title: "Tech Meets Style",
    subtitle: "The latest electronics and fashion — curated for the modern lifestyle",
    gradient: "from-cyan-900 via-teal-900 to-emerald-900",
    tag: "Best Sellers",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80",
    cta: "Explore",
    path: "/products",
    accent: "#06B6D4",
  },
]

// Countdown timer for flash sale
function useCountdown(targetMs) {
  const [time, setTime] = useState({ h: 0, m: 0, s: 0 })
  useEffect(() => {
    const update = () => {
      const diff = Math.max(0, targetMs - Date.now())
      setTime({
        h: Math.floor(diff / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000),
      })
    }
    update()
    const t = setInterval(update, 1000)
    return () => clearInterval(t)
  }, [targetMs])
  return time
}

export default function HomePage() {
  const { addToast } = useStore()
  const countdown = useCountdown(FLASH_END)
  const featuredProducts = products.filter(p => p.isFeatured)
  const trendingProducts = products.filter(p => p.tag === 'Trending' || p.tag === 'Hot' || p.tag === 'Bestseller')
  const newArrivals = products.filter(p => p.isNew)

  return (
    <div>
      {/* ──── HERO SLIDER ──────────────────────────────── */}
      <section className="relative">
        <Swiper
          modules={[Autoplay, Pagination, Navigation, EffectCreative]}
          effect="creative"
          creativeEffect={{
            prev: { shadow: false, translate: ['-20%', 0, -1], scale: 0.8, opacity: 0 },
            next: { shadow: false, translate: ['100%', 0, 0] },
          }}
          autoplay={{ delay: 5500, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          loop
          className="hero-swiper"
          style={{ height: 'clamp(480px, 85vh, 720px)' }}
        >
          {heroSlides.map((slide, i) => (
            <SwiperSlide key={i}>
              <div className="relative h-full flex items-center overflow-hidden bg-[#0F172A]">
                {/* Background image - fully visible */}
                <div className="absolute inset-0">
                  <img src={slide.image} alt="" className="w-full h-full object-cover" />
                  {/* 20% black shadow overlay */}
                  <div className="absolute inset-0 bg-black/20" />
                </div>

                {/* Floating particles */}
                {heroParticles.map(p => <Particle key={p.key} p={p} />)}

                {/* Content */}
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 w-full">
                  <motion.div
                    initial={{ opacity: 0, x: -60 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="max-w-2xl"
                  >
                    <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-xs font-semibold mb-4 sm:mb-6 glass text-white">
                      <HiSparkles className="text-yellow-400" />
                      {slide.tag}
                    </div>
                    <h1 className="hero-title font-black text-white mb-3 sm:mb-6 leading-none">
                      {slide.title}
                    </h1>
                    <p className="hero-subtitle text-white/70 mb-5 sm:mb-8 max-w-xl">
                      {slide.subtitle}
                    </p>
                    <div className="flex flex-wrap gap-3 sm:gap-4">
                      <Link to={slide.path}>
                        <motion.button
                          whileHover={{ scale: 1.05, boxShadow: `0 20px 40px ${slide.accent}66` }}
                          whileTap={{ scale: 0.95 }}
                          className="px-5 sm:px-8 py-3 sm:py-4 rounded-2xl text-white font-bold text-sm sm:text-lg ripple flex items-center gap-2"
                          style={{ background: `linear-gradient(135deg, ${slide.accent}, var(--secondary))` }}>
                          <span>{slide.cta}</span>
                          <FiArrowRight />
                        </motion.button>
                      </Link>
                      <Link to="/products">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="px-5 sm:px-8 py-3 sm:py-4 rounded-2xl text-white font-bold text-sm sm:text-lg glass flex items-center gap-2"
                          style={{ border: '1px solid rgba(255,255,255,0.3)' }}>
                          <FiShoppingBag /> Explore All
                        </motion.button>
                      </Link>
                    </div>

                    {/* Stats - hidden on xs */}
                    <div className="hidden sm:flex gap-6 sm:gap-8 mt-8 sm:mt-10">
                      {[
                        { val: "50K+", label: "Happy Customers" },
                        { val: "10K+", label: "Premium Products" },
                        { val: "4.9★", label: "Average Rating" },
                      ].map((s) => (
                        <div key={s.label}>
                          <p className="text-xl sm:text-2xl font-black text-white">{s.val}</p>
                          <p className="text-xs text-white/60 mt-0.5">{s.label}</p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* ──── CATEGORIES ──────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 py-12 sm:py-20">
        <div className="text-center mb-8 sm:mb-12">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="text-xs sm:text-sm font-semibold gradient-text mb-1.5">Shop by Category</p>
            <h2 className="text-2xl sm:text-4xl font-black" style={{ color: 'var(--text-primary)' }}>Explore Collections</h2>
          </motion.div>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-6 gap-3 sm:gap-4">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ y: -5, scale: 1.03 }}
            >
              <Link to={`/category/${cat.id}`}
                className="flex flex-col items-center rounded-xl sm:rounded-2xl p-3 sm:p-5 text-center group cursor-pointer block"
                style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
                <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center text-xl sm:text-2xl mb-2 sm:mb-3 transition-all group-hover:scale-110"
                  style={{ background: `${cat.color}22` }}>
                  {cat.icon}
                </div>
                <p className="font-semibold text-xs sm:text-sm mb-0.5 sm:mb-1 line-clamp-1" style={{ color: 'var(--text-primary)' }}>{cat.label}</p>
                <p className="text-[10px] sm:text-xs" style={{ color: 'var(--text-secondary)' }}>{cat.count} items</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ──── FLASH SALE ──────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 pb-12 sm:pb-20">
        <div className="rounded-2xl sm:rounded-3xl p-5 sm:p-8 overflow-hidden relative"
          style={{ background: 'linear-gradient(135deg, #1a0533, #0c1445, #0F172A)' }}>
          <div className="absolute inset-0 overflow-hidden">
            {flashParticles.map(p => <Particle key={p.key} p={p} />)}
          </div>
          <div className="relative flex flex-col sm:flex-row items-center justify-between gap-5 sm:gap-6">
            <div className="text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start gap-2 mb-2">
                <HiLightningBolt className="text-yellow-400 text-xl" />
                <span className="text-yellow-400 font-bold text-xs sm:text-sm uppercase tracking-wider">Flash Sale</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-white mb-1">Up to 50% Off</h2>
              <p className="text-white/60 text-sm sm:text-base">On selected premium products. Limited stock!</p>
            </div>

            {/* Countdown */}
            <div className="flex gap-2 sm:gap-3">
              {[
                { val: String(countdown.h).padStart(2, '0'), label: 'Hours' },
                { val: String(countdown.m).padStart(2, '0'), label: 'Mins' },
                { val: String(countdown.s).padStart(2, '0'), label: 'Secs' },
              ].map((t) => (
                <div key={t.label} className="text-center">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl glass flex items-center justify-center text-xl sm:text-2xl font-black text-white"
                    style={{ border: '1px solid rgba(255,255,255,0.1)' }}>
                    {t.val}
                  </div>
                  <p className="text-[10px] sm:text-xs text-white/50 mt-1">{t.label}</p>
                </div>
              ))}
            </div>

            <Link to="/offers">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 sm:px-8 py-3 sm:py-4 rounded-2xl text-white font-bold text-sm sm:text-base flex items-center gap-2"
                style={{ background: 'linear-gradient(135deg, var(--accent), #dc2626)' }}>
                Shop Now <FiArrowRight />
              </motion.button>
            </Link>
          </div>
        </div>
      </section>

      {/* ──── FEATURED PRODUCTS ──────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 pb-12 sm:pb-20">
        <div className="flex items-center justify-between mb-7 sm:mb-10">
          <div>
            <p className="text-xs sm:text-sm font-semibold gradient-text mb-0.5 sm:mb-1">Hand-picked for You</p>
            <h2 className="text-xl sm:text-3xl font-black" style={{ color: 'var(--text-primary)' }}>Featured Products</h2>
          </div>
          <Link to="/products" className="flex items-center gap-1 text-xs sm:text-sm font-semibold hover:gap-2 transition-all"
            style={{ color: 'var(--primary)' }}>View All <FiChevronRight /></Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {featuredProducts.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </section>

      {/* ──── TRENDING ──────────────────────────────── */}
      <section className="py-20" style={{ background: 'var(--card)' }}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-10">
            <div>
              <p className="text-sm font-semibold gradient-text mb-1">What's Hot</p>
              <h2 className="text-3xl font-black" style={{ color: 'var(--text-primary)' }}>
                Trending Now <FiTrendingUp className="inline ml-2 text-orange-500" />
              </h2>
            </div>
            <Link to="/products" className="flex items-center gap-1 text-sm font-semibold hover:gap-2 transition-all"
              style={{ color: 'var(--primary)' }}>View All <FiChevronRight /></Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
            {trendingProducts.slice(0, 3).map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ──── PROMOTIONAL BANNER ──────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              title: "New Arrivals",
              sub: "Fresh drops every week",
              gradient: "from-purple-600 to-blue-600",
              path: "/products?filter=new",
              icon: "✨",
            },
            {
              title: "Best Sellers",
              sub: "Most loved by customers",
              gradient: "from-pink-600 to-rose-600",
              path: "/products?filter=bestseller",
              icon: "🏆",
            },
          ].map((b) => (
            <motion.div key={b.title}
              whileHover={{ scale: 1.02, y: -4 }}
              className="rounded-3xl p-8 relative overflow-hidden cursor-pointer"
              style={{ background: `linear-gradient(135deg, ${b.gradient.split(' ')[1].replace('from-', '').replace('via-', '').replace('to-', '')})` }}
              onClick={() => window.location.href = b.path}
            >
              <div className={`absolute inset-0 bg-gradient-to-r ${b.gradient} opacity-90`} />
              <div className="relative z-10">
                <div className="text-4xl mb-3">{b.icon}</div>
                <h3 className="text-2xl font-black text-white mb-1">{b.title}</h3>
                <p className="text-white/70 mb-4">{b.sub}</p>
                <Link to={b.path}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/20 backdrop-blur-sm text-white text-sm font-semibold border border-white/30">
                  Shop Now <FiArrowRight />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ──── NEW ARRIVALS ──────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 pb-12 sm:pb-20">
        <div className="flex items-center justify-between mb-7 sm:mb-10">
          <div>
            <p className="text-xs sm:text-sm font-semibold gradient-text mb-0.5 sm:mb-1">Just In</p>
            <h2 className="text-xl sm:text-3xl font-black" style={{ color: 'var(--text-primary)' }}>New Arrivals</h2>
          </div>
          <Link to="/products" className="flex items-center gap-1 text-xs sm:text-sm font-semibold" style={{ color: 'var(--primary)' }}>
            View All <FiChevronRight />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {newArrivals.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
      </section>

      {/* ──── AI RECOMMENDATION SECTION ──────────────────────────────── */}
      <section className="py-12 sm:py-20" style={{ background: 'var(--card)' }}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-7 sm:mb-10">
            <HiSparkles className="text-xl sm:text-2xl text-purple-500 flex-shrink-0" />
            <div>
              <p className="text-xs sm:text-sm font-semibold gradient-text">Powered by AI</p>
              <h2 className="text-xl sm:text-3xl font-black" style={{ color: 'var(--text-primary)' }}>Recommended for You</h2>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {products.slice(4, 8).map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        </div>
      </section>

      {/* ──── CUSTOMER REVIEWS ──────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 py-12 sm:py-20">
        <div className="text-center mb-8 sm:mb-12">
          <p className="text-xs sm:text-sm font-semibold gradient-text mb-1.5">What Customers Say</p>
          <h2 className="text-2xl sm:text-4xl font-black" style={{ color: 'var(--text-primary)' }}>Loved by Thousands</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {[
            { name: "Priya M.", review: "Absolutely stunning quality! LuxStore exceeded all my expectations.", rating: 5, product: "Air Force Sneakers" },
            { name: "Rahul K.", review: "Premium quality and blazing fast delivery. Highly recommend!", rating: 5, product: "MacBook Pro Elite" },
            { name: "Sneha R.", review: "The packaging was gorgeous. Feels like a luxury unboxing every time.", rating: 5, product: "Silk Saree" },
            { name: "Amir H.", review: "This is what luxury e-commerce should feel like. 10/10!", rating: 5, product: "Fragrance Noir" },
          ].map((r, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-2xl p-5"
              style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
              <div className="flex mb-3">
                {[...Array(r.rating)].map((_, j) => (
                  <FiStar key={j} fill="#FBBF24" size={14} style={{ color: '#FBBF24' }} />
                ))}
              </div>
              <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--text-secondary)' }}>"{r.review}"</p>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
                  style={{ background: 'linear-gradient(135deg, var(--primary), var(--accent))' }}>
                  {r.name[0]}
                </div>
                <div>
                  <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{r.name}</p>
                  <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>Verified — {r.product}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ──── APP DOWNLOAD ──────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 pb-20">
        <div className="rounded-3xl p-10 text-center relative overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #1a0533, #0c1445)' }}>
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900/50 to-blue-900/50" />
          {appParticles.map(p => <Particle key={p.key} p={p} />)}
          <div className="relative z-10">
            <div className="text-5xl mb-4">📱</div>
            <h2 className="text-3xl font-black text-white mb-2">Download the App</h2>
            <p className="text-white/60 mb-8 max-w-md mx-auto">
              Shop on the go. Get exclusive app-only deals, faster checkout, and real-time order tracking.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {["App Store", "Google Play"].map((s) => (
                <motion.button key={s}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 rounded-2xl text-white font-semibold glass flex items-center gap-2 text-sm"
                  style={{ border: '1px solid rgba(255,255,255,0.2)' }}>
                  {s === "App Store" ? "🍎" : "🤖"} {s}
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
