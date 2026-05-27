import '../styles/detail.css'
import type { Product } from '../data/products'

type Props = {
  product: Product
  inCartQty: number
  isWishlisted: boolean
  onClose: () => void
  onAdd: (p: Product) => void
  onIncrease: (id: number) => void
  onDecrease: (id: number) => void
  onToggleWishlist: (p: Product) => void
}

function ProductDetail({
  product,
  inCartQty,
  isWishlisted,
  onClose,
  onAdd,
  onIncrease,
  onDecrease,
  onToggleWishlist,
}: Props) {
  const discount = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0

  return (
    <div className="detail-overlay" onClick={onClose}>
      <div className="detail-modal" onClick={(e) => e.stopPropagation()}>
        <button className="detail-close" onClick={onClose}>
          ✖
        </button>

        <div className="detail-grid">
          <div className="detail-image">
            <img src={product.image} alt={product.name} />
            {discount > 0 && <span className="detail-discount">-{discount}%</span>}
          </div>

          <div className="detail-info">
            <span className="detail-cat">{product.category}</span>
            <h2>{product.name}</h2>

            <div className="detail-rating">
              <span className="stars">
                {'★'.repeat(Math.floor(product.rating))}
                {'☆'.repeat(5 - Math.floor(product.rating))}
              </span>
              <span>
                {product.rating} · {product.reviews} reviews
              </span>
            </div>

            <div className="detail-price">
              <span className="price">₹{product.price.toLocaleString('en-IN')}</span>
              {product.oldPrice && (
                <>
                  <span className="old-price">
                    ₹{product.oldPrice.toLocaleString('en-IN')}
                  </span>
                  <span className="save-tag">
                    You save ₹
                    {(product.oldPrice - product.price).toLocaleString('en-IN')}
                  </span>
                </>
              )}
            </div>

            <p className="detail-desc">{product.description}</p>

            <ul className="detail-feats">
              <li>✓ Free delivery in 2-4 days</li>
              <li>✓ 7 day easy returns</li>
              <li>✓ 1 year manufacturer warranty</li>
              <li>✓ Secure payment</li>
            </ul>

            <div className="detail-actions">
              {inCartQty === 0 ? (
                <button className="btn-primary" onClick={() => onAdd(product)}>
                  Add To Cart
                </button>
              ) : (
                <div className="qty-control">
                  <button onClick={() => onDecrease(product.id)}>−</button>
                  <span>{inCartQty}</span>
                  <button onClick={() => onIncrease(product.id)}>+</button>
                </div>
              )}

              <button
                className={`btn-outline ${isWishlisted ? 'wished' : ''}`}
                onClick={() => onToggleWishlist(product)}
              >
                {isWishlisted ? '♥ Wishlisted' : '♡ Wishlist'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail
