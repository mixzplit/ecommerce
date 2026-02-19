import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";
import productReducer from "../features/products/productSlice";
import catalogReducer from "../features/catalogs/catalogSlice";
import cartReducer from "../features/cart/cartSlice";

const loadProducts = () => {
  try {
    const saved = localStorage.getItem("products");
    return saved ? JSON.parse(saved) : [];
  } catch  {
    return [];
  }
};

const loadCatalogs = () => {
  try {
    const saved = localStorage.getItem("catalogs");
    return saved ? JSON.parse(saved) : [];
  } catch  {
    return [];
  }
}

export const store = configureStore({
  reducer: {
    auth: authReducer,
    products: productReducer,
    catalogs: catalogReducer,
    cart: cartReducer,
  },
  preloadedState: {
    products: {
      items: loadProducts(),
    },
    catalogs: {
      items: loadCatalogs(),
    },
  },
});

store.subscribe(() => {
  const state = store.getState();
  localStorage.setItem(
    "products",
    JSON.stringify(state.products.items)
  );
  localStorage.setItem(
    "catalogs",
    JSON.stringify(state.catalogs.items)
  );
});

// Tipos globales
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
