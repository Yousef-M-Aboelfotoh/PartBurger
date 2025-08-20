import { formatCurrency } from "@/lib/formatter";
import Image from "next/image";
import React from "react";
import AddToCartButton from "./AddToCartButton";
import { Product } from "@prisma/client";
import { ProductWithRelations } from "@/types/Product";
import { getCurrentLocale } from "@/lib/getCurrentLocale";
import getTrans from "@/lib/translation";

async function MenuItem({ item }: { item: ProductWithRelations }) {
  const locale = await getCurrentLocale();
  const { sections } = await getTrans(locale);
  return (
    <li key={item.id} className="border border-gray-300 rounded-lg p-4 shadow">
      <div className="relative w-48 h-48 mx-auto">
        {/* image */}
        <Image
          src={item.image}
          alt={item.name}
          fill
          priority
          className="object-contain"
        />
      </div>
      {/* contetnt */}
      <div className="flex items-center justify-between mb-4">
        <h4 className="font-semibold text-xl my-3">{item.name}</h4>
        <strong className="text-accent">
          {formatCurrency(item.basePrice)}
        </strong>
      </div>
      <p className="text-gray-500 text-sm line-clamp-3">{item.description}</p>
      <AddToCartButton item={item} />
    </li>
  );
}

export default MenuItem;
