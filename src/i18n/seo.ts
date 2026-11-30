import type { Metadata } from "next";
import { locales, ogImage, ogLocales, type Locale } from "./config";
import type { Dictionary } from "./dictionaries/en";

/**
 * Full metadata for one page in one language. Next merges metadata shallowly,
 * so each page must repeat the whole openGraph object (image, locale...).
 */
export function pageMetadata(
  locale: Locale,
  dict: Dictionary,
  { path, title, description }: { path: string; title: string; description: string },
): Metadata {
  const image = { ...ogImage, alt: dict.meta.siteName };
  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: `/${locale}${path}`,
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, `/${l}${path}`])),
        "x-default": `/en${path}`,
      },
    },
    openGraph: {
      type: "website",
      siteName: dict.meta.siteName,
      title,
      description,
      url: `/${locale}${path}`,
      locale: ogLocales[locale],
      alternateLocale: locales.filter((l) => l !== locale).map((l) => ogLocales[l]),
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image.url],
    },
  };
}
