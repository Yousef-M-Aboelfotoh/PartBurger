import React from "react";
import Link from "../link";
import { Routes } from "@/constants/enums";

function CartButton() {
  return <Link href={`/${Routes.CART}`}></Link>;
}

export default CartButton;
