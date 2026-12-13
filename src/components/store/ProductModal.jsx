import { useEffect } from "react";
import { useCart } from "../../context/CartContext";
import "../../styles/store/ProductModal.css";

function ProductModal({ product, onClose }) {
  const { addToCart } = useCart();

  useEffect(() => {
    if (!product) return;

    function handleEscape(event) {
      if (event.key === "Escape") onClose();
    }

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [product, onClose]);

  if (!product) return null;

  function handleAddToCart() {
    addToCart(product);
    onClose();
  }

  return (
    <div className="product-modal-overlay" onClick={onClose}>
      <div
        className="product-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          className="product-modal-close"
          onClick={onClose}
          aria-label="Close modal"
        >
          &times;
        </button>

        <div className="product-modal-image">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="product-modal-content">
          <div className="product-modal-info">
            <span className="product-modal-category">
              {product.category}
            </span>

            <h2>{product.name}</h2>

            <div className="product-modal-rating">
              <span>★</span>
              <strong>{product.rating}</strong>
            </div>

            <p className="product-modal-description">
              {product.description}
            </p>
          </div>

          <div className="product-modal-purchase">
            <h3>
              ₹{product.price.toLocaleString("en-IN")}
            </h3>

            <button
              className="product-modal-cart"
              onClick={handleAddToCart}
            >
              Add to Cart <span>+</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductModal;