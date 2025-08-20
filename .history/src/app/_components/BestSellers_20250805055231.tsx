import MainHeading from "@/components/main-heading";
import { formatCurrency } from "@/lib/formatter";
import Image from "next/image";
import { it } from "node:test";

import React from "react";

function BestSellers() {
  const bestSellers = [
    {
      id: crypto.randomUUID(),
      name: "chicken Burger",
      description: "Chicken burger with cheese and delicious potato bun",
      basePrice: 14,
      image: "/assets/images/food/ch.jpeg",
    },
    {
      id: crypto.randomUUID(),
      name: "Meat Burger",
      description: "cheese Meat burger with delicious potato bun",
      basePrice: 15,
      image: "/assets/images/food/beef.jpeg",
    },
    {
      id: crypto.randomUUID(),
      name: "dynamit Checken",
      description: "Chicken burger with cheese and delicious potato bun",
      basePrice: 14,
      image: "/assets/images/food/dynamit_ch.jpeg",
    },
  ];
  return (
    <section>
      <div className="container">
        <div className="text-center mb-4">
          <MainHeading title="Our Best Sellers" subTitle="Check Out" />
        </div>
        <div className="">
          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {bestSellers.map((item) => (
              <li key={item.id}>
                <div className="relative w-48 h-48 mx-auto">
                  {/* image */}
                  <Image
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
                    {formatCurrency(item.basePrice)}
                  </strong>
                </div>
                <p className="text-gray-500 text-sm line-clamp-3">
                  {item.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default BestSellers;
