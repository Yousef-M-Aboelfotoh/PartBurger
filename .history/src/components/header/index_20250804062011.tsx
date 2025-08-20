import { ROUTES_MANIFEST } from "next/dist/shared/lib/constants";
import Link from "../link";
import React from "react";

function Header() {
  return (
    <header>
      <div className="container">
        <Link href={Rou}>🍔 - Part Burger</Link>
      </div>
    </header>
  );
}

export default Header;
