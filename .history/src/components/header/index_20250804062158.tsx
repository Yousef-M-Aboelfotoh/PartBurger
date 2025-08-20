import { Routes } from "@/constants/enums";
import Link from "../link";
import React from "react";

function Header() {
  return (
    <header>
      <div className="container">
        <Link href={Routes.ROOT}>🍔 - Part Burger</Link>
        <Navbar />
      </div>
    </header>
  );
}

export default Header;
