import { Prisma } from "@prisma/client";

export type ProductWithRelations = Prisma.Produ<{
  inclide: {
    sizes: true;
    extra: true;
  };
}>;
