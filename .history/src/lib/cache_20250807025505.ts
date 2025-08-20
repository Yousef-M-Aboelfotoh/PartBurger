import { cache as reactCache } from "react";
import { unstable_cache as nextCache } from "next/cache";

type Callback = (...args: any[]) => Promise<any>;

export function cashe<T extends Callback>(
  cb: any,
  keyParts: string[],
  options: { revalidate?: number | false; tags?: string[] }
) {
  return nextCache(reactCache(cb), keyParts);
}
