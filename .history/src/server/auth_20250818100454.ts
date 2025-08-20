import Credentials from "next-auth/providers/credentials";
import { type NextAuthOptions } from "next-auth";
import { Environments } from "@/constants/enums";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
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
      authorize: (credentials) => {
        const user = credentials;
        return {
          id: crypto.randomUUID(),
          ...user,
        };
      },
    }),
  ],
  // to deal with database
  adapter: PrismaAdapter(),
};
