import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect, useRef } from 'react'
import { useStore } from '../store/useStore'
import {
  FiShoppingCart, FiHeart, FiSearch, FiMenu, FiX, FiUser, FiSun, FiMoon,
  FiBell, FiPackage, FiLogOut, FiSettings, FiChevronDown, FiMic
} from 'react-icons/fi'
import { HiSparkles } from 'react-icons/hi'
import { products, categories } from '../data/products'

const megaMenuLinks = [
  { label: "Electronics", sub: ["Laptops", "Phones", "Wearables", "Audio", "Monitors"] },
  { label: "Fashion", sub: ["Dresses", "Sarees", "Suits", "Casual", "Formal"] },
  { label: "Footwear", sub: ["Sneakers", "Sandals", "Boots", "Sports", "Formal"] },
  { label: "Jewelry", sub: ["Rings", "Necklaces", "Earrings", "Bracelets", "Watches"] },
]

export default function Navbar() {
  const { cart, wishlist, theme, toggleTheme, user, logout, searchQuery, setSearchQuery, addToast } = useStore()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [megaMenu, setMegaMenu] = useState(null)
  const [profileOpen, setProfileOpen] = useState(false)
  const [searchResults, setSearchResults] = useState([])
  const navigate = useNavigate()
  const searchRef = useRef()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (searchQuery.trim()) {
      const res = products.filter(p =>
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.brand.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5)
      setSearchResults(res)
    } else {
      setSearchResults([])
    }
  }, [searchQuery])

  const cartCount = cart.reduce((a, i) => a + i.qty, 0)

  const handleLogout = () => { logout(); addToast('Logged out successfully'); setProfileOpen(false) }

  return (
    <>
      {/* Announcement bar */}
      <div className="announcement-bar text-white"
        style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))' }}>
        🎉 Free shipping on orders above ₹999 &nbsp;·&nbsp; Use code <span className="font-bold underline">LUXE20</span> for 20% off!
      </div>

      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        className="sticky top-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? 'var(--surface)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid var(--border)' : 'none',
          boxShadow: scrolled ? '0 4px 30px rgba(0,0,0,0.08)' : 'none',
        }}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-4 flex items-center justify-between h-14 sm:h-16 gap-2 sm:gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 flex-shrink-0">
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-sm font-bold"
              style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))' }}
            >
              <HiSparkles />
            </motion.div>
            <span className="text-xl font-bold gradient-text hidden sm:block">LuxStore</span>
          </Link>

          {/* Mega menu nav */}
          <div className="hidden lg:flex items-center gap-1">
            {megaMenuLinks.map((item) => (
              <div key={item.label} className="relative"
                onMouseEnter={() => setMegaMenu(item.label)}
                onMouseLeave={() => setMegaMenu(null)}
              >
                <button className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-all hover:bg-white/10"
                  style={{ color: 'var(--text-primary)' }}>
                  {item.label} <FiChevronDown className={`transition-transform ${megaMenu === item.label ? 'rotate-180' : ''}`} size={14} />
                </button>
                <AnimatePresence>
                  {megaMenu === item.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute top-full left-0 mt-2 w-48 rounded-2xl p-3 shadow-2xl glass"
                      style={{ border: '1px solid var(--border)' }}
                    >
                      {item.sub.map((s) => (
                        <Link key={s} to={`/category/${item.label.toLowerCase()}`}
                          className="block px-3 py-2 rounded-lg text-sm hover:bg-white/10 transition-colors"
                          style={{ color: 'var(--text-secondary)' }}
                          onClick={() => setMegaMenu(null)}
                        >{s}</Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
            <Link to="/offers" className="px-3 py-2 rounded-lg text-sm font-bold transition-all"
              style={{ color: 'var(--accent)' }}>🔥 Offers</Link>
          </div>

          {/* Search bar */}
          <div className="flex-1 max-w-md hidden md:block relative">
            <div className="relative">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-secondary)' }} />
              <input
                ref={searchRef}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setSearchOpen(true)}
                onBlur={() => setTimeout(() => setSearchOpen(false), 200)}
                placeholder="Search products, brands..."
                className="w-full pl-10 pr-10 py-2 rounded-xl text-sm glass input-neon transition-all"
                style={{ color: 'var(--text-primary)', border: '1px solid var(--border)', background: 'var(--glass)' }}
              />
              <FiMic className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer" style={{ color: 'var(--text-secondary)' }} />
            </div>
            <AnimatePresence>
              {searchOpen && searchResults.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 5 }}
                  className="absolute top-full mt-2 left-0 right-0 rounded-2xl shadow-2xl glass overflow-hidden z-50"
                  style={{ border: '1px solid var(--border)' }}
                >
                  {searchResults.map((p) => (
                    <button key={p.id}
                      className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/10 transition-colors"
                      onClick={() => { navigate(`/product/${p.id}`); setSearchQuery('') }}
                    >
                      <img src={p.image} alt={p.title} className="w-10 h-10 rounded-lg object-cover" />
                      <div className="text-left">
                        <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{p.title}</p>
                        <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>₹{p.price.toLocaleString()}</p>
                      </div>
                    </button>
                  ))}
                  {searchQuery && (
                    <button onClick={() => navigate(`/products?search=${searchQuery}`)}
                      className="w-full px-4 py-3 text-sm text-center font-medium transition-colors"
                      style={{ color: 'var(--primary)', borderTop: '1px solid var(--border)' }}>
                      View all results for "{searchQuery}" →
                    </button>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right icons */}
          <div className="flex items-center gap-1">
            {/* Theme toggle */}
            <motion.button whileTap={{ scale: 0.9 }} onClick={toggleTheme}
              className="p-2 rounded-xl hover:bg-white/10 transition-colors"
              style={{ color: 'var(--text-primary)' }}>
              {theme === 'dark' ? <FiSun size={18} /> : <FiMoon size={18} />}
            </motion.button>

            {/* Search mobile */}
            <button className="p-2 rounded-xl hover:bg-white/10 transition-colors md:hidden"
              style={{ color: 'var(--text-primary)' }} onClick={() => navigate('/products')}>
              <FiSearch size={18} />
            </button>

            {/* Wishlist */}
            <Link to="/wishlist" className="p-2 rounded-xl hover:bg-white/10 transition-colors relative"
              style={{ color: 'var(--text-primary)' }}>
              <FiHeart size={18} />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-white text-[10px] flex items-center justify-center font-bold"
                  style={{ background: 'var(--accent)' }}>{wishlist.length}</span>
              )}
            </Link>

            {/* Cart */}
            <Link to="/cart" className="p-2 rounded-xl hover:bg-white/10 transition-colors relative"
              style={{ color: 'var(--text-primary)' }}>
              <FiShoppingCart size={18} />
              {cartCount > 0 && (
                <motion.span key={cartCount} initial={{ scale: 0 }} animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-white text-[10px] flex items-center justify-center font-bold"
                  style={{ background: 'var(--primary)' }}>{cartCount}</motion.span>
              )}
            </Link>

            {/* User */}
            <div className="relative">
              <motion.button whileTap={{ scale: 0.9 }}
                onClick={() => setProfileOpen(!profileOpen)}
                className="p-2 rounded-xl hover:bg-white/10 transition-colors"
                style={{ color: 'var(--text-primary)' }}>
                {user ? (
                  <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold"
                    style={{ background: 'linear-gradient(135deg, var(--primary), var(--accent))' }}>
                    {user.name?.[0] || 'U'}
                  </div>
                ) : <FiUser size={18} />}
              </motion.button>

              <AnimatePresence>
                {profileOpen && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 10 }}
                    className="absolute right-0 top-full mt-2 w-52 rounded-2xl shadow-2xl glass p-2"
                    style={{ border: '1px solid var(--border)' }}
                  >
                    {user ? (
                      <>
                        <div className="px-3 py-2 border-b mb-2" style={{ borderColor: 'var(--border)' }}>
                          <p className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>{user.name}</p>
                          <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{user.email}</p>
                        </div>
                        {[
                          { icon: <FiUser size={14} />, label: "Dashboard", path: "/dashboard" },
                          { icon: <FiPackage size={14} />, label: "My Orders", path: "/dashboard" },
                          { icon: <FiBell size={14} />, label: "Notifications", path: "/dashboard" },
                          { icon: <FiSettings size={14} />, label: "Settings", path: "/dashboard" },
                        ].map((item) => (
                          <Link key={item.label} to={item.path}
                            onClick={() => setProfileOpen(false)}
                            className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm hover:bg-white/10 transition-colors"
                            style={{ color: 'var(--text-primary)' }}>
                            {item.icon} {item.label}
                          </Link>
                        ))}
                        <button onClick={handleLogout}
                          className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-sm hover:bg-red-500/10 transition-colors mt-1"
                          style={{ color: '#EF4444' }}>
                          <FiLogOut size={14} /> Logout
                        </button>
                      </>
                    ) : (
                      <>
                        <Link to="/login" onClick={() => setProfileOpen(false)}
                          className="block px-3 py-2 rounded-xl text-sm font-medium text-center text-white mb-2"
                          style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))' }}>
                          Login
                        </Link>
                        <Link to="/signup" onClick={() => setProfileOpen(false)}
                          className="block px-3 py-2 rounded-xl text-sm font-medium text-center border"
                          style={{ color: 'var(--primary)', borderColor: 'var(--primary)' }}>
                          Sign Up
                        </Link>
                      </>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Hamburger */}
            <button onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden p-2 rounded-xl hover:bg-white/10 transition-colors"
              style={{ color: 'var(--text-primary)' }}>
              {menuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden glass border-t"
              style={{ borderColor: 'var(--border)' }}
            >
              <div className="px-4 py-4 space-y-1">
                <div className="relative mb-4">
                  <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-secondary)' }} />
                  <input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search..."
                    className="w-full pl-10 pr-4 py-2 rounded-xl text-sm glass input-neon"
                    style={{ color: 'var(--text-primary)', border: '1px solid var(--border)' }}
                  />
                </div>
                {[
                  { label: "Home", path: "/" },
                  { label: "Products", path: "/products" },
                  { label: "Offers 🔥", path: "/offers" },
                  { label: "About", path: "/about" },
                  { label: "Contact", path: "/contact" },
                  { label: "Blog", path: "/blog" },
                ].map((item) => (
                  <Link key={item.label} to={item.path}
                    onClick={() => setMenuOpen(false)}
                    className="block px-4 py-3 rounded-xl text-sm font-medium hover:bg-white/10 transition-colors"
                    style={{ color: 'var(--text-primary)' }}>
                    {item.label}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  )
}
