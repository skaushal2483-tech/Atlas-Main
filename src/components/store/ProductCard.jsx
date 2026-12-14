import { useSelector, useDispatch } from "react-redux";
import {
  addToCart,
  updateQuantity,
} from "../../redux/cartSlice";
import "../../styles/store/ProductCard.css";

function ProductCard({ product, onClick }) {
  const dispatch = useDispatch();

  const cart = useSelector((state) => state.cart.items);

  const cartItem = cart.find((item) => item.id === product.id);
  const quantity = cartItem ? cartItem.quantity : 0;

  function handleAddToCart(event) {
    event.stopPropagation();
    dispatch(addToCart(product));
  }

  function handleIncrease(event) {
    event.stopPropagation();
    dispatch(
      updateQuantity({
        id: product.id,
        quantity: quantity + 1,
      })
    );
  }

  function handleDecrease(event) {
    event.stopPropagation();
    dispatch(
      updateQuantity({
        id: product.id,
        quantity: quantity - 1,
      })
    );
  }

  return (
    <article className="product-card">
      <div className="product-card-image" onClick={onClick}>
        <img
          src={product.images?.[0] || product.image}
          alt={product.name}
        />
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

          {quantity === 0 ? (
            <button type="button" onClick={handleAddToCart}>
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
    </article>
  );
}

export default ProductCard;