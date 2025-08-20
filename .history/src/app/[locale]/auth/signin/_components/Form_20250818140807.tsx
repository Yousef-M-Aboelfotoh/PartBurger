"use client";
import FormFields from "@/components/form-fields/form-fields";
import { Button } from "@/components/ui/button";
import { Pages } from "@/constants/enums";
import useFormFields from "@/hooks/useFormFields";
import { IFormField } from "@/types/app";
import React from "react";
import { signIn } from "next-auth/react";

const onsubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  try {
    signIn("credentials", {
      redirect: false,
    });
  } catch (error) {}
};

function Form() {
  const { getFormFields } = useFormFields({
    slug: Pages.LOGIN,
    translations: {},
  });
  return (
    <form onSubmit={onsubmit}>
      {getFormFields().map((field: IFormField) => (
        <div key={field.name} className="mb-3">
          <FormFields {...field} error={{}} />
        </div>
      ))}
      <Button type="submit" className="w-full mt-2">
        LogIn
      </Button>
    </form>
  );
}

export default Form;
