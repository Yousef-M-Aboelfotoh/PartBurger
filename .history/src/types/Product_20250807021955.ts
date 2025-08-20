import { Prisma } from "@prisma/client";

export type ProductWithRelations = Prisma.ProductGetPayload<{
    inclide:{
        sizes : true;
        extre :
    }
}>;
