"use client";
import { Pages } from "@/constants/enums";
import useFormFields from "@/hooks/useFormFields";
import { getCurrentLocale } from "@/lib/getCurrentLocale";
import getTrans from "@/lib/translation";
import { Translations } from "@/types/translations";
import React from "react";

function Form({ translations }: { translations: Translations }) {
  useFormFields({ slug: Pages.Register, translations });
  return <div>Form</div>;
}

export default Form;
