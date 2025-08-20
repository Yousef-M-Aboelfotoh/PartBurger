import React from "react";
import Link from "../link";
import { Routes } from "@/constants/enums";
import { ShoppingCart } from "lucide-react";

function CartButton() {
  return (
    <Link href={`/${Routes.CART}`}>
      <span>2</span>
      <ShoppingCart />
    </Link>
  );
}

export default CartButton;
