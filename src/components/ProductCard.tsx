import '../styles/product.css'
import type { Product } from '../data/products'

type Props = {
  product: Product
  inCartQty: number
  isWishlisted: boolean
  onAdd: (p: Product) => void
  onIncrease: (id: number) => void
  onDecrease: (id: number) => void
  onToggleWishlist: (p: Product) => void
  onView: (p: Product) => void
}

function Stars({ rating }: { rating: number }) {
  const full = Math.floor(rating)
  const half = rating - full >= 0.5
  const empty = 5 - full - (half ? 1 : 0)
  return (
    <span className="stars" aria-label={`Rating ${rating}`}>
      {'★'.repeat(full)}
      {half ? '☆' : ''}
      {'☆'.repeat(empty)}
    </span>
  )
}

function ProductCard({
  product,
  inCartQty,
  isWishlisted,
  onAdd,
  onIncrease,
  onDecrease,
  onToggleWishlist,
  onView,
}: Props) {
  const discount = product.oldPrice
    ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
    : 0
  const lowStock = product.stock <= 10

  return (
    <div className="product-card">
      <div className="product-media" onClick={() => onView(product)}>
        <img src={product.image} alt={product.name} />
        {discount > 0 && <span className="discount-tag">-{discount}%</span>}
        <button
          className={`wish-btn ${isWishlisted ? 'wished' : ''}`}
          onClick={(e) => {
            e.stopPropagation()
            onToggleWishlist(product)
          }}
          title={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          {isWishlisted ? '♥' : '♡'}
        </button>
      </div>

      <div className="product-body">
        <span className="product-cat">{product.category}</span>
        <h3 onClick={() => onView(product)}>{product.name}</h3>

        <div className="rating-row">
          <Stars rating={product.rating} />
          <span className="rating-num">
            {product.rating} <span className="reviews">({product.reviews})</span>
          </span>
        </div>

        <div className="price-row">
          <span className="price">₹{product.price.toLocaleString('en-IN')}</span>
          {product.oldPrice && (
            <span className="old-price">
              ₹{product.oldPrice.toLocaleString('en-IN')}
            </span>
          )}
        </div>

        {lowStock && (
          <p className="stock-warn">Only {product.stock} left in stock</p>
        )}

        {inCartQty === 0 ? (
          <button className="add-btn" onClick={() => onAdd(product)}>
            Add To Cart
          </button>
        ) : (
          <div className="qty-inline">
            <button onClick={() => onDecrease(product.id)}>−</button>
            <span>{inCartQty} in cart</span>
            <button onClick={() => onIncrease(product.id)}>+</button>
          </div>
        )}
      </div>
    </div>
  )
}

export default ProductCard
