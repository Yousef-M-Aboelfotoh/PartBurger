import { Routes } from "@/constants/enums";
import Link from "../link";
import React from "react";

function Header() {
  return (
    <header>
      <div className="container">
        <Link href={Routes.}>🍔 - Part Burger</Link>
      </div>
    </header>
  );
}

export default Header;
