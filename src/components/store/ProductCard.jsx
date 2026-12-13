import { useCart } from "../../context/CartContext";
import "../../styles/store/ProductCard.css";

function ProductCard({ product, onClick }) {
  const { addToCart } = useCart();

  function handleAddToCart(event) {
    event.stopPropagation();
    addToCart(product);
  }

  return (
    <article className="product-card">
      <div className="product-card-image" onClick={onClick}>
        <img src={product.image} alt={product.name} />
      </div>

      <div className="product-card-content">
        <span className="product-card-category">
          {product.category}
        </span>

        <h3 onClick={onClick}>{product.name}</h3>

        <div className="product-card-rating">
          <span>★</span>
          <span className="rating-value">{product.rating}</span>
        </div>

        <div className="product-card-bottom">
          <span className="product-card-price">
            ₹{product.price}
          </span>

          <button type="button" onClick={handleAddToCart}>
            Add to Cart <span>+</span>
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;