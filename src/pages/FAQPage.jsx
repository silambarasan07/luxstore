import { motion } from 'framer-motion'
import { useState } from 'react'
import { FiPlus, FiMinus } from 'react-icons/fi'

const faqs = [
  { q: "How long does delivery take?", a: "Standard delivery takes 2-5 business days. Express delivery is available for next-day delivery in most cities." },
  { q: "What is your return policy?", a: "We offer a 30-day hassle-free return policy. Items must be in original condition with tags attached." },
  { q: "Are my payments secure?", a: "Yes! All payments are encrypted with 256-bit SSL. We support UPI, cards, net banking, and COD." },
  { q: "Can I track my order?", a: "Yes, you'll receive a tracking link via SMS and email once your order is dispatched." },
  { q: "Do you offer free shipping?", a: "Yes! Free shipping on all orders above ₹999. Express delivery is ₹149 extra." },
  { q: "How do I apply a coupon?", a: "Add items to cart, go to cart page, enter your coupon code in the coupon box and click Apply." },
  { q: "Are products authentic?", a: "100% authentic products from verified sellers and official brand partners." },
  { q: "How do I contact support?", a: "Chat with us live, email hello@luxstore.in, or call +91 800 123 4567 (Mon-Sat, 9AM-8PM)." },
]

export default function FAQPage() {
  const [open, setOpen] = useState(null)

  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <p className="text-sm font-semibold gradient-text mb-2">Support Center</p>
        <h1 className="text-4xl font-black mb-3" style={{ color: 'var(--text-primary)' }}>Frequently Asked Questions</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Find quick answers to common questions</p>
      </div>

      <div className="space-y-3">
        {faqs.map((faq, i) => (
          <motion.div key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="rounded-2xl overflow-hidden"
            style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full flex items-center justify-between p-5 text-left font-semibold"
              style={{ color: 'var(--text-primary)' }}>
              <span>{faq.q}</span>
              <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ml-3"
                style={{ background: open === i ? 'var(--primary)' : 'var(--primary)22' }}>
                {open === i
                  ? <FiMinus size={14} className="text-white" />
                  : <FiPlus size={14} style={{ color: 'var(--primary)' }} />
                }
              </div>
            </button>
            <motion.div
              initial={false}
              animate={{ height: open === i ? 'auto' : 0, opacity: open === i ? 1 : 0 }}
              className="overflow-hidden">
              <p className="px-5 pb-5 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{faq.a}</p>
            </motion.div>
          </motion.div>
        ))}
      </div>

      <div className="text-center mt-12 p-8 rounded-3xl"
        style={{ background: 'linear-gradient(135deg, var(--primary)22, var(--secondary)22)', border: '1px solid var(--border)' }}>
        <h3 className="font-bold text-lg mb-2" style={{ color: 'var(--text-primary)' }}>Still have questions?</h3>
        <p className="mb-5" style={{ color: 'var(--text-secondary)' }}>Our support team is here for you</p>
        <a href="/contact">
          <button className="px-6 py-3 rounded-xl text-white font-semibold"
            style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))' }}>
            Contact Support
          </button>
        </a>
      </div>
    </div>
  )
}
