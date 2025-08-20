"use client";
import { Button } from "@/components/ui/button";
import { Pages } from "@/constants/enums";
import useFormFields from "@/hooks/useFormFields";
import React from "react";

function Form() {
  const { getFormFields } = useFormFields({
    slug: Pages.LOGIN,
    translations: {},
  });
  return (
    <form>
      <Button type="submit" className="w-full">
        LogIn
      </Button>
    </form>
  );
}

export default Form;
