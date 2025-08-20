"use client";
import { Button } from "@/components/ui/button";
import { Pages } from "@/constants/enums";
import useFormFields from "@/hooks/useFormFields";
import { IFormField } from "@/types/app";
import React from "react";

function Form() {
  const { useFormFields } = useFormFields({
    slug: Pages.LOGIN,
    translations: {},
  });
  return (
    <form>
      {getFormFields().map((field : IFormField))}
      <Button type="submit" className="w-full">
        LogIn
      </Button>
    </form>
  );
}

export default Form;
