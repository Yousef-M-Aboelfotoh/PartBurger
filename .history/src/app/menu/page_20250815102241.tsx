import Menu from "@/components/menu";
import { db } from "@/lib/prisma";
import { getProductByCategory } from "@/server/db/products";
import React from "react";

async function MenuPage() {
  const categores = await getProductByCategory();

  return (
    <main>
      {categores.map((cat) => (
        <section key={cat.id} className="section-gap">
          <div className="container text-center">
            <h1 className="text-primary font-bold text-4xl italic mb-6">
              {cat.name}
            </h1>
            <Menu items={cat.products} />
          </div>
        </section>
      ))}
    </main>
  );
}

export default MenuPage;
