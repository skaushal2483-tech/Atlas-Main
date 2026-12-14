import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";

import {
  addToCart,
  updateQuantity,
} from "../../redux/cartSlice";

import "../../styles/store/ProductModal.css";

function ProductModal({ product, onClose }) {
  const dispatch = useDispatch();

  const cart = useSelector((state) => state.cart.items);

  const cartItem = cart.find(
    (item) => item.id === product?.id
  );

  const quantity = cartItem ? cartItem.quantity : 0;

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
    dispatch(addToCart(product));
  }

  function handleIncrease() {
    dispatch(
      updateQuantity({
        id: product.id,
        quantity: quantity + 1,
      })
    );
  }

  function handleDecrease() {
    dispatch(
      updateQuantity({
        id: product.id,
        quantity: quantity - 1,
      })
    );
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
          <img
            src={product.images?.[1] || product.image}
            alt={product.name}
          />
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

            {quantity === 0 ? (
              <button
                className="product-modal-cart"
                onClick={handleAddToCart}
              >
                Add to Cart <span>+</span>
              </button>
            ) : (
              <div className="product-quantity-control">
                <button
                  type="button"
                  onClick={handleDecrease}
                  aria-label="Decrease quantity"
                >
                  −
                </button>

                <span>{quantity}</span>

                <button
                  type="button"
                  onClick={handleIncrease}
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductModal;