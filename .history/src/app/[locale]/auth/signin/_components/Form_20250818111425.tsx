"use client";
import { Button } from "@/components/ui/button";
import { Pages } from "@/constants/enums";
import useFormFields from "@/hooks/useFormFields";
import React from "react";

function Form() {
  const { useFormFields } = useFormFields({
    slug: Pages.LOGIN,
    translations: {},
  });
  return (
    <form>
      {getFormFields().map()}
      <Button type="submit" className="w-full">
        LogIn
      </Button>
    </form>
  );
}

export default Form;
