import MainHeading from "@/components/main-heading";
import Menu from "@/components/menu";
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
          <Menu items={bestSellers} />
        </div>
      </div>
    </section>>
  );
}

export default BestSellers;
