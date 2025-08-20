import type { Metadata } from "next";
import "../app/globals.css";

export const metadata: Metadata = {
  title: "Order App",
  description: "Burger Order App ",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html>
      <head>
        <link
          rel="icon"
          href="`/public/assets/images/burger-hero.png"
          type="image/<generated>"
          sizes="<generated>"
        />
      </head>
      <body>
        <section>{children}</section>
      </body>
    </html>
  );
}
