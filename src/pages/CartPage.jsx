import { motion, AnimatePresence } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { FiTrash2, FiMinus, FiPlus, FiShoppingBag, FiTag, FiCheck, FiArrowRight, FiTruck } from 'react-icons/fi'
import { useState } from 'react'
import { useStore } from '../store/useStore'
import { coupons } from '../data/products'

export default function CartPage() {
  const { cart, removeFromCart, updateQty, clearCart, addToast } = useStore()
  const [couponCode, setCouponCode] = useState('')
  const [discount, setDiscount] = useState(0)
  const [couponApplied, setCouponApplied] = useState('')
  const navigate = useNavigate()

  const subtotal = cart.reduce((a, i) => a + i.price * i.qty, 0)
  const shipping = subtotal > 999 ? 0 : 99
  const discountAmt = Math.round(subtotal * discount / 100)
  const total = subtotal - discountAmt + shipping
  const freeShippingProgress = Math.min(100, (subtotal / 999) * 100)

  const applyCoupon = () => {
    const code = couponCode.trim().toUpperCase()
    if (coupons[code]) {
      setDiscount(coupons[code])
      setCouponApplied(code)
      addToast(`🎉 Coupon "${code}" applied! ${coupons[code]}% off`)
    } else {
      addToast('❌ Invalid coupon code', 'error')
    }
  }

  const removeCoupon = () => { setDiscount(0); setCouponApplied(''); setCouponCode('') }

  if (cart.length === 0) return (
    <div className="min-h-[70vh] flex items-center justify-center">
      <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
        <div className="text-8xl mb-6">🛒</div>
        <h2 className="text-3xl font-black mb-3" style={{ color: 'var(--text-primary)' }}>Your cart is empty</h2>
        <p className="mb-8" style={{ color: 'var(--text-secondary)' }}>Looks like you haven't added anything yet</p>
        <Link to="/products">
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            className="px-8 py-4 rounded-2xl text-white font-bold text-lg flex items-center gap-2 mx-auto"
            style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))' }}>
            <FiShoppingBag /> Start Shopping
          </motion.button>
        </Link>
      </motion.div>
    </div>
  )

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 sm:py-10">
      <div className="flex items-center justify-between mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-4xl font-black" style={{ color: 'var(--text-primary)' }}>Your Cart</h1>
        <button onClick={() => { clearCart(); addToast('Cart cleared') }}
          className="text-xs sm:text-sm px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl transition-colors"
          style={{ color: 'var(--accent)', border: '1px solid var(--accent)' }}>
          Clear Cart
        </button>
      </div>

      {/* Free shipping progress */}
      {subtotal < 999 && (
        <div className="mb-6 p-4 rounded-2xl" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
          <div className="flex items-center gap-2 mb-2">
            <FiTruck style={{ color: 'var(--primary)' }} />
            <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
              Add ₹{(999 - subtotal).toLocaleString()} more for FREE shipping!
            </p>
          </div>
          <div className="w-full h-2 rounded-full overflow-hidden" style={{ background: 'var(--border)' }}>
            <motion.div className="h-full rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${freeShippingProgress}%` }}
              style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))' }} />
          </div>
        </div>
      )}

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Cart items */}
        <div className="flex-1 space-y-4">
          <AnimatePresence>
            {cart.map((item) => (
              <motion.div key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20, height: 0 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col sm:flex-row gap-4 p-3 sm:p-4 rounded-2xl"
                style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
              >
                <img src={item.image} alt={item.title}
                  className="w-full sm:w-24 h-48 sm:h-24 rounded-xl object-cover flex-shrink-0 cursor-pointer"
                  onClick={() => navigate(`/product/${item.id}`)} />
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-semibold mb-0.5" style={{ color: 'var(--primary)' }}>{item.brand}</p>
                    <h3 className="font-semibold text-sm sm:text-base mb-1 line-clamp-2 sm:truncate" style={{ color: 'var(--text-primary)' }}>{item.title}</h3>
                    <div className="flex flex-wrap gap-2 text-[11px] sm:text-xs mb-3" style={{ color: 'var(--text-secondary)' }}>
                      {item.selectedColor && <span>Color: {item.selectedColor}</span>}
                      {item.selectedSize && <span>Size: {item.selectedSize}</span>}
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3 mt-auto">
                    {/* Qty controls */}
                    <div className="flex items-center gap-3 rounded-xl px-3 py-1.5 glass"
                      style={{ border: '1px solid var(--border)' }}>
                      <button onClick={() => updateQty(item.id, item.qty - 1)} style={{ color: 'var(--text-primary)' }}>
                        <FiMinus size={14} />
                      </button>
                      <span className="w-8 text-center font-bold text-sm" style={{ color: 'var(--text-primary)' }}>{item.qty}</span>
                      <button onClick={() => updateQty(item.id, item.qty + 1)} style={{ color: 'var(--text-primary)' }}>
                        <FiPlus size={14} />
                      </button>
                    </div>
                    {/* Price + remove */}
                    <div className="flex items-center gap-3 sm:gap-4 ml-auto sm:ml-0">
                      <span className="text-base sm:text-lg font-black gradient-text">₹{(item.price * item.qty).toLocaleString()}</span>
                      <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                        onClick={() => { removeFromCart(item.id); addToast('Item removed from cart', 'info') }}
                        className="p-2 rounded-xl transition-colors"
                        style={{ color: 'var(--accent)', background: 'var(--accent)11' }}>
                        <FiTrash2 size={16} />
                      </motion.button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Order summary */}
        <div className="w-full lg:w-80 flex-shrink-0">
          <div className="rounded-2xl p-5 sm:p-6 sticky top-24" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
            <h2 className="text-lg font-black mb-6" style={{ color: 'var(--text-primary)' }}>Order Summary</h2>

            {/* Coupon */}
            <div className="mb-5">
              <p className="text-sm font-semibold mb-2 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                <FiTag style={{ color: 'var(--primary)' }} /> Coupon Code
              </p>
              {couponApplied ? (
                <div className="flex items-center gap-2 p-3 rounded-xl" style={{ background: '#22C55E11', border: '1px solid #22C55E' }}>
                  <FiCheck className="text-green-500" />
                  <span className="text-sm font-semibold flex-1" style={{ color: '#22C55E' }}>{couponApplied} — {discount}% off</span>
                  <button onClick={removeCoupon} className="text-xs text-red-400">Remove</button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <input value={couponCode} onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                    placeholder="LUXE20, FIRST10..."
                    className="flex-1 px-3 py-2 rounded-xl text-sm glass input-neon"
                    style={{ color: 'var(--text-primary)', border: '1px solid var(--border)' }} />
                  <button onClick={applyCoupon}
                    className="px-4 py-2 rounded-xl text-sm font-semibold text-white"
                    style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))' }}>
                    Apply
                  </button>
                </div>
              )}
              <p className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>Try: LUXE20, FIRST10, FLASH50</p>
            </div>

            {/* Price breakdown */}
            <div className="space-y-3 mb-5">
              {[
                { label: "Subtotal", val: `₹${subtotal.toLocaleString()}` },
                { label: `Discount (${discount}%)`, val: discount > 0 ? `-₹${discountAmt.toLocaleString()}` : '—', color: '#22C55E' },
                { label: "Shipping", val: shipping === 0 ? "FREE" : `₹${shipping}`, color: shipping === 0 ? '#22C55E' : undefined },
              ].map((row) => (
                <div key={row.label} className="flex justify-between text-sm">
                  <span style={{ color: 'var(--text-secondary)' }}>{row.label}</span>
                  <span style={{ color: row.color || 'var(--text-primary)', fontWeight: row.color ? '700' : '400' }}>{row.val}</span>
                </div>
              ))}
            </div>

            <div className="border-t pt-4 mb-6" style={{ borderColor: 'var(--border)' }}>
              <div className="flex justify-between font-black">
                <span style={{ color: 'var(--text-primary)' }}>Total</span>
                <span className="text-xl gradient-text">₹{total.toLocaleString()}</span>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('/checkout')}
              className="w-full py-4 rounded-2xl text-white font-bold flex items-center justify-center gap-2"
              style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))' }}>
              Proceed to Checkout <FiArrowRight />
            </motion.button>
            <Link to="/products">
              <button className="w-full py-3 rounded-2xl text-sm font-semibold mt-3 transition-colors"
                style={{ color: 'var(--primary)', border: '1px solid var(--primary)' }}>
                Continue Shopping
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
