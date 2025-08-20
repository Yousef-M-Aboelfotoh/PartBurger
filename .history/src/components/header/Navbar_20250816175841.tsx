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
import { getCurrentLocale } from "@/lib/getCurrentLocale";

function Navbar({ translation }: { translation: { [key: string]: string } }) {
  const [openMenu, setOpenMenu] = useState(false);
  // [day - 1] create nav links from @/constants/enums
  const locale = getCurrentLocale();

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
  return (
    <nav className="flex-1 justify-end flex">
      {/* toggle Icon */}
      <Button
        variant="default"
        size="sm"
        className="lg:hidden"
        onClick={() => setOpenMenu(true)}
      >
        <Menu className="!w-6 !h-6" />
      </Button>

      <ul
        className={`fixed lg:static ${
          openMenu ? "left-0 z-50" : "-left-full"
        } top-0 px-10 py-20 lg:p-0 bg-background lg:bg-transparent transition-all duration-200 h-full lg:h-auto flex-col lg:flex-row w-full lg:w-auto flex items-start lg:items-center gap-10`}
      >
        {/* close Icon */}
        <Button
          variant="secondary"
          size="sm"
          className="absolute  top-10 right-10 lg:hidden"
          onClick={() => setOpenMenu(false)}
        >
          <XIcon className="!w-6 !h-6" />
        </Button>
        {links.map((link) => (
          <li key={link.id}>
            <Link
              href={`/${locale}/${link.href}`}
              className={`${
                link.href === `${Routes.AUTH}/${Pages.LOGIN}`
                  ? `${buttonVariants({ size: "lg" })} !px-8 !rounded-full`
                  : "text-accent hover:text-primary duration-200 transition-colors "
              } font-semibold ${
                pathName.startsWith(`/${locale}/${link.href}`)
                  ? "text-primary"
                  : "text-accent"
              }`}
            >
              {link.title}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navbar;
