import { useEffect, useState } from "react";
import "./App.css";
import { fetchFurnitureProducts } from "./services/furnitureApi";
import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import ProductCard from "./Components/ProductCard";
import ProductModal from "./Components/ProductModal";
import CartDrawer from "./Components/CartDrawer";
import diningImg from "./assets/dining.png";
import livingImg from "./assets/living.png";
import bedroomImg from "./assets/bedroom.png";


export default function App() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("Loading furniture collection...");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    async function loadData() {
      try {
        const items = await fetchFurnitureProducts();
        setProducts(items);
        setStatus(
          items.length > 0
            ? `Showing ${items.length} handcrafted pieces`
            : "No furniture products found."
        );
      } catch (err) {
        console.error(err);
        setStatus("Unable to load products. Please refresh and try again.");
      }
    }

    loadData();
  }, []);

  const filteredProducts = products.filter((item) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      item.title.toLowerCase().includes(q) ||
      (item.brand && item.brand.toLowerCase().includes(q)) ||
      item.description.toLowerCase().includes(q)
    );
  });

  function handleAddToCart(product) {
    setCart((prev) => {
      const existing = prev.find((entry) => entry.id === product.id);
      if (existing) {
        return prev.map((entry) =>
          entry.id === product.id ? { ...entry, qty: entry.qty + 1 } : entry
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  }

  function handleRemoveFromCart(id) {
    setCart((prev) => prev.filter((entry) => entry.id !== id));
  }

  function handleCheckout() {
    if (cart.length === 0) return;
    alert("Order placed! Thank you for shopping with Furniro.");
    setCart([]);
    setIsCartOpen(false);
  }

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="app">
      <Navbar
        search={search}
        onSearchChange={setSearch}
        totalItems={totalItems}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <Hero />

      <section className="range-section container">
        <div className="section-header">
          <h2>Browse The Range</h2>
          <p>Curated essentials designed for every room in your space.</p>
        </div>
        <div className="range-grid">
          <div className="range-card">
            <img src={diningImg} alt="Dining" className="range-thumb" />
            <h3>Dining</h3>
          </div>
          <div className="range-card">
            <img src={livingImg} alt="Living" className="range-thumb" />
            <h3>Living</h3>
          </div>
          <div className="range-card">
            <img src={bedroomImg} alt="Bedroom" className="range-thumb" />
            <h3>Bedroom</h3>
          </div>
      </div>
      </section>

      <section id="products" className="products-section container">
        <div className="section-header">
          <h2>Our Products</h2>
          <p>{status}</p>
        </div>

        <div className="product-grid">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
              onSelectProduct={setSelectedProduct}
            />
          ))}
        </div>
      </section>

      <section id="features" className="features-strip">
        <div className="container features-grid">
          <div className="feature-item">
            <h4>High Quality</h4>
            <p>Crafted from durable top-grade materials</p>
          </div>
          <div className="feature-item">
            <h4>Warranty Protection</h4>
            <p>Over 2 years of coverage</p>
          </div>
          <div className="feature-item">
            <h4>Free Shipping</h4>
            <p>On orders over $150</p>
          </div>
          <div className="feature-item">
            <h4>24 / 7 Support</h4>
            <p>Dedicated interior specialists</p>
          </div>
        </div>
      </section>

      <footer id="footer" className="footer">
        <div className="container footer-grid">
          <div>
            <h3 className="footer-logo">Furniro.</h3>
            <p className="footer-muted">
              400 University Drive Suite 200
              <br />
              Coral Gables, FL 33134
            </p>
          </div>
          <div>
            <h4>Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#products">Shop</a></li>
              <li><a href="#features">About</a></li>
              <li><a href="#footer">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4>Help</h4>
            <ul>
              <li><a href="#products">Payment Options</a></li>
              <li><a href="#products">Returns</a></li>
              <li><a href="#products">Privacy Policies</a></li>
            </ul>
          </div>
        </div>
        <div className="container footer-bottom">
          <p>© 2026 Furniro. All rights reserved.</p>
        </div>
      </footer>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        cart={cart}
        subtotal={subtotal}
        onClose={() => setIsCartOpen(false)}
        onRemoveItem={handleRemoveFromCart}
        onCheckout={handleCheckout}
      />
    </div>
  );
}