import { db } from "@/lib/prisma";

export const getBestSellers = () => {
  const bestSellers = await db.product.findMany({
    include: {
      sizes: true,
      extra: true,
    },
  });
  return bestSellers;
};
