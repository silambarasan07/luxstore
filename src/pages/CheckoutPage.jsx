import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { FiCheck, FiChevronRight, FiCreditCard, FiMapPin, FiPackage, FiSmartphone } from 'react-icons/fi'
import { HiLightningBolt } from 'react-icons/hi'
import { useStore } from '../store/useStore'

const STEPS = ["Address", "Delivery", "Payment", "Review"]

export default function CheckoutPage() {
  const { cart, clearCart, addOrder, addToast, user } = useStore()
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [placing, setPlacing] = useState(false)

  const [address, setAddress] = useState({
    name: user?.name || '', phone: '', pincode: '', flat: '', area: '', city: '', state: 'Maharashtra',
  })
  const [deliveryType, setDeliveryType] = useState('standard')
  const [paymentMethod, setPaymentMethod] = useState('upi')
  const [upiId, setUpiId] = useState('')

  const subtotal = cart.reduce((a, i) => a + i.price * i.qty, 0)
  const deliveryFee = deliveryType === 'express' ? 149 : subtotal > 999 ? 0 : 99
  const total = subtotal + deliveryFee

  const handlePlaceOrder = async () => {
    setPlacing(true)
    await new Promise(r => setTimeout(r, 2000)) // simulate API call
    addOrder({ items: cart, total, address, deliveryType, paymentMethod })
    clearCart()
    addToast('🎉 Order placed successfully!')
    navigate('/payment-success')
  }

  const stepValid = () => {
    if (step === 0) return address.name && address.phone && address.pincode && address.flat && address.city
    if (step === 1) return !!deliveryType
    if (step === 2) return !!paymentMethod
    return true
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-4xl font-black mb-8" style={{ color: 'var(--text-primary)' }}>Checkout</h1>

      {/* Step indicator */}
      <div className="flex items-center mb-10">
        {STEPS.map((s, i) => (
          <div key={s} className="flex items-center flex-1">
            <div className="flex flex-col items-center">
              <motion.div
                animate={{ scale: step === i ? 1.1 : 1 }}
                className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm"
                style={{
                  background: i < step ? '#22C55E' : i === step ? 'linear-gradient(135deg, var(--primary), var(--secondary))' : 'var(--card)',
                  color: i <= step ? 'white' : 'var(--text-secondary)',
                  border: '2px solid',
                  borderColor: i <= step ? 'transparent' : 'var(--border)',
                }}
              >
                {i < step ? <FiCheck /> : i + 1}
              </motion.div>
              <p className="text-xs mt-1 font-medium hidden sm:block" style={{ color: i === step ? 'var(--primary)' : 'var(--text-secondary)' }}>{s}</p>
            </div>
            {i < STEPS.length - 1 && (
              <div className="flex-1 h-0.5 mx-2"
                style={{ background: i < step ? '#22C55E' : 'var(--border)' }} />
            )}
          </div>
        ))}
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Main form */}
        <div className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div key={step}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              className="rounded-2xl p-6"
              style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
            >
              {/* STEP 0: Address */}
              {step === 0 && (
                <div>
                  <h2 className="text-xl font-bold mb-6 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                    <FiMapPin style={{ color: 'var(--primary)' }} /> Delivery Address
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { key: 'name', label: 'Full Name', type: 'text', colSpan: 1 },
                      { key: 'phone', label: 'Phone Number', type: 'tel', colSpan: 1 },
                      { key: 'pincode', label: 'Pincode', type: 'text', colSpan: 1 },
                      { key: 'flat', label: 'Flat/House No', type: 'text', colSpan: 1 },
                      { key: 'area', label: 'Area/Street', type: 'text', colSpan: 2 },
                      { key: 'city', label: 'City', type: 'text', colSpan: 1 },
                      { key: 'state', label: 'State', type: 'text', colSpan: 1 },
                    ].map((f) => (
                      <div key={f.key} className={f.colSpan === 2 ? 'sm:col-span-2' : ''}>
                        <label className="block text-xs font-semibold mb-1.5" style={{ color: 'var(--text-secondary)' }}>{f.label}</label>
                        <input
                          type={f.type}
                          value={address[f.key]}
                          onChange={(e) => setAddress({ ...address, [f.key]: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl text-sm glass input-neon"
                          style={{ color: 'var(--text-primary)', border: '1px solid var(--border)' }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 1: Delivery */}
              {step === 1 && (
                <div>
                  <h2 className="text-xl font-bold mb-6 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                    <FiPackage style={{ color: 'var(--primary)' }} /> Delivery Options
                  </h2>
                  <div className="space-y-3">
                    {[
                      { id: 'standard', label: 'Standard Delivery', sub: '2-5 business days', price: subtotal > 999 ? 'FREE' : '₹99', icon: '📦' },
                      { id: 'express', label: 'Express Delivery', sub: 'Next business day', price: '₹149', icon: '⚡' },
                    ].map((opt) => (
                      <motion.label key={opt.id} whileHover={{ scale: 1.01 }}
                        className="flex items-center gap-4 p-4 rounded-2xl cursor-pointer transition-all"
                        style={{
                          border: deliveryType === opt.id ? '2px solid var(--primary)' : '1px solid var(--border)',
                          background: deliveryType === opt.id ? 'var(--primary)11' : 'var(--card)',
                        }}>
                        <input type="radio" name="delivery" value={opt.id} checked={deliveryType === opt.id}
                          onChange={() => setDeliveryType(opt.id)} className="accent-purple-500" />
                        <div className="text-2xl">{opt.icon}</div>
                        <div className="flex-1">
                          <p className="font-semibold" style={{ color: 'var(--text-primary)' }}>{opt.label}</p>
                          <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{opt.sub}</p>
                        </div>
                        <span className="font-bold" style={{ color: opt.price === 'FREE' ? '#22C55E' : 'var(--text-primary)' }}>{opt.price}</span>
                      </motion.label>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 2: Payment */}
              {step === 2 && (
                <div>
                  <h2 className="text-xl font-bold mb-6 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                    <FiCreditCard style={{ color: 'var(--primary)' }} /> Payment Method
                  </h2>
                  <div className="space-y-3 mb-5">
                    {[
                      { id: 'upi', label: 'UPI / GPay / PhonePe', icon: '📱' },
                      { id: 'card', label: 'Credit / Debit Card', icon: '💳' },
                      { id: 'netbanking', label: 'Net Banking', icon: '🏦' },
                      { id: 'cod', label: 'Cash on Delivery', icon: '💵' },
                    ].map((m) => (
                      <motion.label key={m.id} whileHover={{ scale: 1.01 }}
                        className="flex items-center gap-4 p-4 rounded-2xl cursor-pointer transition-all"
                        style={{
                          border: paymentMethod === m.id ? '2px solid var(--primary)' : '1px solid var(--border)',
                          background: paymentMethod === m.id ? 'var(--primary)11' : 'var(--card)',
                        }}>
                        <input type="radio" name="payment" value={m.id} checked={paymentMethod === m.id}
                          onChange={() => setPaymentMethod(m.id)} className="accent-purple-500" />
                        <span className="text-2xl">{m.icon}</span>
                        <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>{m.label}</span>
                      </motion.label>
                    ))}
                  </div>
                  {paymentMethod === 'upi' && (
                    <div>
                      <label className="block text-xs font-semibold mb-1.5" style={{ color: 'var(--text-secondary)' }}>UPI ID</label>
                      <input value={upiId} onChange={(e) => setUpiId(e.target.value)}
                        placeholder="yourname@upi"
                        className="w-full px-4 py-3 rounded-xl text-sm glass input-neon"
                        style={{ color: 'var(--text-primary)', border: '1px solid var(--border)' }} />
                    </div>
                  )}
                </div>
              )}

              {/* STEP 3: Review */}
              {step === 3 && (
                <div>
                  <h2 className="text-xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>Review Order</h2>
                  <div className="space-y-3 mb-6">
                    {cart.map((item) => (
                      <div key={item.id} className="flex items-center gap-3 p-3 rounded-xl" style={{ border: '1px solid var(--border)' }}>
                        <img src={item.image} alt={item.title} className="w-12 h-12 rounded-lg object-cover" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold truncate" style={{ color: 'var(--text-primary)' }}>{item.title}</p>
                          <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>Qty: {item.qty}</p>
                        </div>
                        <span className="font-bold text-sm gradient-text">₹{(item.price * item.qty).toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                  <div className="p-4 rounded-xl" style={{ background: 'var(--primary)11', border: '1px solid var(--primary)' }}>
                    <p className="text-sm font-bold mb-1" style={{ color: 'var(--primary)' }}>Delivery to:</p>
                    <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                      {address.flat}, {address.area}, {address.city} — {address.pincode}
                    </p>
                  </div>
                </div>
              )}

              {/* Nav buttons */}
              <div className="flex gap-3 mt-8">
                {step > 0 && (
                  <button onClick={() => setStep(s => s - 1)}
                    className="px-6 py-3 rounded-2xl font-semibold text-sm"
                    style={{ color: 'var(--text-primary)', border: '1px solid var(--border)' }}>
                    Back
                  </button>
                )}
                {step < 3 ? (
                  <motion.button whileHover={{ scale: stepValid() ? 1.02 : 1 }} whileTap={{ scale: 0.98 }}
                    onClick={() => stepValid() && setStep(s => s + 1)}
                    className="flex-1 py-3 rounded-2xl font-bold text-white flex items-center justify-center gap-2"
                    style={{
                      background: stepValid() ? 'linear-gradient(135deg, var(--primary), var(--secondary))' : 'var(--border)',
                      opacity: stepValid() ? 1 : 0.6,
                    }}>
                    Continue <FiChevronRight />
                  </motion.button>
                ) : (
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handlePlaceOrder}
                    disabled={placing}
                    className="flex-1 py-3 rounded-2xl font-bold text-white flex items-center justify-center gap-2"
                    style={{ background: 'linear-gradient(135deg, var(--accent), #dc2626)' }}
                  >
                    {placing ? (
                      <><motion.span animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.6 }}>⟳</motion.span> Placing Order...</>
                    ) : (
                      <><HiLightningBolt /> Place Order — ₹{total.toLocaleString()}</>
                    )}
                  </motion.button>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Order summary sidebar */}
        <div className="lg:w-72 flex-shrink-0">
          <div className="rounded-2xl p-5 sticky top-24" style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
            <h3 className="font-bold mb-4" style={{ color: 'var(--text-primary)' }}>Order Total</h3>
            <div className="space-y-2 text-sm mb-4">
              <div className="flex justify-between">
                <span style={{ color: 'var(--text-secondary)' }}>Items ({cart.reduce((a, i) => a + i.qty, 0)})</span>
                <span style={{ color: 'var(--text-primary)' }}>₹{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: 'var(--text-secondary)' }}>Delivery</span>
                <span style={{ color: deliveryFee === 0 ? '#22C55E' : 'var(--text-primary)' }}>
                  {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                </span>
              </div>
            </div>
            <div className="border-t pt-4" style={{ borderColor: 'var(--border)' }}>
              <div className="flex justify-between font-black">
                <span style={{ color: 'var(--text-primary)' }}>Total</span>
                <span className="gradient-text text-xl">₹{total.toLocaleString()}</span>
              </div>
            </div>
            <div className="mt-4 p-3 rounded-xl text-xs text-center" style={{ background: '#22C55E11', color: '#22C55E' }}>
              🔒 Payments are 100% secure & encrypted
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
