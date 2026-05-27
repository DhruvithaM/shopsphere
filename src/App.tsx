import { useMemo, useState } from 'react'
import Navbar from './components/Navbar'
import ProductCard from './components/ProductCard'
import ProductDetail from './components/ProductDetail'
import Login from './components/Login'
import Cart from './components/Cart'
import Wishlist from './components/Wishlist'
import Checkout from './components/Checkout'
import OrderSuccess from './components/OrderSuccess'
import Footer from './components/Footer'
import Toast from './components/Toast'
import products from './data/products'
import type { Product } from './data/products'
import type { Address, CartItem, Order, ToastMsg } from './types'
import { usePersistentState } from './hooks/usePersistentState'
import './styles/app.css'

type View = 'home' | 'checkout' | 'success'

function App() {
  const [user, setUser] = usePersistentState<string | null>('shopsphere.user', null)
  const [cartItems, setCartItems] = usePersistentState<CartItem[]>('shopsphere.cart', [])
  const [wishlist, setWishlist] = usePersistentState<Product[]>('shopsphere.wishlist', [])

  const [view, setView] = useState<View>('home')
  const [showCart, setShowCart] = useState(false)
  const [showWishlist, setShowWishlist] = useState(false)
  const [openProduct, setOpenProduct] = useState<Product | null>(null)
  const [order, setOrder] = useState<Order | null>(null)

  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')

  const [toasts, setToasts] = useState<ToastMsg[]>([])

  const categories = ['All', ...Array.from(new Set(products.map((p) => p.category)))]

  const pushToast = (text: string, type: ToastMsg['type'] = 'success') => {
    const id = Date.now() + Math.random()
    setToasts((t) => [...t, { id, text, type }])
    setTimeout(() => {
      setToasts((t) => t.filter((x) => x.id !== id))
    }, 2500)
  }

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return products.filter((p) => {
      if (category !== 'All' && p.category !== category) return false
      if (q && !p.name.toLowerCase().includes(q) && !p.category.toLowerCase().includes(q))
        return false
      return true
    })
  }, [search, category])

  const cartCountById = useMemo(() => {
    const m = new Map<number, number>()
    cartItems.forEach((i) => m.set(i.id, i.quantity))
    return m
  }, [cartItems])

  const wishedIds = useMemo(() => new Set(wishlist.map((w) => w.id)), [wishlist])

  const addToCart = (product: Product) => {
    const existing = cartItems.find((i) => i.id === product.id)
    if (existing) {
      setCartItems(
        cartItems.map((i) =>
          i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        )
      )
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }])
    }
    pushToast(`${product.name} added to cart`)
  }

  const increaseQty = (id: number) => {
    setCartItems(
      cartItems.map((i) =>
        i.id === id ? { ...i, quantity: i.quantity + 1 } : i
      )
    )
  }

  const decreaseQty = (id: number) => {
    const updated = cartItems
      .map((i) => (i.id === id ? { ...i, quantity: i.quantity - 1 } : i))
      .filter((i) => i.quantity > 0)
    setCartItems(updated)
  }

  const removeFromCart = (id: number) => {
    setCartItems(cartItems.filter((i) => i.id !== id))
    pushToast('Item removed from cart', 'info')
  }

  const toggleWishlist = (product: Product) => {
    if (wishedIds.has(product.id)) {
      setWishlist(wishlist.filter((w) => w.id !== product.id))
      pushToast(`${product.name} removed from wishlist`, 'info')
    } else {
      setWishlist([...wishlist, product])
      pushToast(`${product.name} added to wishlist`)
    }
  }

  const moveWishToCart = (product: Product) => {
    addToCart(product)
    setWishlist(wishlist.filter((w) => w.id !== product.id))
  }

  const handlePlaceOrder = (address: Address, paymentMethod: Order['paymentMethod']) => {
    const subtotal = cartItems.reduce((s, i) => s + i.price * i.quantity, 0)
    const shipping = subtotal > 0 && subtotal < 999 ? 49 : 0
    const newOrder: Order = {
      id: 'SS-' + Math.random().toString(36).slice(2, 8).toUpperCase(),
      items: cartItems,
      total: subtotal + shipping,
      address,
      paymentMethod,
      placedAt: new Date().toISOString(),
    }
    setOrder(newOrder)
    setCartItems([])
    setView('success')
  }

  const handleLogout = () => {
    setUser(null)
    setShowCart(false)
    setShowWishlist(false)
    setOpenProduct(null)
    setView('home')
    pushToast('You have been logged out', 'info')
  }

  if (!user) {
    return (
      <>
        <Login
          onLogin={(u) => {
            setUser(u)
            pushToast(`Welcome, ${u}!`)
          }}
        />
        <Toast toasts={toasts} />
      </>
    )
  }

  if (view === 'checkout') {
    return (
      <>
        <Checkout
          cartItems={cartItems}
          onCancel={() => setView('home')}
          onPlaceOrder={handlePlaceOrder}
        />
        <Toast toasts={toasts} />
      </>
    )
  }

  if (view === 'success' && order) {
    return (
      <>
        <OrderSuccess
          order={order}
          onContinue={() => {
            setOrder(null)
            setView('home')
          }}
        />
        <Toast toasts={toasts} />
      </>
    )
  }

  return (
    <div className="app-shell">
      <Navbar
        cartCount={cartItems.reduce((s, i) => s + i.quantity, 0)}
        wishlistCount={wishlist.length}
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        categories={categories}
        onCartOpen={() => setShowCart(true)}
        onWishlistOpen={() => setShowWishlist(true)}
        onLogout={handleLogout}
        username={user}
      />

      <section className="hero">
        <div className="hero-content">
          <span className="kicker">New Season Sale</span>
          <h2>Upgrade your everyday tech.</h2>
          <p>Up to 35% off audio, wearables and accessories. Free shipping over ₹999.</p>
        </div>
      </section>

      <main className="main-area">
        <div className="results-head">
          <h3>
            {category === 'All' ? 'All Products' : category}
            <span className="muted small"> · {filtered.length} items</span>
          </h3>
        </div>

        {filtered.length === 0 ? (
          <div className="no-results">
            <h3>No products match your search</h3>
            <p>Try a different keyword or category.</p>
          </div>
        ) : (
          <div className="product-grid">
            {filtered.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                inCartQty={cartCountById.get(product.id) ?? 0}
                isWishlisted={wishedIds.has(product.id)}
                onAdd={addToCart}
                onIncrease={increaseQty}
                onDecrease={decreaseQty}
                onToggleWishlist={toggleWishlist}
                onView={(p) => setOpenProduct(p)}
              />
            ))}
          </div>
        )}
      </main>

      <Footer />

      {showCart && (
        <Cart
          cartItems={cartItems}
          onIncrease={increaseQty}
          onDecrease={decreaseQty}
          onRemove={removeFromCart}
          onClose={() => setShowCart(false)}
          onCheckout={() => {
            setShowCart(false)
            setView('checkout')
          }}
        />
      )}

      {showWishlist && (
        <Wishlist
          items={wishlist}
          onClose={() => setShowWishlist(false)}
          onMoveToCart={moveWishToCart}
          onRemove={(id) => setWishlist(wishlist.filter((w) => w.id !== id))}
        />
      )}

      {openProduct && (
        <ProductDetail
          product={openProduct}
          inCartQty={cartCountById.get(openProduct.id) ?? 0}
          isWishlisted={wishedIds.has(openProduct.id)}
          onClose={() => setOpenProduct(null)}
          onAdd={addToCart}
          onIncrease={increaseQty}
          onDecrease={decreaseQty}
          onToggleWishlist={toggleWishlist}
        />
      )}

      <Toast toasts={toasts} />
    </div>
  )
}

export default App
