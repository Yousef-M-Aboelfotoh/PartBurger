import { Routes } from "@/constants/enums";
import { getCurrentLocale } from "@/lib/getCurrentLocale";
import getTrans from "@/lib/translation";

import Link from "next/link";

export default async function NotFound({}: {}) {
  const locale = await getCurrentLocale();
  const translation = await getTrans(locale);

  return (
    <div className="grid min-h-[100vh] place-items-center bg-white px-6 py-24 sm:py-32 lg:px-8">
      <div className="text-center">
        <p className="text-base font-semibold text-primary">404</p>
        <h1 className="mt-4 text-5xl font-semibold tracking-tight text-balance text-primary sm:text-7xl">
          {translation.messages.Pagenotfound}
        </h1>
        <p className="mt-6 text-lg font-medium text-pretty text-accent sm:text-xl/8">
          {translation.messages.Pagenotfound2}
        </p>
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <Link
            href={`${Routes.ROOT}${locale}`}
            className="rounded-md bg-primary px-3.5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-secondary-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
          >
            {translation.navbar.home} 🍔
          </Link>
        </div>
      </div>
    </div>
  );
}
