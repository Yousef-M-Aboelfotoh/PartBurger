import type { Metadata } from "next";

import "./globals.css";
import Header from "@/components/header";
import Footer from "@/components/footer";
import ReduxProvider from "@/providers/ReduxProvider";
import { Languages } from "@/constants/enums";

export const metadata: Metadata = {
  title: "Part Burger",
  description: "Order Burger From PartBurger",
};

export async function generateStaticParams() {
  return [{ locale: Languages.ARABIC }, { locale: Languages.ENGLISH }];
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // <html lang="en">
    //   <head>
    //     <link
    //       rel="icon"
    //       href="`/public/assets/images/burger-hero.png"
    //       type="image/<generated>"
    //       sizes="<generated>"
    //     />
    //   </head>
    //   <body className={`${roboto.className}`}>
    <ReduxProvider>
      <Header />
      {children}
      <Footer />
    </ReduxProvider>
    //   </body>
    // </html>
  );
}
