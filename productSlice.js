import { createSlice } from "@reduxjs/toolkit";
import products from "./productData";

const productSlice = createSlice({
  name: "products",

  initialState: {
    items: products,
  },

  reducers: {},
});

export default productSlice.reducer;