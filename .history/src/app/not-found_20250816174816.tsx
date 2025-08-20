import { Routes } from "@/constants/enums";
import { Locale } from "@/i18n.config";
import Link from "next/link";

export default async function NotFound({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const locale = (await params).locale;
  return (
    <html lang={locale}>
      <head>
        <title>مطعم برجر طازج</title>
        <meta
          name="description"
          content="مطعم برجر يقدم برجر طازج بخبز البطاطس."
        />
        <meta
          name="keywords"
          content="برجر, مطعم برجر, خبز البطاطس, وجبات سريعة"
        />
        <meta property="og:title" content="مطعم برجر طازج" />
        <meta
          property="og:description"
          content="برجر طازج بخبز البطاطس – تجربة لا تنسى."
        />
        <meta property="og:image" content="/og-image.png" />
        <meta property="og:type" content="website" />
        <link rel="icon" href="`/public/favicon.ico" />
      </head>
      <body>
        <div className="grid min-h-[100vh] place-items-center bg-white px-6 py-24 sm:py-32 lg:px-8">
          <div className="text-center">
            <p className="text-base font-semibold text-primary">404</p>
            <h1 className="mt-4 text-5xl font-semibold tracking-tight text-balance text-primary sm:text-7xl">
              Page not found
            </h1>
            <p className="mt-6 text-lg font-medium text-pretty text-accent sm:text-xl/8">
              Sorry, we couldn’t find the page you’re looking for.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link
                href={Routes.ROOT}
                className="rounded-md bg-primary px-3.5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-secondary-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
              >
                Go back home 🍔
              </Link>
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}
