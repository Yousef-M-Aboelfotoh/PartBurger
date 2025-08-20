"use server";

import { Locale } from "@/i18n.config";

export const login = async (
  credentials: Record<"email" | "password", string> | undefined,
  locale: Locale
) => {};
