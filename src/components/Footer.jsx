import { Link } from 'react-router-dom'
import { FiInstagram, FiTwitter, FiFacebook, FiYoutube, FiMail, FiPhone, FiMapPin, FiArrowRight } from 'react-icons/fi'
import { HiSparkles } from 'react-icons/hi'
import { motion } from 'framer-motion'
import { useState } from 'react'
import { useStore } from '../store/useStore'

const footerLinks = {
  "Quick Links": [
    { label: "Home", path: "/" },
    { label: "Products", path: "/products" },
    { label: "Offers", path: "/offers" },
    { label: "About Us", path: "/about" },
    { label: "Contact", path: "/contact" },
    { label: "Blog", path: "/blog" },
  ],
  "Customer": [
    { label: "My Account", path: "/dashboard" },
    { label: "Order Tracking", path: "/order-tracking" },
    { label: "Wishlist", path: "/wishlist" },
    { label: "Cart", path: "/cart" },
    { label: "FAQ", path: "/faq" },
    { label: "Returns & Refunds", path: "/faq" },
  ],
  "Categories": [
    { label: "Electronics", path: "/category/electronics" },
    { label: "Fashion", path: "/category/fashion" },
    { label: "Footwear", path: "/category/footwear" },
    { label: "Jewelry", path: "/category/jewelry" },
    { label: "Beauty", path: "/category/beauty" },
    { label: "Home & Living", path: "/category/home" },
  ],
}

const paymentIcons = ["💳", "🏦", "📱", "💰", "🔐"]
const socials = [
  { icon: <FiInstagram />, label: "Instagram", href: "#" },
  { icon: <FiTwitter />, label: "Twitter", href: "#" },
  { icon: <FiFacebook />, label: "Facebook", href: "#" },
  { icon: <FiYoutube />, label: "YouTube", href: "#" },
]

export default function Footer() {
  const [email, setEmail] = useState('')
  const { addToast } = useStore()

  const handleNewsletter = (e) => {
    e.preventDefault()
    if (email) {
      addToast("🎉 Subscribed! Check your inbox for a welcome offer.")
      setEmail('')
    }
  }

  return (
    <footer className="relative mt-20 overflow-hidden" style={{ background: 'var(--card)', borderTop: '1px solid var(--border)' }}>
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-80 h-80 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, var(--primary), transparent)', animation: 'float 8s ease-in-out infinite' }} />
        <div className="absolute -bottom-20 -right-20 w-60 h-60 rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, var(--secondary), transparent)', animation: 'float 10s ease-in-out infinite reverse' }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-12 sm:pt-16 pb-24 sm:pb-8">
        {/* Newsletter */}
        <div className="rounded-2xl sm:rounded-3xl p-6 sm:p-8 mb-10 sm:mb-16 text-center"
          style={{ background: 'linear-gradient(135deg, var(--primary)22, var(--secondary)22)', border: '1px solid var(--border)' }}>
          <h3 className="text-xl sm:text-2xl font-bold mb-2 gradient-text">Stay in the Loop</h3>
          <p className="mb-6 text-sm" style={{ color: 'var(--text-secondary)' }}>
            Subscribe for exclusive deals, new arrivals, and insider offers.
          </p>
          <form onSubmit={handleNewsletter} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-xl text-sm glass input-neon"
              style={{ color: 'var(--text-primary)', border: '1px solid var(--border)' }}
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="px-6 py-3 rounded-xl text-white text-sm font-semibold flex items-center justify-center gap-2"
              style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))' }}>
              Subscribe <FiArrowRight />
            </motion.button>
          </form>
        </div>

        {/* Links grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 mb-10 sm:mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white"
                style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))' }}>
                <HiSparkles />
              </div>
              <span className="text-xl font-bold gradient-text">LuxStore</span>
            </div>
            <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--text-secondary)' }}>
              Your premium destination for luxury products. Quality, style, and elegance — all in one place.
            </p>
            <div className="space-y-2">
              <a href="mailto:hello@luxstore.in" className="flex items-center gap-2 text-sm hover:text-purple-400 transition-colors" style={{ color: 'var(--text-secondary)' }}>
                <FiMail size={14} /> hello@luxstore.in
              </a>
              <a href="tel:+918001234567" className="flex items-center gap-2 text-sm hover:text-purple-400 transition-colors" style={{ color: 'var(--text-secondary)' }}>
                <FiPhone size={14} /> +91 800 123 4567
              </a>
              <p className="flex items-center gap-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                <FiMapPin size={14} /> Mumbai, India
              </p>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-bold mb-4 text-sm uppercase tracking-wider gradient-text">{title}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.path}
                      className="text-sm hover:text-purple-400 transition-colors group flex items-center gap-1"
                      style={{ color: 'var(--text-secondary)' }}>
                      <span className="group-hover:translate-x-1 transition-transform inline-block">{link.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="border-t pt-6 sm:pt-8 flex flex-col md:flex-row items-center justify-between gap-6"
          style={{ borderColor: 'var(--border)' }}>
          <p className="text-xs sm:text-sm text-center md:text-left" style={{ color: 'var(--text-secondary)' }}>
            © 2026 LuxStore. All rights reserved. Made with ❤️ in India.
          </p>

          {/* Social icons */}
          <div className="flex items-center gap-3">
            {socials.map((s) => (
              <motion.a key={s.label} href={s.href}
                whileHover={{ scale: 1.15, y: -2 }}
                className="w-9 h-9 rounded-xl flex items-center justify-center text-sm transition-colors glass hover:text-white"
                style={{ color: 'var(--text-secondary)', border: '1px solid var(--border)' }}>
                {s.icon}
              </motion.a>
            ))}
          </div>

          {/* Payment */}
          <div className="flex flex-wrap justify-center items-center gap-2">
            {["Visa", "Mastercard", "UPI", "PayTM", "GPay"].map((p) => (
              <span key={p} className="px-2 py-1 rounded-lg text-xs font-semibold glass"
                style={{ color: 'var(--text-secondary)', border: '1px solid var(--border)' }}>
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
