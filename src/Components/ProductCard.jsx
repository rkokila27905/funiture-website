export default function ProductCard({ product, onAddToCart, onSelectProduct }) {
  const imageSrc = product.thumbnail || (product.images && product.images[0]) || "";
  const discount = Math.round(product.discountPercentage || 0);

  return (
    <article className="product-card">
      {discount > 0 && <span className="discount-badge">-{discount}%</span>}

      <div className="product-image-wrap" onClick={() => onSelectProduct(product)}>
        <img src={imageSrc} alt={product.title} loading="lazy" />
      </div>

      <div className="product-body">
        <span className="product-brand">{product.brand || "Interior Collection"}</span>
        <h3 className="product-title">{product.title}</h3>
        <p className="product-desc">{product.description}</p>

        <div className="price-row">
          <span className="product-price">${Number(product.price).toFixed(2)}</span>
          <span className="product-rating">★ {product.rating}</span>
        </div>

        <div className="card-actions">
          <button
            type="button"
            className="btn-card"
            onClick={() => onAddToCart(product)}
          >
            Add to Cart
          </button>
          <button
            type="button"
            className="btn-details"
            onClick={() => onSelectProduct(product)}
          >
            Details
          </button>
        </div>
      </div>
    </article>
  );
}