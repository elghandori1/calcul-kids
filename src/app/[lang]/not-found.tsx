import Image from "next/image";
import Link from "next/link";
import question from "@/assets/numbers/question.webp";
import { getDictionary, getLocale } from "@/i18n/get-dictionary";

export default async function NotFound() {
  const locale = await getLocale();
  const dict = await getDictionary();
  return (
    <div className="mx-auto max-w-xl px-4 py-16 text-center">
      <Image src={question} alt="" width={140} height={140} className="mx-auto animate-wiggle" />
      <h1 className="mt-6 font-display text-4xl font-extrabold">{dict.notFound.title}</h1>
      <p className="mt-3 text-xl text-ink-soft">{dict.notFound.text}</p>
      <Link
        href={`/${locale}`}
        className="btn-candy mt-8 bg-sky px-8 py-5 text-2xl [--shade:var(--color-sky-dark)]"
      >
        {dict.notFound.back}
      </Link>
    </div>
  );
}
