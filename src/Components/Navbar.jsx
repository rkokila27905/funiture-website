export default function Navbar({ search, onSearchChange, totalItems, onOpenCart }) {
  return (
    <header className="navbar">
      <div className="container nav-inner">
        <a href="#home" className="logo">
          <span className="logo-mark">◆</span> Furniro
        </a>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#products">Shop</a>
          <a href="#features">About</a>
          <a href="#footer">Contact</a>
        </nav>

        <div className="nav-actions">
          <input
            type="search"
            className="search-input"
            placeholder="Search furniture..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
          />
          <button type="button" className="cart-btn" onClick={onOpenCart}>
            Cart ({totalItems})
          </button>
        </div>
      </div>
    </header>
  );
}