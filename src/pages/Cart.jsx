import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";

import Sidebar from "../components/shared/Sidebar";
import PageHeader from "../components/shared/PageHeader";

import {
  removeFromCart,
  updateQuantity,
} from "../redux/cartSlice";

import "../styles/store/Cart.css";

function Cart() {
  const dispatch = useDispatch();

  const cart = useSelector((state) => state.cart.items);

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const navigate = useNavigate();

  return (
    <div className="cart-page">
      <Sidebar />

      <main className="cart-main">
        <PageHeader
          eyebrow="ATLAS COLLECTION"
          title="Your"
          highlight="Cart."
          description="Your essentials for a stronger, better you."
        />

        <div className="cart-layout">
          <section className="cart-items-section">
            <div className="cart-section-heading">
              <h2>Shopping Bag</h2>
              <span>{cartCount} items</span>
            </div>

            {cart.length === 0 ? (
              <div className="cart-empty">
                <h3>Your cart is empty.</h3>
                <p>Discover something that supports your fitness journey.</p>
                <button onClick={() => navigate("/store")}>
                  Explore Store →
                </button>
              </div>
            ) : (
              <>
                <div className="cart-items-list">
                  {cart.map((item) => (
                    <article className="cart-item" key={item.id}>
                      <img src={item.image} alt={item.name} />

                      <div className="cart-item-info">
                        <span>{item.category}</span>
                        <h3>{item.name}</h3>
                        <p>₹{item.price.toLocaleString("en-IN")}</p>

                        <div className="cart-item-controls">
                          <div className="cart-quantity">
                            <button
                              onClick={() =>
                                dispatch(
                                  updateQuantity({
                                    id: item.id,
                                    quantity: item.quantity - 1,
                                  })
                                )
                              }
                            >
                              −
                            </button>

                            <span>{item.quantity}</span>

                            <button
                              onClick={() =>
                                dispatch(
                                  updateQuantity({
                                    id: item.id,
                                    quantity: item.quantity + 1,
                                  })
                                )
                              }
                            >
                              +
                            </button>
                          </div>

                          <button
                            className="cart-remove"
                            onClick={() =>
                              dispatch(removeFromCart(item.id))
                            }
                          >
                            Remove
                          </button>
                        </div>
                      </div>

                      <strong className="cart-item-total">
                        ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                      </strong>
                    </article>
                  ))}
                </div>

                <button
                  className="cart-continue"
                  onClick={() => navigate("/store")}
                >
                  ← Continue Shopping
                </button>
              </>
            )}
          </section>

          <aside className="cart-summary">
            <h2>Order Summary</h2>

            <div className="cart-summary-row">
              <span>Subtotal</span>
              <strong>₹{cartTotal.toLocaleString("en-IN")}</strong>
            </div>

            <div className="cart-summary-row">
              <span>Delivery</span>
              <span>Calculated at checkout</span>
            </div>

            <div className="cart-summary-total">
              <span>Total</span>
              <strong>₹{cartTotal.toLocaleString("en-IN")}</strong>
            </div>

            <button
              className="cart-checkout-btn"
              disabled={cart.length === 0}
            >
              Proceed to Checkout →
            </button>

            <p>Shipping and discounts calculated at checkout.</p>
          </aside>
        </div>
      </main>
    </div>
  );
}

export default Cart;