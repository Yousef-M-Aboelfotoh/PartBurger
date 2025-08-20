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
    <div className="flex ms-2 me-2 hover:text-primary ">
      {locale === Languages.ARABIC ? (
        <Button
          className="cursor-pointer hover:text-primary"
          variant="outline"
          onClick={() => switchLanguage(Languages.ENGLISH)}
        >
          En
        </Button>
      ) : (
        <Button
          variant="outline "
          className="cursor-pointer hover:text-primary"
          onClick={() => switchLanguage(Languages.ARABIC)}
        >
          ع
        </Button>
      )}
    </div>
  );
};

export default Languageswither;
