import { createSlice } from "@reduxjs/toolkit";
import { RootState } from "../../store";

export type CartItem = {
  name: string;
  id: string;
  image: string;
  basePrice: number;
};

const initialState = {
  items: [],
};

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {},
});

export const {} = cartSlice.actions;
export default cartSlice.reducer;

// عشان نستخدمها في الكمبوننت اسهل
export const selectCartItems = (state: RootState) => state.cart.items;
