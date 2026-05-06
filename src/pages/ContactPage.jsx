import { motion } from 'framer-motion'
import { useState } from 'react'
import { FiMail, FiPhone, FiMapPin, FiSend, FiMessageSquare } from 'react-icons/fi'
import { useStore } from '../store/useStore'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)
  const { addToast } = useStore()

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    addToast('✅ Message sent! We\'ll reply within 24 hours.')
    setForm({ name: '', email: '', subject: '', message: '' })
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="text-center mb-14">
        <p className="text-sm font-semibold gradient-text mb-2">Get in Touch</p>
        <h1 className="text-5xl font-black mb-3" style={{ color: 'var(--text-primary)' }}>Contact Us</h1>
        <p style={{ color: 'var(--text-secondary)' }}>We'd love to hear from you. Our team is here 24/7.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Contact info */}
        <div className="space-y-5">
          {[
            { icon: <FiMail />, title: "Email Us", val: "hello@luxstore.in", sub: "We reply within 24 hours", color: 'var(--primary)' },
            { icon: <FiPhone />, title: "Call Us", val: "+91 800 123 4567", sub: "Mon-Sat, 9AM to 8PM IST", color: 'var(--secondary)' },
            { icon: <FiMapPin />, title: "Visit Us", val: "Mumbai, Maharashtra", sub: "India 400001", color: 'var(--accent)' },
          ].map((c, i) => (
            <motion.div key={c.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex gap-4 p-5 rounded-2xl"
              style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 text-white"
                style={{ background: `linear-gradient(135deg, ${c.color}, ${c.color}88)` }}>
                {c.icon}
              </div>
              <div>
                <p className="font-bold text-sm mb-1" style={{ color: 'var(--text-primary)' }}>{c.title}</p>
                <p className="font-semibold" style={{ color: c.color }}>{c.val}</p>
                <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{c.sub}</p>
              </div>
            </motion.div>
          ))}

          {/* Live chat */}
          <div className="p-5 rounded-2xl text-center"
            style={{ background: 'linear-gradient(135deg, var(--primary)22, var(--secondary)22)', border: '1px solid var(--border)' }}>
            <FiMessageSquare className="text-3xl mx-auto mb-2" style={{ color: 'var(--primary)' }} />
            <p className="font-bold mb-1" style={{ color: 'var(--text-primary)' }}>Live Chat</p>
            <p className="text-xs mb-3" style={{ color: 'var(--text-secondary)' }}>Chat with our support team instantly</p>
            <button className="px-5 py-2 rounded-xl text-sm font-semibold text-white"
              style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))' }}>
              Start Chat
            </button>
          </div>
        </div>

        {/* Contact form */}
        <div className="lg:col-span-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-3xl"
            style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
          >
            <h2 className="text-xl font-bold mb-6" style={{ color: 'var(--text-primary)' }}>Send a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold mb-1.5" style={{ color: 'var(--text-secondary)' }}>Your Name</label>
                  <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-xl text-sm glass input-neon"
                    style={{ color: 'var(--text-primary)', border: '1px solid var(--border)' }} />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1.5" style={{ color: 'var(--text-secondary)' }}>Email Address</label>
                  <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 rounded-xl text-sm glass input-neon"
                    style={{ color: 'var(--text-primary)', border: '1px solid var(--border)' }} />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1.5" style={{ color: 'var(--text-secondary)' }}>Subject</label>
                <input value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} required
                  placeholder="How can we help?"
                  className="w-full px-4 py-3 rounded-xl text-sm glass input-neon"
                  style={{ color: 'var(--text-primary)', border: '1px solid var(--border)' }} />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1.5" style={{ color: 'var(--text-secondary)' }}>Message</label>
                <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required
                  placeholder="Tell us more..." rows={5}
                  className="w-full px-4 py-3 rounded-xl text-sm glass input-neon resize-none"
                  style={{ color: 'var(--text-primary)', border: '1px solid var(--border)' }} />
              </div>
              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full py-3.5 rounded-2xl font-bold text-white flex items-center justify-center gap-2"
                style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))' }}>
                <FiSend /> {sent ? '✅ Sent!' : 'Send Message'}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
