import { motion } from 'framer-motion'
import { useState } from 'react'
import { FiUser, FiPackage, FiHeart, FiMapPin, FiBell, FiSettings, FiStar, FiLogOut, FiEdit2 } from 'react-icons/fi'
import { useStore } from '../store/useStore'
import { Link, useNavigate } from 'react-router-dom'

const tabs = [
  { id: 'overview', label: 'Overview', icon: <FiUser /> },
  { id: 'orders', label: 'My Orders', icon: <FiPackage /> },
  { id: 'wishlist', label: 'Wishlist', icon: <FiHeart /> },
  { id: 'addresses', label: 'Addresses', icon: <FiMapPin /> },
  { id: 'notifications', label: 'Notifications', icon: <FiBell /> },
  { id: 'settings', label: 'Settings', icon: <FiSettings /> },
]

export default function DashboardPage() {
  const { user, orders, wishlist, logout, addToast } = useStore()
  const [active, setActive] = useState('overview')
  const navigate = useNavigate()

  if (!user) return (
    <div className="min-h-[70vh] flex items-center justify-center text-center">
      <div>
        <div className="text-6xl mb-4">🔐</div>
        <h2 className="text-2xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>Please sign in</h2>
        <p className="mb-6" style={{ color: 'var(--text-secondary)' }}>Access your dashboard after logging in</p>
        <Link to="/login">
          <button className="px-6 py-3 rounded-xl text-white font-bold"
            style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))' }}>
            Sign In
          </button>
        </Link>
      </div>
    </div>
  )

  const handleLogout = () => {
    logout()
    addToast('Logged out successfully')
    navigate('/')
  }

  const totalSpent = orders.reduce((a, o) => a + (o.total || 0), 0)

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-black mb-8" style={{ color: 'var(--text-primary)' }}>My Dashboard</h1>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        <aside className="lg:w-64 flex-shrink-0">
          {/* Profile card */}
          <div className="rounded-2xl p-6 mb-4 text-center"
            style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
            <div className="w-20 h-20 rounded-full mx-auto mb-3 flex items-center justify-center text-white text-2xl font-black"
              style={{ background: 'linear-gradient(135deg, var(--primary), var(--accent))' }}>
              {user.name?.[0] || 'U'}
            </div>
            <h3 className="font-bold text-lg" style={{ color: 'var(--text-primary)' }}>{user.name}</h3>
            <p className="text-sm mb-3" style={{ color: 'var(--text-secondary)' }}>{user.email}</p>
            <button className="text-xs px-3 py-1.5 rounded-lg flex items-center gap-1 mx-auto"
              style={{ color: 'var(--primary)', border: '1px solid var(--primary)' }}>
              <FiEdit2 size={12} /> Edit Profile
            </button>
          </div>

          {/* Nav */}
          <div className="rounded-2xl overflow-hidden" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
            {tabs.map((t) => (
              <button key={t.id} onClick={() => setActive(t.id)}
                className="w-full flex items-center gap-3 px-4 py-3.5 text-sm font-medium transition-all"
                style={{
                  background: active === t.id ? 'var(--primary)22' : 'transparent',
                  color: active === t.id ? 'var(--primary)' : 'var(--text-secondary)',
                  borderLeft: active === t.id ? '3px solid var(--primary)' : '3px solid transparent',
                }}>
                {t.icon} {t.label}
              </button>
            ))}
            <button onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3.5 text-sm font-medium transition-all border-t"
              style={{ color: '#EF4444', borderColor: 'var(--border)' }}>
              <FiLogOut /> Logout
            </button>
          </div>
        </aside>

        {/* Main content */}
        <div className="flex-1 min-w-0">
          <motion.div key={active}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {active === 'overview' && (
              <div>
                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                  {[
                    { label: "Total Orders", val: orders.length, icon: "📦", color: 'var(--primary)' },
                    { label: "Total Spent", val: `₹${totalSpent.toLocaleString()}`, icon: "💰", color: 'var(--secondary)' },
                    { label: "Wishlist Items", val: wishlist.length, icon: "❤️", color: 'var(--accent)' },
                    { label: "Reward Points", val: Math.floor(totalSpent / 10), icon: "⭐", color: '#F59E0B' },
                  ].map((s) => (
                    <motion.div key={s.label}
                      whileHover={{ y: -4 }}
                      className="p-4 rounded-2xl text-center"
                      style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
                      <div className="text-2xl mb-2">{s.icon}</div>
                      <p className="text-xl font-black" style={{ color: s.color }}>{s.val}</p>
                      <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{s.label}</p>
                    </motion.div>
                  ))}
                </div>

                {/* Recent orders */}
                <div className="rounded-2xl p-5" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
                  <h3 className="font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Recent Orders</h3>
                  {orders.length === 0 ? (
                    <div className="text-center py-8">
                      <div className="text-4xl mb-3">📦</div>
                      <p style={{ color: 'var(--text-secondary)' }}>No orders yet</p>
                      <Link to="/products">
                        <button className="mt-3 px-4 py-2 rounded-xl text-sm font-semibold text-white"
                          style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))' }}>
                          Start Shopping
                        </button>
                      </Link>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {orders.slice(0, 5).map((o) => (
                        <div key={o.id} className="flex items-center justify-between p-3 rounded-xl"
                          style={{ border: '1px solid var(--border)' }}>
                          <div>
                            <p className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>Order #{o.id}</p>
                            <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{new Date(o.date).toLocaleDateString()}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-bold gradient-text">₹{o.total?.toLocaleString()}</p>
                            <span className="text-xs px-2 py-1 rounded-full" style={{ background: '#22C55E22', color: '#22C55E' }}>
                              Confirmed
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {active === 'orders' && (
              <div className="rounded-2xl p-5" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
                <h2 className="font-bold text-lg mb-5" style={{ color: 'var(--text-primary)' }}>All Orders</h2>
                {orders.length === 0 ? (
                  <div className="text-center py-10">
                    <div className="text-5xl mb-3">📦</div>
                    <p style={{ color: 'var(--text-secondary)' }}>No orders found</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {orders.map((o) => (
                      <div key={o.id} className="p-4 rounded-xl" style={{ border: '1px solid var(--border)' }}>
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <p className="font-bold" style={{ color: 'var(--text-primary)' }}>Order #{o.id}</p>
                            <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{new Date(o.date).toLocaleString()}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-black gradient-text">₹{o.total?.toLocaleString()}</p>
                            <span className="text-xs px-2 py-1 rounded-full" style={{ background: '#22C55E22', color: '#22C55E' }}>Confirmed</span>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {o.items?.slice(0, 3).map((item, i) => (
                            <img key={i} src={item.image} alt={item.title} className="w-10 h-10 rounded-lg object-cover" />
                          ))}
                          {(o.items?.length || 0) > 3 && (
                            <div className="w-10 h-10 rounded-lg flex items-center justify-center text-xs font-bold"
                              style={{ background: 'var(--primary)22', color: 'var(--primary)' }}>
                              +{o.items.length - 3}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {active === 'wishlist' && (
              <div>
                <h2 className="font-bold text-lg mb-5" style={{ color: 'var(--text-primary)' }}>My Wishlist ({wishlist.length})</h2>
                {wishlist.length === 0 ? (
                  <div className="text-center py-10 rounded-2xl" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
                    <div className="text-5xl mb-3">💔</div>
                    <p style={{ color: 'var(--text-secondary)' }}>No wishlist items</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {wishlist.map((p, i) => (
                      <Link key={p.id} to={`/product/${p.id}`}
                        className="flex items-center gap-3 p-3 rounded-2xl hover:shadow-lg transition-all"
                        style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
                        <img src={p.image} alt={p.title} className="w-14 h-14 rounded-xl object-cover flex-shrink-0" />
                        <div className="min-w-0">
                          <p className="text-sm font-semibold truncate" style={{ color: 'var(--text-primary)' }}>{p.title}</p>
                          <p className="text-sm font-black gradient-text">₹{p.price.toLocaleString()}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            )}

            {active === 'settings' && (
              <div className="rounded-2xl p-6" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
                <h2 className="font-bold text-lg mb-6" style={{ color: 'var(--text-primary)' }}>Account Settings</h2>
                <div className="space-y-4">
                  {['Full Name', 'Email', 'Phone'].map((f) => (
                    <div key={f}>
                      <label className="block text-xs font-semibold mb-1.5" style={{ color: 'var(--text-secondary)' }}>{f}</label>
                      <input defaultValue={f === 'Full Name' ? user.name : f === 'Email' ? user.email : ''}
                        className="w-full px-4 py-3 rounded-xl text-sm glass input-neon"
                        style={{ color: 'var(--text-primary)', border: '1px solid var(--border)' }} />
                    </div>
                  ))}
                  <button className="px-6 py-3 rounded-xl font-semibold text-white mt-2"
                    style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))' }}>
                    Save Changes
                  </button>
                </div>
              </div>
            )}

            {(active === 'addresses' || active === 'notifications') && (
              <div className="text-center py-20 rounded-2xl" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
                <div className="text-5xl mb-3">{active === 'addresses' ? '📍' : '🔔'}</div>
                <p className="font-semibold" style={{ color: 'var(--text-secondary)' }}>
                  {active === 'addresses' ? 'No saved addresses' : 'No notifications'}
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  )
}
