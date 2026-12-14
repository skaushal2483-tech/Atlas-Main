import ProductCard from "./ProductCard";
import "../../styles/store/ProductGrid.css";

function ProductGrid({ products, onProductClick, onAddToCart }) {
  if (products.length === 0) {
    return (
      <div className="store-empty">
        <h3>No products found</h3>
        <p>Try changing your search or filters.</p>
      </div>
    );
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onClick={() => onProductClick(product)}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  );
}

export default ProductGrid;