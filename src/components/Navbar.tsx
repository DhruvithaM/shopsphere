import '../styles/navbar.css'

type Props = {
  cartCount: number
  wishlistCount: number
  search: string
  setSearch: (v: string) => void
  category: string
  setCategory: (v: string) => void
  categories: string[]
  onCartOpen: () => void
  onWishlistOpen: () => void
  onLogout: () => void
  username: string
}

function Navbar({
  cartCount,
  wishlistCount,
  search,
  setSearch,
  category,
  setCategory,
  categories,
  onCartOpen,
  onWishlistOpen,
  onLogout,
  username,
}: Props) {
  return (
    <nav className="navbar">
      <div className="navbar-row">
        <div className="brand">
          <span className="brand-mark">S</span>
          <h1>ShopSphere</h1>
        </div>

        <div className="search-box">
          <span className="search-icon">⌕</span>
          <input
            type="search"
            placeholder="Search products, brands and more..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="nav-actions">
          <span className="hi-user">Hi, {username}</span>

          <button className="icon-btn" onClick={onWishlistOpen} title="Wishlist">
            ♥
            {wishlistCount > 0 && <span className="badge">{wishlistCount}</span>}
          </button>

          <button className="icon-btn" onClick={onCartOpen} title="Cart">
            🛒
            {cartCount > 0 && <span className="badge">{cartCount}</span>}
          </button>

          <button className="logout-btn" onClick={onLogout}>
            Logout
          </button>
        </div>
      </div>

      <div className="category-row">
        {categories.map((c) => (
          <button
            key={c}
            className={`chip ${category === c ? 'chip-active' : ''}`}
            onClick={() => setCategory(c)}
          >
            {c}
          </button>
        ))}
      </div>
    </nav>
  )
}

export default Navbar
