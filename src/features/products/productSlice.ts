import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from "@reduxjs/toolkit";
import type { Product } from "./types";

interface ProductState {
  items: Product[];
}

const initialState: ProductState = {
  items: [
    { id: 1, name: "Producto A", price: 100, image: "https://picsum.photos/300/200?random=1", discountPercentage: 40 },
    { id: 2, name: "Producto B", price: 200, image: "https://picsum.photos/300/200?random=2", },
  ],
};

const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    addProduct: (state, action: PayloadAction<Product>) => {
      state.items.push(action.payload);
    },
    deleteProduct: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter(p => p.id !== action.payload);
    },
    updateProduct: (state, action : PayloadAction<Product>) => {
      const index = state.items.findIndex(
        (p) => p.id === action.payload.id
      );
    
      if (index !== -1) {
        state.items[index] = action.payload;
      }
    }
  },
});

export const { addProduct, deleteProduct, updateProduct } = productSlice.actions;
export default productSlice.reducer;
