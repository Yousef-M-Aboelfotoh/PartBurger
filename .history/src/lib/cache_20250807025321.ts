import { cache as reactCache } from "react";
import { unstable_cache as nextCache } from "next/cache";

export function cashe(
  cb: any,
  keyParts: string[],
  options: { revalidate?: number | false; tags?: string[] }
) {
  return nextCache(reactCache(cb), keyParts);
}
