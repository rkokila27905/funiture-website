export default function CartDrawer({
  isOpen,
  cart,
  subtotal,
  onClose,
  onRemoveItem,
  onCheckout,
}) {
  if (!isOpen) return null;

  return (
    <aside className="cart-drawer" aria-label="Shopping Cart">
      <div className="cart-header">
        <h3>Shopping Cart</h3>
        <button type="button" className="modal-close" onClick={onClose}>
          ×
        </button>
      </div>

      <div className="cart-items">
        {cart.length === 0 ? (
          <p>Your cart is currently empty.</p>
        ) : (
          cart.map((item) => (
            <div key={item.id} className="cart-item">
              <div>
                <strong>{item.title}</strong>
                <div>
                  ${Number(item.price).toFixed(2)} × {item.qty}
                </div>
              </div>
              <button
                type="button"
                className="btn-details"
                onClick={() => onRemoveItem(item.id)}
              >
                Remove
              </button>
            </div>
          ))
        )}
      </div>

      <div className="cart-footer">
        <div className="cart-total-row">
          <span>Subtotal</span>
          <strong>${subtotal.toFixed(2)}</strong>
        </div>
        <button
          type="button"
          className="btn-primary full-width"
          onClick={onCheckout}
        >
          Checkout
        </button>
      </div>
    </aside>
  );
}