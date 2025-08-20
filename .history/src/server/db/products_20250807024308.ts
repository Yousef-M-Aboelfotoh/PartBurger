import { db } from "@/lib/prisma";

export const getBestSellers = ()=>{
  const await db.product.findMany({
  include: {
    sizes: true,
    extra: true,
  },
});
}
