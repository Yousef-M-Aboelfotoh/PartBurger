import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "../../store";
import { Extra, Size } from "@prisma/client";

export type CartItem = {
  name: string;
  id: string;
  image: string;
  basePrice: number;
  sizes?: Size;
  extras?: Extra[];
};

type CartState = {
  items: CartItem[];
};

const initialState: CartState = {
  items: [],
};

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    aadCartItem: (state, action: PayloadAction<CartItem>) => {},
  },
});

export const { aadCartItem } = cartSlice.actions;
export default cartSlice.reducer;

// عشان نستخدمها في الكمبوننت اسهل
export const selectCartItems = (state: RootState) => state.cart.items;
