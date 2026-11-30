import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { HeroPicture } from "@/components/HeroPicture";
import boyAbacus from "@/assets/boy-abacus.webp";
import one from "@/assets/numbers/1.webp";
import nine from "@/assets/numbers/9.webp";
import { OP_IMAGES } from "@/components/op-images";
import { ogImage, siteUrl } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/get-dictionary";
import { pageMetadata } from "@/i18n/seo";
import { OPERATIONS } from "@/lib/questions";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const dict = await getDictionary();
  return pageMetadata(locale, dict, {
    path: "",
    title: dict.meta.homeTitle,
    description: dict.meta.homeDescription,
  });
}

const STEP_COLORS = [
  "bg-sky text-white",
  "bg-sun text-ink",
  "bg-coral text-white",
  "bg-grass text-white",
];

const OP_CARD: Record<string, string> = {
  add: "bg-sky-light",
  sub: "bg-sun-light",
  mul: "bg-coral-light",
  div: "bg-grass-light",
};

function FloatingNumber({ src, className }: { src: StaticImageData; className: string }) {
  return (
    <Image
      src={src}
      alt=""
      aria-hidden
      width={96}
      height={96}
      className={`pointer-events-none absolute hidden animate-float drop-shadow-lg md:block ${className}`}
    />
  );
}

export default async function HomePage() {
  const locale = await getLocale();
  const dict = await getDictionary();
  const { home } = dict;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: dict.meta.siteName,
      url: `${siteUrl}/${locale}`,
      description: dict.meta.homeDescription,
      inLanguage: locale,
      applicationCategory: "EducationalApplication",
      genre: "Educational game",
      operatingSystem: "Any (web browser)",
      isAccessibleForFree: true,
      typicalAgeRange: "5-10",
      educationalUse: "Practice",
      learningResourceType: "Game",
      about: OPERATIONS.map((op) => home.ops[op]),
      image: `${siteUrl}${ogImage.url}`,
      offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: locale,
      mainEntity: home.faq.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        // JSON-LD is built from our own static dictionaries, not user input.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      {/*
        Hero.
        Phones/tablets: text on top; the portrait picture is pinned to the bottom and
        pb-[112vw] keeps its drawing (below the empty sky) clear of the text. Any extra
        height above the picture is filled with its own sky colors, so it looks seamless.
        Laptops: the landscape picture keeps its ratio; the text sits in its empty sky.
      */}
      <section
        aria-labelledby="hero-title"
        className="relative isolate overflow-hidden bg-[linear-gradient(to_right,#c2e5fd,#d1e5fd_50%,#a5dffd)] pb-[112vw] lg:aspect-[1672/941] lg:pb-0"
      >
        <HeroPicture />
        <div className="relative mx-auto max-w-6xl px-4 pt-8 sm:pt-12 lg:pt-[4vw]">
          <div className="max-w-xl lg:max-w-[36vw] xl:max-w-[34vw]">
            <p className="inline-block rounded-full bg-white/80 px-4 py-1.5 font-bold text-sun-dark shadow-sm">
              {home.eyebrow}
            </p>
            <h1
              id="hero-title"
              className="mt-4 font-display text-[2.6rem] leading-[1.05] font-extrabold text-ink sm:text-6xl lg:text-[3.6vw] 2xl:text-7xl"
            >
              {home.title}
            </h1>
            <p className="mt-3 text-lg text-ink-soft sm:text-xl lg:max-w-[30vw] lg:text-[1.3vw] 2xl:text-2xl">
              {home.lead}
            </p>
            <Link
              href={`/${locale}/play`}
              className="btn-candy mt-6 bg-coral px-8 py-5 text-2xl [--shade:var(--color-coral-dark)] lg:mt-[2vw]"
            >
              {home.cta} <span aria-hidden>🚀</span>
            </Link>
          </div>
        </div>
      </section>

      {/* How to play */}
      <section aria-labelledby="how-title" className="mx-auto max-w-6xl px-4 py-14">
        <h2 id="how-title" className="text-center font-display text-4xl font-extrabold">
          {home.howTitle}
        </h2>
        <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {home.steps.map((step, i) => (
            <li key={step.title} className="card relative p-6 pt-10">
              <span
                aria-hidden
                className={`absolute -top-6 left-6 grid size-12 place-items-center rounded-2xl font-display text-2xl font-extrabold shadow-md ${STEP_COLORS[i]}`}
              >
                {i + 1}
              </span>
              <h3 className="font-display text-2xl font-bold">{step.title}</h3>
              <p className="mt-2 text-ink-soft">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Operations */}
      <section aria-labelledby="ops-title" className="relative bg-white py-14">
        <FloatingNumber src={one} className="top-8 left-6 w-14" />
        <FloatingNumber src={nine} className="right-8 bottom-8 w-16 [animation-delay:-3s]" />
        <div className="mx-auto max-w-6xl px-4">
          <h2 id="ops-title" className="text-center font-display text-4xl font-extrabold">
            {home.opsTitle}
          </h2>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {OPERATIONS.map((op) => (
              <li key={op} className={`rounded-[1.75rem] p-6 text-center ${OP_CARD[op]}`}>
                <Image
                  src={OP_IMAGES[op]}
                  alt=""
                  width={88}
                  height={88}
                  className="mx-auto h-22 w-auto animate-wiggle"
                />
                <h3 className="mt-4 font-display text-2xl font-bold">{home.ops[op]}</h3>
                <p className="mt-1 text-ink-soft">{home.opsText[op]}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Parents */}
      <section aria-labelledby="parents-title" className="mx-auto max-w-6xl px-4 py-14">
        <div className="card grid items-center gap-8 overflow-hidden p-6 md:grid-cols-2 md:p-10">
          <div>
            <h2 id="parents-title" className="font-display text-4xl font-extrabold">
              {home.parentsTitle}
            </h2>
            <ul className="mt-6 space-y-3">
              {home.parentsItems.map((item) => (
                <li key={item} className="flex gap-3 text-lg">
                  <span aria-hidden className="mt-0.5 text-grass">✔</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <Image
            src={boyAbacus}
            alt=""
            placeholder="blur"
            sizes="(min-width: 768px) 520px, 100vw"
            className="h-auto w-full rounded-3xl"
          />
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-title" className="mx-auto max-w-3xl px-4 py-6">
        <h2 id="faq-title" className="text-center font-display text-4xl font-extrabold">
          {home.faqTitle}
        </h2>
        <div className="mt-8 space-y-4">
          {home.faq.map((item) => (
            <details key={item.q} className="card group p-5 open:pb-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-xl font-bold">
                {item.q}
                <span
                  aria-hidden
                  className="grid size-9 shrink-0 place-items-center rounded-full bg-sky-light text-sky-dark transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 text-lg text-ink-soft">{item.a}</p>
            </details>
          ))}
        </div>
        <p className="mt-12 text-center">
          <Link
            href={`/${locale}/play`}
            className="btn-candy bg-grass px-8 py-5 text-2xl [--shade:var(--color-grass-dark)]"
          >
            {home.cta}
          </Link>
        </p>
      </section>
    </>
  );
}
