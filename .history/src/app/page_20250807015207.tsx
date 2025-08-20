// components
import { db } from "@/lib/prisma";
import BestSellers from "./_components/BestSellers";
import Hero from "./_components/Hero";

export default async function Home() {
  const Products = await db.size.createMany({
    data:{
      name:"SMALL"
    }
  });
  return (
    <main>
      <Hero />
      <BestSellers />
    </main>
  );
}
