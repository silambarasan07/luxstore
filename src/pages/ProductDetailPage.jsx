import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FiHeart, FiShoppingCart, FiShare2, FiTruck, FiShield, FiRotateCcw, FiStar, FiChevronLeft, FiChevronRight, FiCheck, FiMinus, FiPlus, FiMapPin } from 'react-icons/fi'
import { HiLightningBolt } from 'react-icons/hi'
import { products, reviews } from '../data/products'
import ProductCard from '../components/ProductCard'
import { useStore } from '../store/useStore'

export default function ProductDetailPage() {
  const { id } = useParams()
  const product = products.find(p => p.id === Number(id))
  const { addToCart, toggleWishlist, wishlist, addToast } = useStore()
  const navigate = useNavigate()

  const [selectedImg, setSelectedImg] = useState(0)
  const [selectedColor, setSelectedColor] = useState(product?.colors?.[0] || '')
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || '')
  const [qty, setQty] = useState(1)
  const [activeTab, setActiveTab] = useState('description')
  const [pincode, setPincode] = useState('')
  const [deliveryMsg, setDeliveryMsg] = useState('')
  const [zoomed, setZoomed] = useState(false)
  const [zoomPos, setZoomPos] = useState({ x: 0, y: 0 })

  if (!product) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="text-6xl mb-4">😕</div>
        <h2 className="text-2xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Product not found</h2>
        <Link to="/products" className="text-purple-500 underline">Back to Products</Link>
      </div>
    </div>
  )

  const similar = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4)
  const wished = wishlist.some(i => i.id === product.id)

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) addToCart({ ...product, selectedColor, selectedSize })
    addToast(`🛒 Added ${qty}x ${product.title.slice(0, 20)}... to cart!`)
  }

  const handleBuyNow = () => {
    handleAddToCart()
    navigate('/checkout')
  }

  const checkDelivery = () => {
    if (pincode.length === 6) {
      setDeliveryMsg(`✅ Delivery available to ${pincode}. Estimated: 2-4 business days. FREE shipping!`)
    } else {
      setDeliveryMsg('❌ Please enter a valid 6-digit pincode.')
    }
  }

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setZoomPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    })
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 sm:py-10">
      {/* Breadcrumb */}
      <div className="flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-sm mb-6 sm:mb-8 overflow-x-auto whitespace-nowrap pb-2" style={{ color: 'var(--text-secondary)' }}>
        <Link to="/" className="hover:text-purple-400 flex-shrink-0">Home</Link>
        <FiChevronRight size={12} className="flex-shrink-0" />
        <Link to="/products" className="hover:text-purple-400 flex-shrink-0">Products</Link>
        <FiChevronRight size={12} className="flex-shrink-0" />
        <Link to={`/category/${product.category}`} className="hover:text-purple-400 capitalize flex-shrink-0">{product.category}</Link>
        <FiChevronRight size={12} className="flex-shrink-0" />
        <span style={{ color: 'var(--text-primary)' }} className="truncate max-w-[150px] sm:max-w-xs">{product.title}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12">
        {/* ── LEFT: Images ── */}
        <div>
          {/* Main image */}
          <div className="relative rounded-3xl overflow-hidden mb-4 cursor-zoom-in"
            style={{ background: 'var(--card)', border: '1px solid var(--border)', aspectRatio: '1' }}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setZoomed(true)}
            onMouseLeave={() => setZoomed(false)}
          >
            <motion.img
              key={selectedImg}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              src={product.images?.[selectedImg] || product.image}
              alt={product.title}
              className="w-full h-full object-cover"
              style={zoomed ? {
                transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                transform: 'scale(1.8)',
                transition: 'transform 0.1s ease',
              } : { transition: 'transform 0.3s ease' }}
            />
            {product.discount > 0 && (
              <div className="absolute top-4 left-4 px-3 py-1.5 rounded-xl text-white text-sm font-bold"
                style={{ background: 'linear-gradient(135deg, var(--accent), #dc2626)' }}>
                -{product.discount}% OFF
              </div>
            )}
            <div className="absolute top-4 right-4 flex flex-col gap-2">
              <motion.button whileHover={{ scale: 1.1 }} onClick={() => { toggleWishlist(product); addToast(wished ? '💔 Removed from wishlist' : '❤️ Added to wishlist!') }}
                className="w-10 h-10 rounded-xl flex items-center justify-center glass"
                style={{ border: '1px solid var(--border)', color: wished ? 'var(--accent)' : 'var(--text-secondary)' }}>
                <FiHeart fill={wished ? 'currentColor' : 'none'} />
              </motion.button>
              <motion.button whileHover={{ scale: 1.1 }}
                className="w-10 h-10 rounded-xl flex items-center justify-center glass"
                style={{ border: '1px solid var(--border)', color: 'var(--text-secondary)' }}>
                <FiShare2 />
              </motion.button>
            </div>

            {/* Prev / Next */}
            {(product.images?.length || 0) > 1 && (
              <>
                <button onClick={() => setSelectedImg(i => Math.max(0, i - 1))}
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full glass flex items-center justify-center"
                  style={{ border: '1px solid var(--border)' }}><FiChevronLeft /></button>
                <button onClick={() => setSelectedImg(i => Math.min((product.images?.length || 1) - 1, i + 1))}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full glass flex items-center justify-center"
                  style={{ border: '1px solid var(--border)' }}><FiChevronRight /></button>
              </>
            )}
          </div>

          {/* Thumbnail strip */}
          <div className="flex gap-3 overflow-x-auto pb-2">
            {(product.images || [product.image]).map((img, i) => (
              <motion.button key={i}
                whileHover={{ scale: 1.05 }}
                onClick={() => setSelectedImg(i)}
                className="w-18 h-18 rounded-xl overflow-hidden flex-shrink-0"
                style={{
                  width: 70, height: 70, border: selectedImg === i ? '2px solid var(--primary)' : '1px solid var(--border)',
                }}>
                <img src={img} alt="" className="w-full h-full object-cover" />
              </motion.button>
            ))}
          </div>
        </div>

        {/* ── RIGHT: Details ── */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs font-semibold px-3 py-1 rounded-full"
              style={{ background: 'var(--primary)22', color: 'var(--primary)' }}>
              {product.brand}
            </span>
            {product.tag && (
              <span className="text-xs font-semibold px-3 py-1 rounded-full text-white"
                style={{ background: 'linear-gradient(135deg, var(--accent), #dc2626)' }}>
                {product.tag}
              </span>
            )}
          </div>

          <h1 className="text-2xl sm:text-3xl font-black mb-3 sm:mb-4 leading-tight" style={{ color: 'var(--text-primary)' }}>{product.title}</h1>

          {/* Rating */}
          <div className="flex items-center gap-3 mb-6">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <FiStar key={i} size={16} fill={i < Math.round(product.rating) ? '#FBBF24' : 'none'}
                  style={{ color: i < Math.round(product.rating) ? '#FBBF24' : 'var(--text-secondary)' }} />
              ))}
            </div>
            <span className="font-bold text-sm" style={{ color: 'var(--text-primary)' }}>{product.rating}</span>
            <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>({product.reviews.toLocaleString()} reviews)</span>
          </div>

          {/* Price */}
          <div className="flex items-baseline flex-wrap gap-2 sm:gap-3 mb-6">
            <span className="text-3xl sm:text-4xl font-black gradient-text">₹{product.price.toLocaleString()}</span>
            {product.originalPrice && (
              <span className="text-lg sm:text-xl line-through" style={{ color: 'var(--text-secondary)' }}>
                ₹{product.originalPrice.toLocaleString()}
              </span>
            )}
            {product.discount > 0 && (
              <span className="text-base sm:text-lg font-bold" style={{ color: '#22C55E' }}>{product.discount}% off</span>
            )}
          </div>

          {/* Colors */}
          {product.colors && (
            <div className="mb-5">
              <p className="text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                Color: <span style={{ color: 'var(--primary)' }}>{selectedColor}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((c) => (
                  <button key={c} onClick={() => setSelectedColor(c)}
                    className="px-4 py-2 rounded-xl text-sm font-medium transition-all"
                    style={{
                      border: selectedColor === c ? '2px solid var(--primary)' : '1px solid var(--border)',
                      background: selectedColor === c ? 'var(--primary)22' : 'var(--card)',
                      color: selectedColor === c ? 'var(--primary)' : 'var(--text-secondary)',
                    }}>{c}</button>
                ))}
              </div>
            </div>
          )}

          {/* Sizes */}
          {product.sizes && product.sizes.length > 1 && (
            <div className="mb-5">
              <p className="text-sm font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                Size: <span style={{ color: 'var(--primary)' }}>{selectedSize}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button key={s} onClick={() => setSelectedSize(s)}
                    className="px-4 py-2 rounded-xl text-sm font-medium transition-all"
                    style={{
                      border: selectedSize === s ? '2px solid var(--primary)' : '1px solid var(--border)',
                      background: selectedSize === s ? 'var(--primary)22' : 'var(--card)',
                      color: selectedSize === s ? 'var(--primary)' : 'var(--text-secondary)',
                    }}>{s}</button>
                ))}
              </div>
            </div>
          )}

          {/* Qty */}
          <div className="flex items-center gap-4 mb-6">
            <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>Quantity:</p>
            <div className="flex items-center gap-3 rounded-xl glass px-4 py-2" style={{ border: '1px solid var(--border)' }}>
              <button onClick={() => setQty(q => Math.max(1, q - 1))} className="w-6 h-6 flex items-center justify-center rounded-lg"
                style={{ color: 'var(--text-primary)' }}><FiMinus size={14} /></button>
              <span className="w-8 text-center font-bold" style={{ color: 'var(--text-primary)' }}>{qty}</span>
              <button onClick={() => setQty(q => q + 1)} className="w-6 h-6 flex items-center justify-center rounded-lg"
                style={{ color: 'var(--text-primary)' }}><FiPlus size={14} /></button>
            </div>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              onClick={handleAddToCart}
              className="flex-1 py-3 sm:py-3.5 rounded-2xl font-bold text-white flex items-center justify-center gap-2"
              style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))' }}>
              <FiShoppingCart /> Add to Cart
            </motion.button>
            <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              onClick={handleBuyNow}
              className="flex-1 py-3 sm:py-3.5 rounded-2xl font-bold text-white flex items-center justify-center gap-2"
              style={{ background: 'linear-gradient(135deg, var(--accent), #dc2626)' }}>
              <HiLightningBolt /> Buy Now
            </motion.button>
          </div>

          {/* Delivery checker */}
          <div className="p-4 rounded-2xl mb-5" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
            <p className="text-sm font-semibold mb-3 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
              <FiMapPin className="text-purple-500" /> Check Delivery
            </p>
            <div className="flex gap-2">
              <input value={pincode} onChange={(e) => setPincode(e.target.value.slice(0, 6))}
                placeholder="Enter pincode"
                className="flex-1 px-3 py-2 rounded-xl text-sm glass input-neon"
                style={{ color: 'var(--text-primary)', border: '1px solid var(--border)' }} />
              <button onClick={checkDelivery}
                className="px-4 py-2 rounded-xl text-sm font-semibold text-white"
                style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))' }}>
                Check
              </button>
            </div>
            {deliveryMsg && <p className="text-xs mt-2" style={{ color: deliveryMsg.includes('✅') ? '#22C55E' : '#EF4444' }}>{deliveryMsg}</p>}
          </div>

          {/* Trust badges */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { icon: <FiTruck />, label: "Free Delivery", sub: "On orders ₹999+" },
              { icon: <FiShield />, label: "Secure Payment", sub: "100% Protected" },
              { icon: <FiRotateCcw />, label: "Easy Returns", sub: "30-day return" },
            ].map((b) => (
              <div key={b.label} className="text-center p-3 rounded-xl" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
                <div className="text-lg mb-1 flex justify-center" style={{ color: 'var(--primary)' }}>{b.icon}</div>
                <p className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>{b.label}</p>
                <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{b.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── TABS ── */}
      <div className="mt-16">
        <div className="flex gap-2 mb-8 overflow-x-auto">
          {['description', 'specifications', 'reviews'].map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className="px-6 py-2.5 rounded-xl text-sm font-semibold capitalize transition-all flex-shrink-0"
              style={{
                background: activeTab === tab ? 'linear-gradient(135deg, var(--primary), var(--secondary))' : 'var(--card)',
                color: activeTab === tab ? 'white' : 'var(--text-secondary)',
                border: '1px solid var(--border)',
              }}>{tab}</button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="p-6 rounded-2xl"
            style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
          >
            {activeTab === 'description' && (
              <div>
                <h3 className="text-lg font-bold mb-4" style={{ color: 'var(--text-primary)' }}>About this product</h3>
                <p className="leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{product.description}</p>
              </div>
            )}
            {activeTab === 'specifications' && (
              <div>
                <h3 className="text-lg font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Specifications</h3>
                <div className="overflow-x-auto">
                  <table className="w-full premium-table">
                    <tbody>
                      {Object.entries(product.specifications || {}).map(([k, v]) => (
                        <tr key={k}>
                          <td className="font-semibold" style={{ color: 'var(--text-primary)', background: 'var(--card)' }}>{k}</td>
                          <td style={{ color: 'var(--text-secondary)' }}>{v}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
            {activeTab === 'reviews' && (
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="text-5xl font-black gradient-text">{product.rating}</div>
                  <div>
                    <div className="flex mb-1">
                      {[...Array(5)].map((_, i) => (
                        <FiStar key={i} size={20} fill={i < Math.round(product.rating) ? '#FBBF24' : 'none'}
                          style={{ color: i < Math.round(product.rating) ? '#FBBF24' : 'var(--text-secondary)' }} />
                      ))}
                    </div>
                    <p style={{ color: 'var(--text-secondary)' }}>{product.reviews.toLocaleString()} verified reviews</p>
                  </div>
                </div>
                <div className="space-y-4">
                  {reviews.map((r) => (
                    <div key={r.id} className="p-4 rounded-xl" style={{ border: '1px solid var(--border)' }}>
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-bold"
                          style={{ background: 'linear-gradient(135deg, var(--primary), var(--accent))' }}>
                          {r.avatar}
                        </div>
                        <div>
                          <p className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>{r.user}</p>
                          <div className="flex">
                            {[...Array(r.rating)].map((_, i) => (
                              <FiStar key={i} size={11} fill="#FBBF24" style={{ color: '#FBBF24' }} />
                            ))}
                          </div>
                        </div>
                        {r.verified && (
                          <span className="ml-auto text-xs px-2 py-1 rounded-full flex items-center gap-1"
                            style={{ background: '#22C55E22', color: '#22C55E' }}>
                            <FiCheck size={10} /> Verified
                          </span>
                        )}
                      </div>
                      <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{r.comment}</p>
                      <p className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>{r.date}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Similar products */}
      {similar.length > 0 && (
        <div className="mt-12 sm:mt-16">
          <h2 className="text-xl sm:text-2xl font-black mb-6 sm:mb-8" style={{ color: 'var(--text-primary)' }}>Similar Products</h2>
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {similar.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        </div>
      )}
    </div>
  )
}
