"use client";
import { Pages } from "@/constants/enums";
import useFormFields from "@/hooks/useFormFields";
import { getCurrentLocale } from "@/lib/getCurrentLocale";
import getTrans from "@/lib/translation";
import React from "react";

async function Form() {
  const locales = await getCurrentLocale();
  const translations = await getTrans(locales);
  useFormFields({ slug: Pages.Register, translations });
  return <div>Form</div>;
}

export default Form;
