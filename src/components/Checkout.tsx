import { useState } from 'react'
import '../styles/checkout.css'
import type { Address, CartItem } from '../types'

type Props = {
  cartItems: CartItem[]
  onCancel: () => void
  onPlaceOrder: (address: Address, payment: 'card' | 'upi' | 'cod') => void
}

type Step = 1 | 2 | 3

function Checkout({ cartItems, onCancel, onPlaceOrder }: Props) {
  const [step, setStep] = useState<Step>(1)
  const [address, setAddress] = useState<Address>({
    fullName: '',
    phone: '',
    line1: '',
    city: '',
    state: '',
    pincode: '',
  })
  const [payment, setPayment] = useState<'card' | 'upi' | 'cod'>('card')
  const [card, setCard] = useState({ number: '', name: '', expiry: '', cvv: '' })
  const [upi, setUpi] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})

  const subtotal = cartItems.reduce((s, i) => s + i.price * i.quantity, 0)
  const shipping = subtotal > 0 && subtotal < 999 ? 49 : 0
  const total = subtotal + shipping

  const validateAddress = () => {
    const e: Record<string, string> = {}
    if (!address.fullName.trim()) e.fullName = 'Required'
    if (!/^\d{10}$/.test(address.phone)) e.phone = 'Enter a 10 digit phone number'
    if (!address.line1.trim()) e.line1 = 'Required'
    if (!address.city.trim()) e.city = 'Required'
    if (!address.state.trim()) e.state = 'Required'
    if (!/^\d{6}$/.test(address.pincode)) e.pincode = 'Enter a 6 digit pincode'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const validatePayment = () => {
    const e: Record<string, string> = {}
    if (payment === 'card') {
      if (!/^\d{16}$/.test(card.number.replace(/\s/g, '')))
        e.cardNumber = 'Enter a valid 16 digit card number'
      if (!card.name.trim()) e.cardName = 'Required'
      if (!/^\d{2}\/\d{2}$/.test(card.expiry)) e.expiry = 'MM/YY'
      if (!/^\d{3}$/.test(card.cvv)) e.cvv = '3 digits'
    }
    if (payment === 'upi' && !/^[\w.-]+@[\w]+$/.test(upi))
      e.upi = 'Enter a valid UPI ID'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  return (
    <div className="checkout-page">
      <div className="checkout-head">
        <button className="link-btn" onClick={onCancel}>
          ← Back to shopping
        </button>
        <h1>Checkout</h1>
      </div>

      <div className="steps">
        {(['Address', 'Payment', 'Review'] as const).map((label, i) => {
          const n = (i + 1) as Step
          return (
            <div
              key={label}
              className={`step ${step === n ? 'active' : ''} ${
                step > n ? 'done' : ''
              }`}
            >
              <span className="step-num">{step > n ? '✓' : n}</span>
              <span>{label}</span>
            </div>
          )
        })}
      </div>

      <div className="checkout-grid">
        <div className="checkout-main">
          {step === 1 && (
            <div className="card-panel">
              <h2>Shipping Address</h2>
              <div className="form-grid">
                <label className="full">
                  <span>Full Name</span>
                  <input
                    value={address.fullName}
                    onChange={(e) =>
                      setAddress({ ...address, fullName: e.target.value })
                    }
                  />
                  {errors.fullName && <em>{errors.fullName}</em>}
                </label>
                <label>
                  <span>Phone</span>
                  <input
                    value={address.phone}
                    onChange={(e) =>
                      setAddress({ ...address, phone: e.target.value })
                    }
                    inputMode="numeric"
                    maxLength={10}
                  />
                  {errors.phone && <em>{errors.phone}</em>}
                </label>
                <label>
                  <span>Pincode</span>
                  <input
                    value={address.pincode}
                    onChange={(e) =>
                      setAddress({ ...address, pincode: e.target.value })
                    }
                    inputMode="numeric"
                    maxLength={6}
                  />
                  {errors.pincode && <em>{errors.pincode}</em>}
                </label>
                <label className="full">
                  <span>Address</span>
                  <input
                    value={address.line1}
                    onChange={(e) =>
                      setAddress({ ...address, line1: e.target.value })
                    }
                    placeholder="House no, street, area"
                  />
                  {errors.line1 && <em>{errors.line1}</em>}
                </label>
                <label>
                  <span>City</span>
                  <input
                    value={address.city}
                    onChange={(e) =>
                      setAddress({ ...address, city: e.target.value })
                    }
                  />
                  {errors.city && <em>{errors.city}</em>}
                </label>
                <label>
                  <span>State</span>
                  <input
                    value={address.state}
                    onChange={(e) =>
                      setAddress({ ...address, state: e.target.value })
                    }
                  />
                  {errors.state && <em>{errors.state}</em>}
                </label>
              </div>
              <div className="step-actions">
                <button
                  className="btn-primary"
                  onClick={() => validateAddress() && setStep(2)}
                >
                  Continue to Payment
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="card-panel">
              <h2>Payment Method</h2>

              <div className="pay-options">
                {(
                  [
                    { id: 'card', label: 'Credit / Debit Card' },
                    { id: 'upi', label: 'UPI' },
                    { id: 'cod', label: 'Cash on Delivery' },
                  ] as const
                ).map((opt) => (
                  <label key={opt.id} className={`pay-option ${payment === opt.id ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name="payment"
                      checked={payment === opt.id}
                      onChange={() => {
                        setPayment(opt.id)
                        setErrors({})
                      }}
                    />
                    <span>{opt.label}</span>
                  </label>
                ))}
              </div>

              {payment === 'card' && (
                <div className="form-grid">
                  <label className="full">
                    <span>Card Number</span>
                    <input
                      value={card.number}
                      onChange={(e) =>
                        setCard({ ...card, number: e.target.value })
                      }
                      placeholder="1234 5678 9012 3456"
                      inputMode="numeric"
                    />
                    {errors.cardNumber && <em>{errors.cardNumber}</em>}
                  </label>
                  <label className="full">
                    <span>Name on Card</span>
                    <input
                      value={card.name}
                      onChange={(e) =>
                        setCard({ ...card, name: e.target.value })
                      }
                    />
                    {errors.cardName && <em>{errors.cardName}</em>}
                  </label>
                  <label>
                    <span>Expiry (MM/YY)</span>
                    <input
                      value={card.expiry}
                      onChange={(e) =>
                        setCard({ ...card, expiry: e.target.value })
                      }
                      placeholder="MM/YY"
                      maxLength={5}
                    />
                    {errors.expiry && <em>{errors.expiry}</em>}
                  </label>
                  <label>
                    <span>CVV</span>
                    <input
                      type="password"
                      value={card.cvv}
                      onChange={(e) =>
                        setCard({ ...card, cvv: e.target.value })
                      }
                      maxLength={3}
                    />
                    {errors.cvv && <em>{errors.cvv}</em>}
                  </label>
                </div>
              )}

              {payment === 'upi' && (
                <div className="form-grid">
                  <label className="full">
                    <span>UPI ID</span>
                    <input
                      value={upi}
                      onChange={(e) => setUpi(e.target.value)}
                      placeholder="yourname@bank"
                    />
                    {errors.upi && <em>{errors.upi}</em>}
                  </label>
                </div>
              )}

              {payment === 'cod' && (
                <p className="muted small">
                  Pay with cash when your order is delivered. Please keep exact
                  change ready.
                </p>
              )}

              <div className="step-actions">
                <button className="btn-outline" onClick={() => setStep(1)}>
                  Back
                </button>
                <button
                  className="btn-primary"
                  onClick={() => validatePayment() && setStep(3)}
                >
                  Review Order
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="card-panel">
              <h2>Review your order</h2>

              <div className="review-block">
                <h3>Shipping to</h3>
                <p>
                  <strong>{address.fullName}</strong>
                  <br />
                  {address.line1}
                  <br />
                  {address.city}, {address.state} - {address.pincode}
                  <br />
                  Phone: {address.phone}
                </p>
                <button className="link-btn" onClick={() => setStep(1)}>
                  Change
                </button>
              </div>

              <div className="review-block">
                <h3>Payment</h3>
                <p>
                  {payment === 'card' &&
                    `Card ending in ${card.number.slice(-4)}`}
                  {payment === 'upi' && `UPI: ${upi}`}
                  {payment === 'cod' && 'Cash on Delivery'}
                </p>
                <button className="link-btn" onClick={() => setStep(2)}>
                  Change
                </button>
              </div>

              <div className="review-block">
                <h3>Items ({cartItems.length})</h3>
                {cartItems.map((i) => (
                  <div key={i.id} className="review-item">
                    <img src={i.image} alt={i.name} />
                    <div>
                      <p>{i.name}</p>
                      <span className="muted small">
                        Qty {i.quantity} · ₹{i.price.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <span>
                      ₹{(i.price * i.quantity).toLocaleString('en-IN')}
                    </span>
                  </div>
                ))}
              </div>

              <div className="step-actions">
                <button className="btn-outline" onClick={() => setStep(2)}>
                  Back
                </button>
                <button
                  className="btn-primary lg"
                  onClick={() => onPlaceOrder(address, payment)}
                >
                  Place Order · ₹{total.toLocaleString('en-IN')}
                </button>
              </div>
            </div>
          )}
        </div>

        <aside className="checkout-summary">
          <h3>Order Summary</h3>
          <div className="summary-list">
            {cartItems.map((i) => (
              <div key={i.id} className="summary-line">
                <span>
                  {i.name} <em className="muted">× {i.quantity}</em>
                </span>
                <span>₹{(i.price * i.quantity).toLocaleString('en-IN')}</span>
              </div>
            ))}
          </div>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>₹{subtotal.toLocaleString('en-IN')}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
          </div>
          <div className="summary-row total-row">
            <span>Total</span>
            <span>₹{total.toLocaleString('en-IN')}</span>
          </div>
        </aside>
      </div>
    </div>
  )
}

export default Checkout
