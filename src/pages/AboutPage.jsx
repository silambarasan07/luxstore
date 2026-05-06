import { motion } from 'framer-motion'
import { FiUsers, FiPackage, FiStar, FiGlobe } from 'react-icons/fi'

const team = [
  { name: "Aryan Sharma", role: "CEO & Founder", emoji: "👨‍💼" },
  { name: "Priya Nair", role: "Head of Design", emoji: "👩‍🎨" },
  { name: "Rahul Mehta", role: "Lead Engineer", emoji: "👨‍💻" },
  { name: "Sanya Kapoor", role: "Marketing Lead", emoji: "👩‍💼" },
]

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <div className="relative py-24 px-4 overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #1a0533, #0c1445, #0F172A)' }}>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm font-semibold gradient-text mb-3">Our Story</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
            className="text-5xl lg:text-6xl font-black text-white mb-5">
            Redefining Luxury<br />E-Commerce
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
            className="text-lg text-white/60 max-w-2xl mx-auto">
            LuxStore was born from a vision to make premium products accessible to everyone — with the experience of shopping at a world-class boutique, from the comfort of your home.
          </motion.p>
        </div>
      </div>

      {/* Stats */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: <FiUsers />, val: "50K+", label: "Happy Customers", color: 'var(--primary)' },
            { icon: <FiPackage />, val: "10K+", label: "Premium Products", color: 'var(--secondary)' },
            { icon: <FiStar />, val: "4.9★", label: "Average Rating", color: '#F59E0B' },
            { icon: <FiGlobe />, val: "20+", label: "Cities Served", color: 'var(--accent)' },
          ].map((s) => (
            <motion.div key={s.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="text-center p-6 rounded-2xl"
              style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
              <div className="text-3xl mb-2 flex justify-center" style={{ color: s.color }}>{s.icon}</div>
              <p className="text-3xl font-black mb-1" style={{ color: s.color }}>{s.val}</p>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Mission */}
      <div className="py-16 px-4" style={{ background: 'var(--card)' }}>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-black mb-5 gradient-text">Our Mission</h2>
          <p className="text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            We believe that every person deserves access to premium, authentic products — delivered with the care, speed, and elegance of a luxury experience. LuxStore bridges the gap between top brands and customers across India.
          </p>
        </div>
      </div>

      {/* Team */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-black" style={{ color: 'var(--text-primary)' }}>Meet Our Team</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {team.map((m, i) => (
            <motion.div key={m.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="text-center p-6 rounded-2xl"
              style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
              <div className="text-5xl mb-4">{m.emoji}</div>
              <h3 className="font-bold" style={{ color: 'var(--text-primary)' }}>{m.name}</h3>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{m.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
