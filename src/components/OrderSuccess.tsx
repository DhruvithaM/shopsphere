import '../styles/checkout.css'
import type { Order } from '../types'

type Props = {
  order: Order
  onContinue: () => void
}

function OrderSuccess({ order, onContinue }: Props) {
  return (
    <div className="success-page">
      <div className="success-card">
        <div className="success-tick">✓</div>
        <h1>Order placed!</h1>
        <p className="muted">
          Thank you for shopping with ShopSphere. A confirmation has been sent
          for order <strong>{order.id}</strong>.
        </p>

        <div className="success-summary">
          <div>
            <span className="muted small">Items</span>
            <strong>{order.items.reduce((s, i) => s + i.quantity, 0)}</strong>
          </div>
          <div>
            <span className="muted small">Total</span>
            <strong>₹{order.total.toLocaleString('en-IN')}</strong>
          </div>
          <div>
            <span className="muted small">Payment</span>
            <strong>
              {order.paymentMethod === 'card'
                ? 'Card'
                : order.paymentMethod === 'upi'
                  ? 'UPI'
                  : 'Cash on Delivery'}
            </strong>
          </div>
          <div>
            <span className="muted small">Delivery to</span>
            <strong>
              {order.address.city}, {order.address.state} - {order.address.pincode}
            </strong>
          </div>
        </div>

        <p className="eta">
          Estimated delivery:{' '}
          <strong>
            {new Date(Date.now() + 4 * 24 * 3600 * 1000).toLocaleDateString(
              'en-IN',
              { weekday: 'long', day: 'numeric', month: 'long' }
            )}
          </strong>
        </p>

        <button className="btn-primary lg" onClick={onContinue}>
          Continue Shopping
        </button>
      </div>
    </div>
  )
}

export default OrderSuccess
