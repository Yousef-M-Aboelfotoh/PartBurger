import Credentials from "next-auth/providers/credentials";
import { type NextAuthOptions } from "next-auth";
import { Environments, Pages, Routes } from "@/constants/enums";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import { db } from "@/lib/prisma";
import { login } from "./_actions/auth";
import { getCurrentLocale } from "@/lib/getCurrentLocale";
import { Locale } from "@/i18n.config";

export const authOptions: NextAuthOptions = {
  debug: process.env.NODE_ENV === Environments.DEV,
  session: {
    strategy: "jwt",
    maxAge: 7 * 24 * 30 * 30, // 7days,
    updateAge: 24 * 60 * 60, // 24 hours
  },
  secret: process.env.NEXTAUTH_SECRET,
  providers: [
    Credentials({
      name: "credentials",
      credentials: {
        email: {
          label: "Email",
          type: "email",
          placeholder: "hello@example.com",
        },
        password: {
          label: "Password",
          type: "password",
        },
      },
      authorize: async (credentials, req) => {
        const currentUrl = req?.headers?.refere;
        const locale = currentUrl?.split("/")[3] as Locale;
        const result = await login(credentials, locale);
        if (result.status === 200 && result.user) {
          return result.user;
        } else {
          throw new Error(
            JSON.stringify({
              validationError: result.error,
              responseError: result.massage,
            })
          );
        }
      },
    }),
  ],
  // to deal with database
  adapter: PrismaAdapter(db),
  pages: {
    signIn: `${Routes.AUTH}/${Pages.LOGIN}`,
  },
};
