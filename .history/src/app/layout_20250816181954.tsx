import React from "react";
import { Locale } from "@/i18n.config";
import "./[locale]/globals.css";
export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: Locale }>;
}) {
  const locale = (await params).locale;
  return (
    <html lang={locale}>
      <head>
        <title>Part Burger</title>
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

        <link rel="icon" href="`/public/favicon.ico" />
      </head>
      <body>{children}</body>
    </html>
  );
}
