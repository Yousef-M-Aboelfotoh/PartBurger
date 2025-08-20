import type { Metadata } from "next";
import "../app/globals.css";
import { Roboto } from "next/font/google";
import { Locale } from "@/i18n.config";
import { Directions, Languages } from "@/constants/enums";

// [day - 1 font optomization ]
const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  preload: true,
});

export const metadata: Metadata = {
  title: "Order App",
  description: "Burger Order App ",
};

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: Locale }>;
}) {
  const locale = await (await params).locale;
  return (
    <html
      lang={locale}
      dir={locale === Languages.ARABIC ? Directions.RTL : Directions.LTR}
    >
      <body className={roboto.className}>{children}</body>
    </html>
  );
}
