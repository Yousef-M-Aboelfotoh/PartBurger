import { db } from "@/lib/prisma";

export const getBestSellers = ()=>{
  const getBestSellersawait db.product.findMany({
  include: {
    sizes: true,
    extra: true,
  },
});
}
