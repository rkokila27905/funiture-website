export default function ProductModal({ product, onClose, onAddToCart }) {
  if (!product) return null;

  const imageSrc = (product.images && product.images[0]) || product.thumbnail;

  return (
    <div className="modal" role="dialog" aria-modal="true">
      <div className="modal-backdrop" onClick={onClose} />
      <div className="modal-content">
        <button type="button" className="modal-close" onClick={onClose}>
          ×
        </button>

        <div className="modal-body">
          <img src={imageSrc} alt={product.title} />
          <div>
            <span className="product-brand">
              {product.brand || "Interior Collection"}
            </span>
            <h2>{product.title}</h2>
            <p className="modal-price">${Number(product.price).toFixed(2)}</p>
            <p className="modal-desc">{product.description}</p>
            <p className="modal-meta">
              <strong>Rating:</strong> {product.rating} / 5 &nbsp;|&nbsp;
              <strong>Stock:</strong> {product.stock}
            </p>
            <button
              type="button"
              className="btn-primary"
              onClick={() => {
                onAddToCart(product);
                onClose();
              }}
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}