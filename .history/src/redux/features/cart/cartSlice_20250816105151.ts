import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "../../store";
import { Extra, Size } from "@prisma/client";

export type CartItem = {
  name: string;
  id: string;
  image: string;
  basePrice: number;
  quantity?: number;
  sizes?: Size;
  extras?: Extra[];
};

type CartState = {
  items: CartItem[];
};
const initialCartItem =
  localStorage.getItem("cartItems") || localStorage.setItem("cartItems", []);
const initialState: CartState = {
  items: initialCartItem ? JSON.parse(initialCartItem) : [],
};

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addCartItem: (state, action: PayloadAction<CartItem>) => {
      const existedItem = state.items.find((e) => e.id === action.payload.id);
      if (existedItem) {
        existedItem.quantity = (existedItem.quantity || 0) + 1;
        existedItem.sizes = action.payload.sizes;
        existedItem.extras = action.payload.extras;
      } else {
        state.items.push({ ...action.payload, quantity: 1 });
      }
    },
    removeCartItem: (state, action: PayloadAction<{ id: string }>) => {
      const item = state.items.find((e) => e.id === action.payload.id);
      if (item) {
        if (item.quantity === 1) {
          state.items = state.items.filter(
            (item) => item.id !== action.payload.id
          );
        } else {
          item.quantity! -= 1;
        }
      }
    },
    removeItemFromCart: (state, action: PayloadAction<{ id: string }>) => {
      state.items = state.items.filter((item) => item.id !== action.payload.id);
    },
    clearCart: (state) => {
      state.items = [];
    },
    // and
  },
});

export const { addCartItem, removeCartItem, removeItemFromCart, clearCart } =
  cartSlice.actions;
export default cartSlice.reducer;

// عشان نستخدمها في الكمبوننت اسهل
export const selectCartItems = (state: RootState) => state.cart.items;
