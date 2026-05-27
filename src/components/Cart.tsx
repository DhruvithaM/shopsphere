import '../styles/cart.css'
import type { CartItem } from '../types'

type Props = {
  cartItems: CartItem[]
  onIncrease: (id: number) => void
  onDecrease: (id: number) => void
  onRemove: (id: number) => void
  onClose: () => void
  onCheckout: () => void
}

function Cart({
  cartItems,
  onIncrease,
  onDecrease,
  onRemove,
  onClose,
  onCheckout,
}: Props) {
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )
  const shipping = subtotal > 0 && subtotal < 999 ? 49 : 0
  const total = subtotal + shipping

  return (
    <div className="drawer-overlay" onClick={onClose}>
      <aside className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-head">
          <h2>
            Your Cart{' '}
            <span className="muted">({cartItems.length} item{cartItems.length === 1 ? '' : 's'})</span>
          </h2>
          <button className="close-btn" onClick={onClose}>
            ✖
          </button>
        </div>

        <div className="drawer-body">
          {cartItems.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">🛒</div>
              <h3>Your cart is empty</h3>
              <p>Add some products to get started.</p>
              <button className="btn-primary" onClick={onClose}>
                Continue Shopping
              </button>
            </div>
          ) : (
            cartItems.map((item) => (
              <div className="cart-line" key={item.id}>
                <img src={item.image} alt={item.name} />
                <div className="cart-line-info">
                  <h4>{item.name}</h4>
                  <span className="cat">{item.category}</span>
                  <p className="price">
                    ₹{item.price.toLocaleString('en-IN')}
                  </p>

                  <div className="line-bottom">
                    <div className="qty-control">
                      <button onClick={() => onDecrease(item.id)}>−</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => onIncrease(item.id)}>+</button>
                    </div>
                    <button
                      className="link-btn"
                      onClick={() => onRemove(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>

                <div className="line-total">
                  ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                </div>
              </div>
            ))
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="drawer-footer">
            <div className="summary-row">
              <span>Subtotal</span>
              <span>₹{subtotal.toLocaleString('en-IN')}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span>{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
            </div>
            {shipping > 0 && (
              <p className="ship-hint">
                Add ₹{(999 - subtotal).toLocaleString('en-IN')} more for free shipping
              </p>
            )}
            <div className="summary-row total-row">
              <span>Total</span>
              <span>₹{total.toLocaleString('en-IN')}</span>
            </div>
            <button className="checkout-btn" onClick={onCheckout}>
              Proceed To Checkout →
            </button>
          </div>
        )}
      </aside>
    </div>
  )
}

export default Cart
