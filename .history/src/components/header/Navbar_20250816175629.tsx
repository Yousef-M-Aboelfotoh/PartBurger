"use client";
// hooks
import { useState } from "react";
// files helper
import { Pages, Routes } from "@/constants/enums";
import Link from "../link";
// ui components
import { Button, buttonVariants } from "../ui/button";
import { Menu, XIcon } from "lucide-react";
import { useParams, usePathname } from "next/navigation";

function Navbar({ translation }: { translation: { [key: string]: string } }) {
  const [openMenu, setOpenMenu] = useState(false);
  // [day - 1] create nav links from @/constants/enums
  const locale = useParams();

  const pathName = usePathname();
  const links = [
    { id: crypto.randomUUID(), title: translation.menu, href: Routes.MENU },
    { id: crypto.randomUUID(), title: translation.about, href: Routes.ABOUT },
    {
      id: crypto.randomUUID(),
      title: translation.contact,
      href: Routes.CONTACT,
    },
    {
      id: crypto.randomUUID(),
      title: translation.login,
      href: `${Routes.AUTH}/${Pages.LOGIN}`,
    },
  ];
  return <>{alert(locale)}</>;
}

export default Navbar;
