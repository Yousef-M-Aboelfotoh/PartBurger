"use client";
import { Pages } from "@/constants/enums";
import useFormFields from "@/hooks/useFormFields";
import { getCurrentLocale } from "@/lib/getCurrentLocale";
import getTrans from "@/lib/translation";
import { Translations } from "@/types/translations";
import React from "react";

function Form({ translations }: { translations: Translations }) {
  const { getFormFields } = useFormFields({
    slug: Pages.Register,
    translations,
  });
  return (
    <form>
      {getFormFields().map((field: IFormField) => (
        <div key={field.name} className="mb-3">
          <FormFields {...field} error={error} />
        </div>
      ))}
    </form>
  );
}

export default Form;
