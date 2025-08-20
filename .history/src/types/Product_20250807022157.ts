import { Prisma } from "@prisma/client";

export type ProductWithRelations = Prisma.Product<{
  inclide: {
    sizes: true;
    extra: true;
  };
}>;
