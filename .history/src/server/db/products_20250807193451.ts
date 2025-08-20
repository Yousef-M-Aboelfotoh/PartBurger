import { cache } from "@/lib/cache";
import { db } from "@/lib/prisma";

export const getBestSellers = cache(
  () => {
    const bestSellers = db.product.findMany({
      where: {
        OrderProduct: {
          some: {},
        },
      },
      orderBy: {
        OrderProduct: {
          _count: "desc",
        },
      },
      include: {
        sizes: true,
        extras: true,
      },
      take: 3,
    });
    return bestSellers;
  },
  ["best-sellers-products"],
  { revalidate: 100 }
);
