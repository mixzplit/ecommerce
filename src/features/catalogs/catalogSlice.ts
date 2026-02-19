import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Catalog } from "./types";

interface CatalogState {
  items: Catalog[];
}

const initialState: CatalogState = {
  items: [],
};

const catalogSlice = createSlice({
  name: "catalogs",
  initialState,
  reducers: {
    addCatalog: (state, action: PayloadAction<Catalog>) => {
      state.items.push(action.payload);
    },

    updateCatalog: (state, action: PayloadAction<Catalog>) => {
      const index = state.items.findIndex(
        (c) => c.id === action.payload.id
      );
      if (index !== -1) {
        state.items[index] = action.payload;
      }
    },

    deleteCatalog: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter(
        (c) => c.id !== action.payload
      );
    },
  },
});

export const { addCatalog, updateCatalog, deleteCatalog } =
  catalogSlice.actions;

export default catalogSlice.reducer;
