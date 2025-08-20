"use client";
import FormFields from "@/components/form-fields/form-fields";
import { Button } from "@/components/ui/button";
import { Pages } from "@/constants/enums";
import useFormFields from "@/hooks/useFormFields";
import { signup } from "@/server/_actions/auth";

import { IFormField } from "@/types/app";
import { Translations } from "@/types/translations";
import { Loader } from "lucide-react";
import React, { useActionState, useState } from "react";

function Form({ translations }: { translations: Translations }) {
  const [isLoading, setIssLoading] = useState(false);

  const initialState: {
    massage: "";
    error: {};
    status: null;
    formData: null;
  } = {
    massage: "",
    error: {},
    status: null,
    formData: null,
  };
  const [state, action] = useActionState(signup, initialState);

  const { getFormFields } = useFormFields({
    slug: Pages.Register,
    translations,
  });

  return (
    <form action={action}>
      {getFormFields().map((field: IFormField) => (
        <div key={field.name} className="mb-3">
          <FormFields {...field} error={{}} />
        </div>
      ))}
      <Button type="submit" className="w-full mt-2" disabled={isLoading}>
        {isLoading ? <Loader /> : translations.auth.register.submit}
      </Button>
    </form>
  );
}

export default Form;
