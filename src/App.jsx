import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { useEffect } from 'react'
import { useStore } from './store/useStore'

// Layout
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Toast from './components/Toast'

// Pages
import HomePage from './pages/HomePage'
import ProductsPage from './pages/ProductsPage'
import ProductDetailPage from './pages/ProductDetailPage'
import CategoryPage from './pages/CategoryPage'
import CartPage from './pages/CartPage'
import CheckoutPage from './pages/CheckoutPage'
import PaymentSuccessPage from './pages/PaymentSuccessPage'
import WishlistPage from './pages/WishlistPage'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import DashboardPage from './pages/DashboardPage'
import OrderTrackingPage from './pages/OrderTrackingPage'
import OffersPage from './pages/OffersPage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import FAQPage from './pages/FAQPage'
import BlogPage from './pages/BlogPage'
import NotFoundPage from './pages/NotFoundPage'

// Scroll to top on route change
function ScrollReset() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

// Hide layout on auth pages
const NO_LAYOUT_PATHS = ['/login', '/signup']

function Layout() {
  const { pathname } = useLocation()
  const noLayout = NO_LAYOUT_PATHS.includes(pathname)
  const { theme } = useStore()

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  return (
    <>
      <ScrollReset />
      {!noLayout && <Navbar />}
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
          <Route path="/category/:id" element={<CategoryPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/payment-success" element={<PaymentSuccessPage />} />
          <Route path="/wishlist" element={<WishlistPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/order-tracking" element={<OrderTrackingPage />} />
          <Route path="/offers" element={<OffersPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      {!noLayout && <Footer />}

      {/* Mobile bottom nav */}
      {!noLayout && <MobileBottomNav />}

      {/* Toast notifications */}
      <Toast />

      {/* Cursor glow effect */}
      <CursorGlow />
    </>
  )
}

// Mobile bottom navigation
function MobileBottomNav() {
  const { cart } = useStore()
  const cartCount = cart.reduce((a, i) => a + i.qty, 0)
  const { pathname } = useLocation()

  const tabs = [
    { path: '/', label: 'Home', icon: '🏠' },
    { path: '/products', label: 'Shop', icon: '🛍️' },
    { path: '/cart', label: 'Cart', icon: '🛒', badge: cartCount },
    { path: '/wishlist', label: 'Saved', icon: '❤️' },
    { path: '/dashboard', label: 'Profile', icon: '👤' },
  ]

  return (
    <div className="md:hidden mobile-nav py-2 px-4">
      <div className="flex items-center justify-around">
        {tabs.map((t) => (
          <a key={t.path} href={t.path}
            className="flex flex-col items-center gap-0.5 relative p-2"
            style={{ color: pathname === t.path ? 'var(--primary)' : 'var(--text-secondary)' }}>
            <span className="text-xl">{t.icon}</span>
            <span className="text-[10px] font-medium">{t.label}</span>
            {t.badge > 0 && (
              <span className="absolute -top-0 -right-0 w-4 h-4 rounded-full text-white text-[9px] flex items-center justify-center font-bold"
                style={{ background: 'var(--accent)' }}>{t.badge}</span>
            )}
          </a>
        ))}
      </div>
    </div>
  )
}

// Custom cursor glow
function CursorGlow() {
  useEffect(() => {
    const el = document.querySelector('.cursor-glow')
    if (!el) return
    const move = (e) => {
      el.style.left = e.clientX - 10 + 'px'
      el.style.top = e.clientY - 10 + 'px'
    }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [])

  return <div className="cursor-glow hidden lg:block" />
}

export default function App() {
  return (
    <BrowserRouter basename="/luxstore">
      <Layout />
    </BrowserRouter>
  )
}
