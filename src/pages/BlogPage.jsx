import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'

const posts = [
  {
    id: 1, title: "Top 10 Fashion Trends for 2026", category: "Fashion",
    image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=500&q=80",
    date: "May 4, 2026", readTime: "5 min read",
    excerpt: "From elevated basics to bold maximalism, here are the trends defining fashion this year.",
  },
  {
    id: 2, title: "Best Smartphones Under ₹30,000", category: "Technology",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&q=80",
    date: "May 2, 2026", readTime: "7 min read",
    excerpt: "Premium performance doesn't always mean premium prices. Our curated list of the best budget flagships.",
  },
  {
    id: 3, title: "How to Style Your Living Room on a Budget", category: "Home Decor",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500&q=80",
    date: "Apr 30, 2026", readTime: "4 min read",
    excerpt: "Transform your space without breaking the bank with these expert interior design tips.",
  },
  {
    id: 4, title: "Complete Guide to Skincare in Summer", category: "Beauty",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500&q=80",
    date: "Apr 28, 2026", readTime: "6 min read",
    excerpt: "Keep your skin glowing through the heat with our expert-recommended summer skincare routine.",
  },
  {
    id: 5, title: "The Rise of Sneaker Culture in India", category: "Footwear",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80",
    date: "Apr 25, 2026", readTime: "5 min read",
    excerpt: "How streetwear and sneaker culture has taken India by storm — and what's next.",
  },
  {
    id: 6, title: "Jewelry Trends: Less is More", category: "Jewelry",
    image: "https://images.unsplash.com/photo-1573408301185-9519f94816b5?w=500&q=80",
    date: "Apr 22, 2026", readTime: "4 min read",
    excerpt: "Minimalist jewelry is having a major moment. Here's how to build your perfect stack.",
  },
]

export default function BlogPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <p className="text-sm font-semibold gradient-text mb-2">Insights & Inspiration</p>
        <h1 className="text-5xl font-black" style={{ color: 'var(--text-primary)' }}>LuxStore Blog</h1>
        <p className="mt-3" style={{ color: 'var(--text-secondary)' }}>Trends, tips, and stories from the world of luxury lifestyle</p>
      </div>

      {/* Featured post */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12 rounded-3xl overflow-hidden"
        style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
        <img src={posts[0].image} alt={posts[0].title} className="w-full h-72 lg:h-auto object-cover" />
        <div className="p-8 flex flex-col justify-center">
          <span className="text-xs font-bold px-3 py-1 rounded-full mb-4 inline-block w-fit"
            style={{ background: 'var(--primary)22', color: 'var(--primary)' }}>{posts[0].category}</span>
          <h2 className="text-3xl font-black mb-4" style={{ color: 'var(--text-primary)' }}>{posts[0].title}</h2>
          <p className="mb-4 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{posts[0].excerpt}</p>
          <div className="flex items-center justify-between">
            <div className="text-xs" style={{ color: 'var(--text-secondary)' }}>{posts[0].date} · {posts[0].readTime}</div>
            <button className="flex items-center gap-1 text-sm font-semibold" style={{ color: 'var(--primary)' }}>
              Read More <FiArrowRight />
            </button>
          </div>
        </div>
      </motion.div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.slice(1).map((post, i) => (
          <motion.div key={post.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -6 }}
            className="rounded-2xl overflow-hidden cursor-pointer"
            style={{ background: 'var(--card)', border: '1px solid var(--border)' }}>
            <div className="h-48 overflow-hidden img-zoom">
              <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
            </div>
            <div className="p-5">
              <span className="text-xs font-bold px-2 py-1 rounded-full mb-3 inline-block"
                style={{ background: 'var(--primary)22', color: 'var(--primary)' }}>{post.category}</span>
              <h3 className="font-bold text-lg mb-2 line-clamp-2" style={{ color: 'var(--text-primary)' }}>{post.title}</h3>
              <p className="text-sm mb-4 line-clamp-2" style={{ color: 'var(--text-secondary)' }}>{post.excerpt}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>{post.date} · {post.readTime}</span>
                <button className="text-xs font-semibold flex items-center gap-1" style={{ color: 'var(--primary)' }}>
                  Read <FiArrowRight size={12} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
