import { cache } from "@/lib/cache";
import { db } from "@/lib/prisma";

// export const getBestSellers = cache(
//   () => {
//     const bestSellers = db.product.findMany({
//       include: {
//         sizes: true,
//         extras: true,

//       },
//     });
//     return bestSellers;
//   },
//   ["best-sellers"],
//   { revalidate: 100 }
// );

export const getBestSellers = async () =>
  await db.product.findMany({
    include: {
      sizes: true,
      extras: true,
    },
  });
