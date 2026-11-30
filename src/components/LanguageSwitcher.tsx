"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localeNames, locales, type Locale } from "@/i18n/config";

/** Links to the same page in the other languages. */
export function LanguageSwitcher({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname() ?? `/${locale}`;
  const rest = pathname.replace(/^\/(en|fr)(?=\/|$)/, "");

  return (
    <ul aria-label={label} className="flex rounded-2xl bg-sky-light p-1">
      {locales.map((l) => {
        const active = l === locale;
        return (
          <li key={l}>
            <Link
              href={`/${l}${rest}`}
              hrefLang={l}
              lang={l}
              aria-current={active ? "true" : undefined}
              title={localeNames[l]}
              className={`block rounded-xl px-3 py-2 font-display text-base font-bold uppercase transition-colors ${
                active ? "bg-sky text-white shadow" : "text-sky-dark hover:bg-white"
              }`}
            >
              {l}
              <span className="sr-only"> – {localeNames[l]}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
