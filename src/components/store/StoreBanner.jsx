import "../../styles/store/StoreBanner.css";

function StoreBanner({ productCount }) {
  return (
    <section className="store-banner">
      <div className="store-banner-content">
        <span className="store-banner-label">
          ATLAS COLLECTION
        </span>

        <h2>
          Built for <span>Strength.</span>
        </h2>

        <p>
          Everything you need for your fitness journey.
        </p>

        <div className="store-floating-card">
          <strong>{productCount}</strong>
          <span>PRODUCTS</span>
        </div>
      </div>
    </section>
  );
}

export default StoreBanner;