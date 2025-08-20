import { Pages, Routes } from "@/constants/enums";
import Link from "../link";

function Navbar() {
  const links = [
    { id: crypto.randomUUID(), title: "Menu", href: Routes.MENU },
    { id: crypto.randomUUID(), title: "About", href: Routes.ABOUT },
    { id: crypto.randomUUID(), title: "Contact", href: Routes.CONTACT },
    {
      id: crypto.randomUUID(),
      title: "Lggin",
      href: `${Routes.AUTH}/${Pages.LOGIN}`,
    },
  ];
  return (
    <nav className="flex-1 justify-end flex">
      <ul className="px-10 py-20 lg">
        {links.map((link) => (
          <li key={link.id}>
            <Link href={`/${link.href}`}>{link.title}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navbar;
