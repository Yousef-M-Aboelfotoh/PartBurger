import { Prisma } from "@prisma/client";

export type ProductWithRelations = Prisma.Produu<{
  inclide: {
    sizes: true;
    extra: true;
  };
}>;
