import React from "react";
import Link from "../link";
import { Routes } from "@/constants/enums";
import { ShoppingCartIcon } from "lucide-react";

function CartButton() {
  return (
    <Link href={`/${Routes.CART}`} className="block relative group">
      <span>2</span>
      <ShoppingCartIcon />
    </Link>
  );
}

export default CartButton;
