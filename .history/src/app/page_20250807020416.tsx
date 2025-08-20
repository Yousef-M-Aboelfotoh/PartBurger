// components
import { db } from "@/lib/prisma";
import BestSellers from "./_components/BestSellers";
import Hero from "./_components/Hero";

export default async function Home() {
  const Products = await db.extra.create({
    data: {
      name: "Cheese",
      price: 0,
      productId: "dfsdfsdfsdfsdf",
    },
  });
  return (
    <main>
      <Hero />
      <BestSellers />
    </main>
  );
}
