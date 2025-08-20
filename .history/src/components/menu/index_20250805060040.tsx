import { formatCurrency } from "@/lib/formatter";
import Image from "next/image";
import React from "react";
import MenuItem from "./MenuItem";

function Menu({ items }: { items: any }) {
  return (
    <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {items.map((item) => (
        <MenuItem key={item.id} item={item}/>
      ))}
    </ul>
  );
}

export default Menu;
