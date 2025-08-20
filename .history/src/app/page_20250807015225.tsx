// components
import { db } from "@/lib/prisma";
import BestSellers from "./_components/BestSellers";
import Hero from "./_components/Hero";

export default async function Home() {
  const Products = await db.size.createma({
    data:{
      name:"SMALL",
      p
    }
  });
  return (
    <main>
      <Hero />
      <BestSellers />
    </main>
  );
}
