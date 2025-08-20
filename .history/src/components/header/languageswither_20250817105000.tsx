"use client";

import { useParams, usePathname, useRouter } from "next/navigation";
import { Button } from "../ui/button";
import { Languages } from "@/constants/enums";

const Languageswither = () => {
  const router = useRouter();
  const pathname = usePathname();
  const { locale } = useParams();

  const switchLanguage = (newLocale: string) => {
    const path =
      pathname?.replace(`/${locale}`, `/${newLocale}`) ?? `/${newLocale}`;
    router.push(path);
  };

  return (
    <div className="flex">
      {locale === Languages.ARABIC ? (
        <Button
          variant="outline"
          className="rounded-full ms-5"
          onClick={() => switchLanguage(Languages.ENGLISH)}
        >
          En
        </Button>
      ) : (
        <Button
          variant="outline"
          className="rounded-full ms-5"
          onClick={() => switchLanguage(Languages.ARABIC)}
        >
          ع
        </Button>
      )}
    </div>
  );
};

export default Languageswither;
