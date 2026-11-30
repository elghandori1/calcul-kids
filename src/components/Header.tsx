import Image from "next/image";
import Link from "next/link";
import plus from "@/assets/numbers/plus.webp";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { LanguageSwitcher } from "./LanguageSwitcher";

interface HeaderProps {
  locale: Locale;
  nav: Dictionary["nav"];
  siteName: string;
}

export function Header({ locale, nav, siteName }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b-4 border-sky/20 bg-white/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5">
        <Link
          href={`/${locale}`}
          className="group flex items-center gap-2 font-display text-2xl font-extrabold text-ink"
        >
          <Image
            src={plus}
            alt=""
            width={40}
            height={40}
            className="transition-transform group-hover:rotate-90"
          />
          <span>
            Calcul<span className="text-sky">Kids</span>
          </span>
          <span className="sr-only">– {siteName}</span>
        </Link>

        <nav aria-label={siteName} className="flex items-center gap-2 sm:gap-3">
          <Link
            href={`/${locale}/play`}
            className="btn-candy bg-coral px-4 py-2.5 text-lg [--shade:var(--color-coral-dark)]"
          >
            {nav.play}
          </Link>
          <LanguageSwitcher locale={locale} label={nav.language} />
        </nav>
      </div>
    </header>
  );
}
