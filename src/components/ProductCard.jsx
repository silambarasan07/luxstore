import { motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { FiHeart, FiShoppingCart, FiStar, FiEye } from 'react-icons/fi'
import { useStore } from '../store/useStore'
import { useState } from 'react'

export default function ProductCard({ product, index = 0 }) {
  const { addToCart, toggleWishlist, wishlist, addToast } = useStore()
  const [hovered, setHovered] = useState(false)
  const [adding, setAdding] = useState(false)
  const navigate = useNavigate()
  const wished = wishlist.some(i => i.id === product.id)

  const handleAddToCart = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setAdding(true)
    addToCart(product)
    addToast(`🛒 ${product.title.slice(0, 22)}... added to cart!`)
    setTimeout(() => setAdding(false), 1000)
  }

  const handleWishlist = (e) => {
    e.preventDefault()
    e.stopPropagation()
    toggleWishlist(product)
    addToast(wished ? '💔 Removed from wishlist' : '❤️ Added to wishlist!', wished ? 'info' : 'success')
  }

  const stars = Math.round(product.rating)

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.4) }}
      whileHover={{ y: -6 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="relative rounded-2xl overflow-hidden cursor-pointer group flex flex-col"
      style={{
        background: 'var(--card)',
        border: '1px solid var(--border)',
        boxShadow: hovered ? '0 20px 50px var(--glow)' : '0 2px 12px rgba(0,0,0,0.06)',
        transition: 'box-shadow 0.3s ease',
      }}
      onClick={() => navigate(`/product/${product.id}`)}
    >
      {/* Discount badge */}
      {product.discount > 0 && (
        <div className="absolute top-2.5 left-2.5 z-10 px-2 py-0.5 rounded-lg text-white text-[11px] font-bold"
          style={{ background: 'linear-gradient(135deg, var(--accent), #dc2626)' }}>
          -{product.discount}%
        </div>
      )}

      {/* Tag badge */}
      {product.tag && (
        <div className="absolute top-2.5 z-10 px-2 py-0.5 rounded-lg text-white text-[11px] font-semibold"
          style={{
            background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
            right: product.discount > 0 ? '2.5rem' : '2.5rem'
          }}>
          {product.tag}
        </div>
      )}

      {/* Wishlist button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={handleWishlist}
        className="absolute top-2.5 right-2.5 z-10 w-8 h-8 rounded-xl flex items-center justify-center glass"
        style={{
          border: '1px solid var(--border)',
          color: wished ? 'var(--accent)' : 'var(--text-secondary)',
        }}
      >
        <FiHeart size={14} fill={wished ? 'currentColor' : 'none'} />
      </motion.button>

      {/* Product image */}
      <div className="relative overflow-hidden img-zoom flex-shrink-0"
        style={{
          height: 'clamp(160px, 20vw, 220px)',
          background: 'linear-gradient(135deg, rgba(124,58,237,0.05), rgba(6,182,212,0.05))'
        }}>
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-cover"
          loading="lazy"
        />

        {/* Quick action overlay — desktop hover only */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: hovered ? 1 : 0 }}
          className="absolute inset-0 items-center justify-center gap-2 hidden sm:flex"
          style={{ background: 'rgba(0,0,0,0.35)', backdropFilter: 'blur(4px)' }}
        >
          <motion.button
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: hovered ? 0 : 20, opacity: hovered ? 1 : 0 }}
            transition={{ delay: 0.05 }}
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); navigate(`/product/${product.id}`) }}
            className="p-2.5 rounded-xl bg-white/20 backdrop-blur-sm border border-white/30 text-white"
          >
            <FiEye size={16} />
          </motion.button>
          <motion.button
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: hovered ? 0 : 20, opacity: hovered ? 1 : 0 }}
            transition={{ delay: 0.1 }}
            onClick={handleAddToCart}
            className="px-3 py-2 rounded-xl text-white text-xs font-semibold flex items-center gap-1.5"
            style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))' }}>
            {adding
              ? <motion.span animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.5 }}>⟳</motion.span>
              : <FiShoppingCart size={14} />}
            {adding ? 'Adding...' : 'Add'}
          </motion.button>
        </motion.div>
      </div>

      {/* Product info */}
      <div className="p-3 sm:p-4 flex flex-col flex-1">
        <p className="text-[11px] sm:text-xs font-semibold mb-1 uppercase tracking-wide"
          style={{ color: 'var(--primary)' }}>
          {product.brand}
        </p>
        <h3 className="font-semibold text-sm leading-snug mb-2 line-clamp-2"
          style={{ color: 'var(--text-primary)', lineHeight: '1.35' }}>
          {product.title}
        </h3>

        {/* Stars */}
        <div className="flex items-center gap-1.5 mb-3">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <FiStar key={i} size={11}
                fill={i < stars ? '#FBBF24' : 'none'}
                style={{ color: i < stars ? '#FBBF24' : 'var(--text-secondary)' }}
              />
            ))}
          </div>
          <span className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>
            {product.rating} ({product.reviews > 999 ? `${(product.reviews/1000).toFixed(1)}k` : product.reviews})
          </span>
        </div>

        {/* Price row */}
        <div className="flex items-baseline gap-2 mb-3 mt-auto">
          <span className="text-base sm:text-lg font-bold gradient-text">
            ₹{product.price.toLocaleString()}
          </span>
          {product.originalPrice && (
            <span className="text-xs line-through" style={{ color: 'var(--text-secondary)' }}>
              ₹{product.originalPrice.toLocaleString()}
            </span>
          )}
        </div>

        {/* Add to cart button — always visible */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleAddToCart}
          className="w-full py-2 sm:py-2.5 rounded-xl text-white text-xs sm:text-sm font-semibold ripple"
          style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))' }}
        >
          <span>{adding ? '✓ Added!' : 'Add to Cart'}</span>
        </motion.button>
      </div>
    </motion.div>
  )
}
