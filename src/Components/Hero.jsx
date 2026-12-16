import heroImg from "../assets/hero.png";

export default function Hero() {
  return (
    <section
      id="home"
      className="hero"
      style={{
        backgroundImage: `url(${heroImg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="container hero-grid">
        <div className="hero-card">
          <span className="hero-tag">New Arrival</span>
          <h1>Discover Our New Interior Collection</h1>
          <p>
            Crafted with timeless warmth, modern lines, and everyday comfort to
            transform every corner of your home.
          </p>
          <a href="#products" className="btn-primary">
            Buy Now
          </a>
        </div>
      </div>
    </section>
  );
}