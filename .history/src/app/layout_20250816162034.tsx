import type { Metadata } from "next";
import "../app/globals.css";

// [day - 1 font optomization ]

export const metadata: Metadata = {
  title: "Order App",
  description: "Burger Order App ",
};

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
}) {
  const locale = (await params).locale;
  return (
    <html
      lang={locale}
      dir={locale === Languages.ARABIC ? Directions.RTL : Directions.LTR}
    >
      <body className={roboto.className}>{children}</body>
    </html>
  );
}
