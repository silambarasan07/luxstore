import { useParams } from 'react-router-dom'
import { products, categories } from '../data/products'
import ProductCard from '../components/ProductCard'
import { motion } from 'framer-motion'

export default function CategoryPage() {
  const { id } = useParams()
  const cat = categories.find(c => c.id === id)
  const catProducts = products.filter(p => p.category === id)

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      {/* Header */}
      <div className="relative rounded-3xl overflow-hidden mb-12 p-12"
        style={{ background: `linear-gradient(135deg, ${cat?.color || 'var(--primary)'}33, var(--card))`, border: '1px solid var(--border)' }}>
        <div className="text-6xl mb-3">{cat?.icon || '🛍️'}</div>
        <h1 className="text-4xl font-black mb-2" style={{ color: 'var(--text-primary)' }}>{cat?.label || id} Collection</h1>
        <p style={{ color: 'var(--text-secondary)' }}>{catProducts.length} products available</p>
      </div>

      {catProducts.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-6xl mb-4">🔍</div>
          <h2 className="text-2xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>No products in this category yet</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Check back soon for new arrivals!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {catProducts.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
      )}
    </div>
  )
}
