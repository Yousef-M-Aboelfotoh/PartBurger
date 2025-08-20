import { Routes } from "@/constants/enums";
import Link from "../link";
import React from "react";
import Navbar from "./Navbar";
import CartButton from "./CartButton";
import { getCurrentLocale } from "@/lib/getCurrentLocale";
import getTrans from "@/lib/translation";
import { useParams, usePathname } from "next/navigation";

async function Header() {
  const locale = await getCurrentLocale();
  const { navigation } = await getTrans(locale);
  const path = usePathname();
  console.log("path".repeat(20));
  console.log(path);

  return (
    <header className="py-4 md:py-6">
      <div className="container flex items-center justify-between">
        <Link
          href={`${Routes.ROOT}/${locale}`}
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
