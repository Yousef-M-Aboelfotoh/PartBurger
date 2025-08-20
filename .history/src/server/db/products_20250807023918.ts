export const getBestSellers = await db.product.findMany({
    include: {
      sizes: true,
      extra: true,
    },
  });