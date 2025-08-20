import { cache } from "@/lib/cache";
import { db } from "@/lib/prisma";

export const getBestSellers = cache()










async () => {
  const bestSellers = await db.product.findMany({
    include: {
      sizes: true,
      extra: true,
    },
  });
  return bestSellers;
};
