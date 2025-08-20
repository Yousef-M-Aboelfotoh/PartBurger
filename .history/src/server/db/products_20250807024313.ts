import { db } from "@/lib/prisma";

export const getBestSellers = ()=>{
  const getBestSellers await db.product.findMany({
  include: {
    sizes: true,
    extra: true,
  },
});
}
