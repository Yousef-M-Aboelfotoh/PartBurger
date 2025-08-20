import { cache } from "@/lib/cache";
import { db } from "@/lib/prisma";

export const getBestSellers = cache(
  (limit?: number | undefined) => {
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
      take: limit,
    });
    return bestSellers;
  },
  ["best-sellers-products"],
  { revalidate: 100 }
);

export const getProductByCategory = cache(
  () => {
    const category = db.category.findMany();
    return category;
  },
  ["catigory"],
  { revalidate: 3600 }
);
