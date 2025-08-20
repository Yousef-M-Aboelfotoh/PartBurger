"use client";
import FormFields from "@/components/form-fields/form-fields";
import { Button } from "@/components/ui/button";
import { Pages, Routes } from "@/constants/enums";
import useFormFields from "@/hooks/useFormFields";
import { signup } from "@/server/_actions/auth";

import { IFormField } from "@/types/app";
import { Translations } from "@/types/translations";
import { ValidationErrors } from "@/validations/auth";
import { Loader } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import React, { useActionState, useEffect, useState } from "react";
import { toast } from "sonner";

function Form({ translations }: { translations: Translations }) {
  const router = useRouter();
  const { locale } = useParams();
  const initialState: {
    massage?: string;
    error?: ValidationErrors;
    status?: number | null;
    formData?: FormData | null;
  } = {
    massage: "",
    error: {},
    status: null,
    formData: null,
  };
  const [state, action, pending] = useActionState(signup, initialState);

  const { getFormFields } = useFormFields({
    slug: Pages.Register,
    translations,
  });
  useEffect(() => {
    if (state.status && state.massage) {
      toast(state.massage, {
        style: { color: state.status === 201 ? "green" : "red" },
      });
    }
    if (state.status === 201) {
      router.replace(`/${locale}/${Routes.AUTH}/${Pages.LOGIN}`);
    }
  }, [locale, router, state.massage, state.status]);

  return (
    <form action={action}>
      {getFormFields().map((field: IFormField) => {
        const fieldData = state.formData?.get(field.name) as string;
        return (
          <div key={field.name} className="mb-3">
            <FormFields
              {...field}
              error={state.error}
              defaultValue={fieldData}
            />
          </div>
        );
      })}
      <Button type="submit" className="w-full mt-2" disabled={pending}>
        {pending ? <Loader /> : translations.auth.register.submit}
      </Button>
    </form>
  );
}

export default Form;
