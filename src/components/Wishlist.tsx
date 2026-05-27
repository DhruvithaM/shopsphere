import '../styles/cart.css'
import type { Product } from '../data/products'

type Props = {
  items: Product[]
  onClose: () => void
  onMoveToCart: (p: Product) => void
  onRemove: (id: number) => void
}

function Wishlist({ items, onClose, onMoveToCart, onRemove }: Props) {
  return (
    <div className="drawer-overlay" onClick={onClose}>
      <aside className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-head">
          <h2>
            Wishlist <span className="muted">({items.length})</span>
          </h2>
          <button className="close-btn" onClick={onClose}>
            ✖
          </button>
        </div>

        <div className="drawer-body">
          {items.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">♡</div>
              <h3>Your wishlist is empty</h3>
              <p>Tap the heart on any product to save it.</p>
              <button className="btn-primary" onClick={onClose}>
                Browse Products
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div className="cart-line" key={item.id}>
                <img src={item.image} alt={item.name} />
                <div className="cart-line-info">
                  <h4>{item.name}</h4>
                  <span className="cat">{item.category}</span>
                  <p className="price">
                    ₹{item.price.toLocaleString('en-IN')}
                  </p>
                  <div className="line-bottom">
                    <button
                      className="btn-primary small"
                      onClick={() => onMoveToCart(item)}
                    >
                      Move to Cart
                    </button>
                    <button
                      className="link-btn"
                      onClick={() => onRemove(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </aside>
    </div>
  )
}

export default Wishlist
