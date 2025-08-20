import type { Metadata } from "next";
import "../app/globals.css";
import { Roboto } from "next/font/google";
import { Locale } from "@/i18n.config";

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

export default function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: Locale }>;
}) {
  return (
    <html lang={}>
      <body className={roboto.className}>{children}</body>
    </html>
  );
}
