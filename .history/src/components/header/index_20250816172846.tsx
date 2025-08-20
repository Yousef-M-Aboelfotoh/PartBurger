import { Routes } from "@/constants/enums";
import Link from "../link";
import React from "react";
import Navbar from "./Navbar";
import CartButton from "./CartButton";
import { getCurrentLocale } from "@/lib/getCurrentLocale";
import getTrans from "@/lib/translation";

async function Header() {
  const locale = await getCurrentLocale();
  const { navigation } = await getTrans(locale);
  console.log(navigation);
  return (
    <header className="py-4 md:py-6">
      <div className="container flex items-center justify-between">
        <Link
          href={Routes.ROOT}
          className="text-primary font-semibold text-2xl"
        >
          {navigation.name}
        </Link>
        <Navbar translation={navigation} />
        <CartButton />
      </div>
    </header>
  );
}

export default Header;
