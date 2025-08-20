import { db } from "@/lib/prisma";
import { getProductByCategory } from "@/server/db/products";
import React from "react";
import { json } from "stream/consumers";

async function MenuPage() {
  //   await db.category.createMany({
  //     data: [
  //       { name: "burger" },
  //       { name: "Birosh" },
  //       { name: "Side Plate" },
  //       { name: "Drinks" },
  //     ],
  //   });
  const categores = await getProductByCategory();
  return <main>{JSON.stringify(categores)}</main>;
}

export default MenuPage;
