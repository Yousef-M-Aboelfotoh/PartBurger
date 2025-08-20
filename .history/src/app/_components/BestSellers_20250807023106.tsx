import MainHeading from "@/components/main-heading";
import Menu from "@/components/menu";
import { formatCurrency } from "@/lib/formatter";
import { db } from "@/lib/prisma";
import Image from "next/image";
import { it } from "node:test";

import React from "react";

async function BestSellers() {
  const bestSellers = await db.product.findMany({
    include: {
      sizes: true,
      extra: true,
    },
  });
  // await db.size.createMany({
  //   data: [
  { name: "MEDIUM", price: 0, productId: "dfsdfsdfsdfsdf" },
  //     { name: "MEDIUM", price: 4, productId: "dfsdfsdfsdfsdf" },
  //     { name: "LARGE", price: 8, productId: "dfsdfsdfsdfsdf" },
  //   ],
  // });

  return (
    <section className="section-gap">
      <div className="container">
        <div className="text-center mb-4">
          <MainHeading title="Our Best Sellers" subTitle="Check Out" />
        </div>
        <Menu items={bestSellers} />
      </div>
    </section>
  );
}

export default BestSellers;
