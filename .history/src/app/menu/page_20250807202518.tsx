import { db } from "@/lib/prisma";
import { getProductByCategory } from "@/server/db/products";
import React from "react";

async function MenuPage() {
  const categores = await getProductByCategory();

  return <main>{JSON.stringify(categores)}</main>;
}

export default MenuPage;
