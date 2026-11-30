import { getImageProps } from "next/image";
import heroDesktop from "@/assets/hero-girl-home-desktop.png";
import heroPhone from "@/assets/hero-girl-home-phone.png";

/** Breakpoint where the landscape (laptop) picture replaces the portrait (phone) one. */
export const HERO_DESKTOP_MEDIA = "(min-width: 1024px)";

/**
 * Art-directed hero background: a portrait picture for phones and tablets,
 * a landscape one for laptops. The browser downloads only the one it shows,
 * optimized to AVIF/WebP at the right width.
 */
export function HeroPicture() {
  const common = { alt: "", sizes: "100vw" };
  const {
    props: { srcSet: desktopSrcSet },
  } = getImageProps({ ...common, src: heroDesktop });
  const {
    props: { srcSet: phoneSrcSet, ...rest },
  } = getImageProps({ ...common, src: heroPhone });

  return (
    <picture>
      <source media={HERO_DESKTOP_MEDIA} srcSet={desktopSrcSet} sizes="100vw" />
      <img
        {...rest}
        alt=""
        srcSet={phoneSrcSet}
        loading="eager"
        fetchPriority="high"
        // Phones: natural size, pinned to the bottom (never zoomed or cropped).
        // Laptops: covers the whole hero, which keeps the picture's ratio.
        className="absolute inset-x-0 bottom-0 h-auto w-full lg:top-0 lg:h-full lg:object-cover lg:object-bottom"
      />
    </picture>
  );
}
