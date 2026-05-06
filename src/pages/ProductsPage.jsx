import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiFilter, FiGrid, FiList, FiX, FiChevronDown, FiSearch, FiStar } from 'react-icons/fi'
import ProductCard from '../components/ProductCard'
import { products, categories, brands } from '../data/products'
import { useSearchParams } from 'react-router-dom'

const SORT_OPTIONS = [
  { label: "Relevance", value: "relevance" },
  { label: "Price: Low to High", value: "price_asc" },
  { label: "Price: High to Low", value: "price_desc" },
  { label: "Rating", value: "rating" },
  { label: "Newest", value: "new" },
  { label: "Discount", value: "discount" },
]

export default function ProductsPage() {
  const [searchParams] = useSearchParams()
  const searchQ = searchParams.get('search') || ''
  const filterParam = searchParams.get('filter') || ''

  const [view, setView] = useState('grid')
  const [filterOpen, setFilterOpen] = useState(false)
  const [selectedCats, setSelectedCats] = useState([])
  const [selectedBrands, setSelectedBrands] = useState([])
  const [priceRange, setPriceRange] = useState([0, 250000])
  const [minRating, setMinRating] = useState(0)
  const [sortBy, setSortBy] = useState('relevance')
  const [search, setSearch] = useState(searchQ)
  const [inStockOnly, setInStockOnly] = useState(false)

  const toggleArr = (arr, setArr, val) =>
    setArr(arr.includes(val) ? arr.filter(v => v !== val) : [...arr, val])

  const filtered = useMemo(() => {
    let res = [...products]
    if (search) res = res.filter(p => p.title.toLowerCase().includes(search.toLowerCase()) || p.brand.toLowerCase().includes(search.toLowerCase()))
    if (filterParam === 'new') res = res.filter(p => p.isNew)
    if (filterParam === 'bestseller') res = res.filter(p => p.tag === 'Bestseller' || p.tag === 'Trending')
    if (selectedCats.length) res = res.filter(p => selectedCats.includes(p.category))
    if (selectedBrands.length) res = res.filter(p => selectedBrands.includes(p.brand))
    if (inStockOnly) res = res.filter(p => p.inStock)
    res = res.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1])
    res = res.filter(p => p.rating >= minRating)
    switch (sortBy) {
      case 'price_asc': res.sort((a, b) => a.price - b.price); break
      case 'price_desc': res.sort((a, b) => b.price - a.price); break
      case 'rating': res.sort((a, b) => b.rating - a.rating); break
      case 'new': res.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)); break
      case 'discount': res.sort((a, b) => b.discount - a.discount); break
    }
    return res
  }, [search, filterParam, selectedCats, selectedBrands, inStockOnly, priceRange, minRating, sortBy])

  const clearFilters = () => {
    setSelectedCats([]); setSelectedBrands([]); setPriceRange([0, 250000])
    setMinRating(0); setInStockOnly(false); setSearch('')
  }
  const hasFilters = selectedCats.length || selectedBrands.length || minRating > 0 || inStockOnly || search

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 sm:py-10">
      {/* Page header */}
      <div className="mb-6 sm:mb-8 text-center sm:text-left">
        <h1 className="text-3xl sm:text-4xl font-black mb-1 sm:mb-2" style={{ color: 'var(--text-primary)' }}>All Products</h1>
        <p className="text-sm sm:text-base" style={{ color: 'var(--text-secondary)' }}>{filtered.length} products found</p>
      </div>

      {/* Search + sort bar */}
      <div className="flex flex-col sm:flex-row flex-wrap gap-3 mb-6">
        <div className="relative flex-1 min-w-0 sm:min-w-64">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-secondary)' }} />
          <input value={search} onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm glass input-neon"
            style={{ color: 'var(--text-primary)', border: '1px solid var(--border)' }} />
        </div>

        <div className="flex flex-wrap gap-2 sm:gap-3">
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}
            className="flex-1 sm:flex-none px-3 sm:px-4 py-2.5 rounded-xl text-xs sm:text-sm glass"
            style={{ color: 'var(--text-primary)', border: '1px solid var(--border)', background: 'var(--card)' }}>
            {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>

          <button onClick={() => setFilterOpen(!filterOpen)}
            className="flex-1 sm:flex-none flex justify-center items-center gap-2 px-3 sm:px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold"
            style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))', color: 'white' }}>
            <FiFilter /> Filters {hasFilters ? `(${(selectedCats.length + selectedBrands.length + (minRating > 0 ? 1 : 0) + (inStockOnly ? 1 : 0))})` : ''}
          </button>
        </div>

        <div className="flex gap-2">
          {['grid', 'list'].map((v) => (
            <button key={v} onClick={() => setView(v)}
              className="p-2.5 rounded-xl transition-all"
              style={{
                background: view === v ? 'var(--primary)' : 'var(--card)',
                color: view === v ? 'white' : 'var(--text-secondary)',
                border: '1px solid var(--border)',
              }}>
              {v === 'grid' ? <FiGrid /> : <FiList />}
            </button>
          ))}
        </div>

        {hasFilters && (
          <button onClick={clearFilters}
            className="flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold"
            style={{ color: 'var(--accent)', border: '1px solid var(--accent)' }}>
            <FiX size={12} /> Clear All
          </button>
        )}
      </div>

      <div className="flex flex-col md:flex-row gap-6 relative">
        {/* Sidebar filter */}
        <AnimatePresence>
          {filterOpen && (
            <motion.aside
              initial={{ opacity: 0, x: -20, height: 0 }}
              animate={{ opacity: 1, x: 0, height: 'auto' }}
              exit={{ opacity: 0, x: -20, height: 0 }}
              className="w-full md:w-64 lg:w-72 flex-shrink-0 rounded-2xl p-5 md:sticky md:top-24 z-20 overflow-hidden"
              style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
            >
              <div className="flex items-center justify-between mb-5">
                <h3 className="font-bold" style={{ color: 'var(--text-primary)' }}>Filters</h3>
                <button onClick={() => setFilterOpen(false)} style={{ color: 'var(--text-secondary)' }}><FiX /></button>
              </div>

              {/* Categories */}
              <div className="mb-6">
                <p className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: 'var(--text-secondary)' }}>Category</p>
                {categories.map((c) => (
                  <label key={c.id} className="flex items-center gap-2 py-1.5 cursor-pointer group">
                    <input type="checkbox" checked={selectedCats.includes(c.id)}
                      onChange={() => toggleArr(selectedCats, setSelectedCats, c.id)}
                      className="accent-purple-500 w-4 h-4" />
                    <span className="text-sm group-hover:text-purple-400 transition-colors" style={{ color: 'var(--text-primary)' }}>
                      {c.icon} {c.label}
                    </span>
                  </label>
                ))}
              </div>

              {/* Brands */}
              <div className="mb-6">
                <p className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: 'var(--text-secondary)' }}>Brand</p>
                {brands.slice(0, 8).map((b) => (
                  <label key={b} className="flex items-center gap-2 py-1.5 cursor-pointer group">
                    <input type="checkbox" checked={selectedBrands.includes(b)}
                      onChange={() => toggleArr(selectedBrands, setSelectedBrands, b)}
                      className="accent-purple-500 w-4 h-4" />
                    <span className="text-sm" style={{ color: 'var(--text-primary)' }}>{b}</span>
                  </label>
                ))}
              </div>

              {/* Price */}
              <div className="mb-6">
                <p className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: 'var(--text-secondary)' }}>Price Range</p>
                <input type="range" min={0} max={250000} value={priceRange[1]}
                  onChange={(e) => setPriceRange([0, Number(e.target.value)])}
                  className="w-full accent-purple-500" />
                <div className="flex justify-between text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>
                  <span>₹0</span><span>₹{priceRange[1].toLocaleString()}</span>
                </div>
              </div>

              {/* Rating */}
              <div className="mb-6">
                <p className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: 'var(--text-secondary)' }}>Min Rating</p>
                {[4, 3, 2, 1].map((r) => (
                  <label key={r} className="flex items-center gap-2 py-1.5 cursor-pointer">
                    <input type="radio" name="rating" checked={minRating === r}
                      onChange={() => setMinRating(r)} className="accent-purple-500" />
                    <div className="flex">
                      {[...Array(r)].map((_, i) => (
                        <FiStar key={i} fill="#FBBF24" size={12} style={{ color: '#FBBF24' }} />
                      ))}
                      {[...Array(5 - r)].map((_, i) => (
                        <FiStar key={i} size={12} style={{ color: 'var(--text-secondary)' }} />
                      ))}
                    </div>
                    <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>& above</span>
                  </label>
                ))}
              </div>

              {/* In stock */}
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={inStockOnly} onChange={(e) => setInStockOnly(e.target.checked)} className="accent-purple-500" />
                <span className="text-sm" style={{ color: 'var(--text-primary)' }}>In Stock Only</span>
              </label>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Products grid */}
        <div className="flex-1 min-w-0">
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>No products found</h3>
              <p style={{ color: 'var(--text-secondary)' }}>Try adjusting your filters or search terms</p>
            </div>
          ) : (
            <div className={view === 'grid'
              ? 'grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-5'
              : 'flex flex-col gap-4'}>
              <AnimatePresence mode="popLayout">
                {filtered.map((p, i) => (
                  view === 'grid'
                    ? <ProductCard key={p.id} product={p} index={i} />
                    : (
                      <motion.div key={p.id}
                        initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }} transition={{ delay: i * 0.04 }}
                        className="flex gap-4 rounded-2xl p-4 cursor-pointer"
                        style={{ background: 'var(--card)', border: '1px solid var(--border)' }}
                        onClick={() => window.location.href = `/product/${p.id}`}
                      >
                        <img src={p.image} alt={p.title} className="w-24 h-24 rounded-xl object-cover flex-shrink-0" />
                        <div className="flex-1">
                          <p className="text-xs font-semibold mb-1" style={{ color: 'var(--primary)' }}>{p.brand}</p>
                          <h3 className="font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>{p.title}</h3>
                          <p className="text-xs mb-2 line-clamp-1" style={{ color: 'var(--text-secondary)' }}>{p.description}</p>
                          <div className="flex items-center justify-between">
                            <span className="text-lg font-bold gradient-text">₹{p.price.toLocaleString()}</span>
                            <span className="text-xs px-2 py-1 rounded-lg" style={{ color: 'var(--accent)', background: 'var(--accent)22' }}>{p.discount}% off</span>
                          </div>
                        </div>
                      </motion.div>
                    )
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
