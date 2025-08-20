import { Routes } from "@/constants/enums";
import Link from "../link";
import React from "react";
import Navbar from "./Navbar";
import CartButton from "./CartButton";

function Header() {
  return (
    <header className="py-4 md:py-6">
      <div className="container flex items-center justify-between">
        <Link
          href={Routes.ROOT}
          className="text-primary font-semibold text-2xl"
        >
          🍔 - Part Burger
        </Link>
        <Navbar />
        <CartButton />
      </div>
    </header>
  );
}

export default Header;
