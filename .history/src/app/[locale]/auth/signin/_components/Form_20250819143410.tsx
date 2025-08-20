"use client";
import FormFields from "@/components/form-fields/form-fields";
import { Button } from "@/components/ui/button";
import { Pages, Routes } from "@/constants/enums";
import useFormFields from "@/hooks/useFormFields";
import { IFormField } from "@/types/app";
import React, { useRef, useState } from "react";
import { signIn } from "next-auth/react";
import { toast } from "sonner";
import { Translations } from "@/types/translations";
import { Loader } from "lucide-react";
import { useParams, useRouter } from "next/navigation";

function Form({ translations }: { translations: Translations }) {
  const formRef = useRef(null);
  const [error, setError] = useState({});
  const [isLoading, setIssLoading] = useState(false);
  const router = useRouter();
  const { locale } = useParams();

  const { getFormFields } = useFormFields({
    slug: Pages.LOGIN,
    translations,
  });

  const onsubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;
    const formData = new FormData(formRef.current);
    const data: Record<string, string> = {};
    formData.forEach((value, key) => {
      data[key] = value.toString();
    });
    try {
      setIssLoading(true);
      const res = await signIn("credentials", {
        redirect: false,
        email: data.email,
        password: data.password,
      });
      // if there is error
      if (res?.error) {
        const validationError = JSON.parse(res?.error).validationError;
        setError(validationError);
        const responseError = JSON.parse(res?.error).responseError;
        if (responseError) {
          toast(responseError, {
            style: { color: "red", textAlign: "center" },
          });
        }
      }
      // if success
      if (res?.ok) {
        toast(translations.messages.loginSuccessful, {
          style: { color: "green", textAlign: "center" },
        });
        console.log("##".repeat(50));
        console.log(locale);
        console.log(router);
        console.log("##".repeat(50));
        alert("s");
        router.replace(`/${locale}/${Routes.PROFILE}`);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setIssLoading(false);
    }
  };

  return (
    <form onSubmit={onsubmit} ref={formRef}>
      {getFormFields().map((field: IFormField) => (
        <div key={field.name} className="mb-3">
          <FormFields {...field} error={error} />
        </div>
      ))}
      <Button type="submit" className="w-full mt-2" disabled={isLoading}>
        {isLoading ? <Loader /> : translations.auth.login.submit}
      </Button>
    </form>
  );
}

export default Form;
