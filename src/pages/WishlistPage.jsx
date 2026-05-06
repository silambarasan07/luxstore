import { motion } from 'framer-motion'
import { FiHeart, FiShoppingBag } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import { useStore } from '../store/useStore'

export default function WishlistPage() {
  const { wishlist } = useStore()

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-4xl font-black flex items-center gap-3 mb-2" style={{ color: 'var(--text-primary)' }}>
          <FiHeart style={{ color: 'var(--accent)' }} /> My Wishlist
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>{wishlist.length} {wishlist.length === 1 ? 'item' : 'items'} saved</p>
      </div>

      {wishlist.length === 0 ? (
        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
          className="text-center py-20">
          <div className="text-8xl mb-6">💔</div>
          <h2 className="text-2xl font-bold mb-3" style={{ color: 'var(--text-primary)' }}>Your wishlist is empty</h2>
          <p className="mb-8" style={{ color: 'var(--text-secondary)' }}>Save your favorite products and shop later</p>
          <Link to="/products">
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-2xl text-white font-bold flex items-center gap-2 mx-auto"
              style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))' }}>
              <FiShoppingBag /> Discover Products
            </motion.button>
          </Link>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {wishlist.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
      )}
    </div>
  )
}
