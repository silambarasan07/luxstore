import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// ─── Store ─────────────────────────────────────────────────────────────────
export const useStore = create(
  persist(
    (set, get) => ({
      // Theme
      theme: 'dark',
      toggleTheme: () =>
        set((s) => {
          const next = s.theme === 'dark' ? 'light' : 'dark'
          document.documentElement.setAttribute('data-theme', next)
          return { theme: next }
        }),

      // Cart
      cart: [],
      addToCart: (product) =>
        set((s) => {
          const existing = s.cart.find((i) => i.id === product.id)
          if (existing) {
            return { cart: s.cart.map((i) => i.id === product.id ? { ...i, qty: i.qty + 1 } : i) }
          }
          return { cart: [...s.cart, { ...product, qty: 1 }] }
        }),
      removeFromCart: (id) => set((s) => ({ cart: s.cart.filter((i) => i.id !== id) })),
      updateQty: (id, qty) =>
        set((s) => ({
          cart: qty <= 0 ? s.cart.filter((i) => i.id !== id) : s.cart.map((i) => i.id === id ? { ...i, qty } : i),
        })),
      clearCart: () => set({ cart: [] }),
      cartTotal: () => get().cart.reduce((acc, i) => acc + i.price * i.qty, 0),
      cartCount: () => get().cart.reduce((acc, i) => acc + i.qty, 0),

      // Wishlist
      wishlist: [],
      toggleWishlist: (product) =>
        set((s) => {
          const exists = s.wishlist.find((i) => i.id === product.id)
          return { wishlist: exists ? s.wishlist.filter((i) => i.id !== product.id) : [...s.wishlist, product] }
        }),
      isWishlisted: (id) => get().wishlist.some((i) => i.id === id),
      // use wishlist array directly in components: wishlist.some(i => i.id === id)

      // User
      user: null,
      setUser: (user) => set({ user }),
      logout: () => set({ user: null }),

      // Search
      searchQuery: '',
      setSearchQuery: (q) => set({ searchQuery: q }),

      // Toast
      toasts: [],
      addToast: (msg, type = 'success') => {
        const id = Date.now()
        set((s) => ({ toasts: [...s.toasts, { id, msg, type }] }))
        setTimeout(() => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })), 3500)
      },

      // Orders
      orders: [],
      addOrder: (order) => set((s) => ({ orders: [{ ...order, id: Date.now(), date: new Date().toISOString() }, ...s.orders] })),
    }),
    { name: 'luxstore' }
  )
)
