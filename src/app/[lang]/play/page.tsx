import type { Metadata } from "next";
import { Game } from "@/components/game/Game";
import { getDictionary, getLocale } from "@/i18n/get-dictionary";
import { pageMetadata } from "@/i18n/seo";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const dict = await getDictionary();
  return pageMetadata(locale, dict, {
    path: "/play",
    title: dict.meta.playTitle,
    description: dict.meta.playDescription,
  });
}

export default async function PlayPage() {
  const dict = await getDictionary();
  return <Game dict={dict.play} />;
}
