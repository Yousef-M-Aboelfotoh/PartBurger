import { cache as reactCache } from "react";
import { unstable_cache as nextCache } from "next/cache";

export function cashe(cb: any, keyParts: string[], options :{revalidate?:number | f}) {
  return nextCache(reactCache(cb), keyParts , );
}
