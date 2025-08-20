import { Routes } from "@/constants/enums";
import Link from "../link";
import React from "react";
import Navbar from "./Navbar";

function Header() {
  return (
    <header>
      <div className="container">
        <Link href={Routes.ROOT}>🍔 - Part Burger</Link>
        <Navbarar />
      </div>
    </header>
  );
}

export default Header;
