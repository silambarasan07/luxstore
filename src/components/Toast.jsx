import { AnimatePresence, motion } from 'framer-motion'
import { useStore } from '../store/useStore'
import { FiCheck, FiInfo, FiAlertCircle, FiX } from 'react-icons/fi'

const icons = {
  success: <FiCheck className="text-green-400" />,
  error: <FiAlertCircle className="text-red-400" />,
  info: <FiInfo className="text-blue-400" />,
  warning: <FiAlertCircle className="text-yellow-400" />,
}

export default function ToastContainer() {
  const { toasts } = useStore()

  return (
    <div className="fixed z-[9999] flex flex-col gap-2 pointer-events-none"
      style={{
        top: 'auto',
        bottom: '5.5rem',
        right: '1rem',
        left: '1rem',
        maxWidth: '24rem',
        margin: '0 auto auto auto',
      }}>
      {/* On md+ screens, show top-right */}
      <style>{`@media(min-width:768px){.toast-wrap{bottom:auto;top:5rem;left:auto;right:1rem;max-width:24rem;}}`}</style>
      <div className="toast-wrap fixed right-4 bottom-20 md:bottom-auto md:top-20 z-[9999] flex flex-col gap-2 pointer-events-none" style={{ maxWidth: '22rem', width: 'calc(100vw - 2rem)' }}>
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              className="flex items-center gap-3 px-4 py-3 rounded-2xl shadow-xl pointer-events-auto"
              style={{
                background: 'var(--card)',
                border: '1px solid var(--border)',
                boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
                backdropFilter: 'blur(20px)',
              }}
            >
              <div className="text-base flex-shrink-0">{icons[t.type] || icons.success}</div>
              <p className="text-sm font-medium leading-snug flex-1" style={{ color: 'var(--text-primary)', lineHeight: 1.4 }}>{t.msg}</p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}
