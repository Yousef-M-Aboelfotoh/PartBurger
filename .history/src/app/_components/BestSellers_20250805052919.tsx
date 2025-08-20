import MainHeading from "@/components/main-heading";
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
      image: "/public/assets/images/food/ch.jpeg",
    },
    {
      id: crypto.randomUUID(),
      name: "Meat Burger",
      description: "cheese Meat burger with delicious potato bun",
      basePrice: 15,
      image: "/public/assets/images/food/beef.jpeg",
    },
    {
      id: crypto.randomUUID(),
      name: "dynamit Checken",
      description: "Chicken burger with cheese and delicious potato bun",
      basePrice: 14,
      image: "/public/assets/images/food/dynamit_ch.jpeg",
    },
  ];
  return (
    <section>
      <div className="container">
        <div className="text-center mb-4">
          <MainHeading title="Our Best Sellers" subTitle="Check Out" />
        </div>
        <div>
          <ul>
            {bestSellers.map((item) =>(
              <li key={item.id}>
                <div className="relative w-48 h-48 mx-auto">
                    <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    priority
                    className="object-contain"
                    
                    />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default BestSellers;
