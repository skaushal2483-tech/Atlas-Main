import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
});

store.subscribe(() => {
  const cart = store.getState().cart.items;
  localStorage.setItem("atlas_cart", JSON.stringify(cart));
});