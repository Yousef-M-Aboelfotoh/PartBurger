import { db } from "@/lib/prisma";

export const getBestSellers = cach










async () => {
  const bestSellers = await db.product.findMany({
    include: {
      sizes: true,
      extra: true,
    },
  });
  return bestSellers;
};
