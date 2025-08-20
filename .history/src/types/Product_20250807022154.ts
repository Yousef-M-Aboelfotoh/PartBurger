import { Prisma } from "@prisma/client";

export type ProductWithRelations = Prisma.Pro<{
  inclide: {
    sizes: true;
    extra: true;
  };
}>;
