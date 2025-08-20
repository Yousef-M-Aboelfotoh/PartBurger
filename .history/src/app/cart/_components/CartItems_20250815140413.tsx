"use client";
import { selectCartItems } from "@/redux/features/cart/cartSlice";
import { useAppSelector } from "@/redux/hooks";
import React from "react";

function CartItems() {
  const cart = useAppSelector(selectCartItems);
  return (
    <div>
      {cart && cart.length > 0 ? (
        <ul></ul>
      ) : (
        <p className="text-accent"> No Items In Cart </p>
      )}
    </div>
  );
}

export default CartItems;
