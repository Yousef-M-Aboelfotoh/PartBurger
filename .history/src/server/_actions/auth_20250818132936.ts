"use server";

import { Locale } from "@/i18n.config";
import getTrans from "@/lib/translation";
import { loginSchema } from "@/validations/auth";

export const login = async (
  credentials: Record<"email" | "password", string> | undefined,
  locale: Locale
) => {
  const translations = await getTrans(locale);
  const result = loginSchema(translations).safeParse(credentials);
  if (result.success === false) {
    return {
      error: result.error.formErrors.fieldErrors,
      status: 400,
    };
  }
};
