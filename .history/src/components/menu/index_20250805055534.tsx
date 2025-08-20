import { formatCurrency } from "@/lib/formatter";
import Image from "next/image";
import React from "react";

function Menu({ items }: { items: any }) {
  return (
    <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {items.map((item) => (
        <li key={item.id}>
          <div className="relative w-48 h-48 mx-auto">
            {/* image */}
            <Imagee
              src={item.image}
              alt={item.name}
              fill
              priority
              className="object-cover"
            />
          </div>
          {/* contetnt */}
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-semibold text-xl my-3">{item.name}</h4>
            <strong className="text-accent">
              {formatCurrencyrrency(item.basePrice)}
            </strong>
          </div>
          <p className="text-gray-500 text-sm line-clamp-3">
            {item.description}
          </p>
        </li>
      ))}
    </ul>
  );
}

export default Menu;
