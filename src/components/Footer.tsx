import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <footer className="mt-16 bg-sky text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-4 py-8 text-center sm:flex-row sm:justify-between sm:text-left">
        <p className="font-display text-xl font-bold">
          Calcul<span className="text-sun">Kids</span>
        </p>
        <p className="text-white/90">{dict.footer.madeWith}</p>
        <nav aria-label="Footer" className="flex gap-4 font-bold">
          <Link href={`/${locale}`} className="hover:underline">
            {dict.nav.home}
          </Link>
          <Link href={`/${locale}/play`} className="hover:underline">
            {dict.nav.play}
          </Link>
        </nav>
      </div>
    </footer>
  );
}
