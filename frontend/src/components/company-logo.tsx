import { useId } from "react";
import { getImageProps } from "next/image";
import { cn } from "@/lib/utils";
import type { ICompany } from "@/types";

interface CompanyLogoProps {
  logo: ICompany["logo"];
  /** Rendered height in px; the width follows the logo's aspect ratio up to `maxWidth` */
  height: number;
  maxWidth: number;
  className?: string;
}

// Ink opacity = alpha × min(1, 2 × (1 − luminance)): white details and backgrounds drop out,
// colour and dark parts become ink
const INK_MATRIX = "0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -0.4252 -1.4304 -0.1444 0 2";

/**
 * A company logo in the current text colour (an SVG filter), so every logo matches the palette in
 * both themes while keeping its inner details. In the light theme the original colours fade in
 * while the closest `group` is hovered (dark logos would vanish on the dark surfaces).
 * Decorative: name it nearby.
 */
export default function CompanyLogo({ logo, height, maxWidth, className }: CompanyLogoProps) {
  const filterId = useId();
  const ratio = logo.width && logo.height ? logo.width / logo.height : 1;
  const width = Math.min(maxWidth, Math.round(height * ratio));
  // `src` is the 2x candidate; both layers share it, so each logo downloads once
  const {
    props: { src },
  } = getImageProps({ src: logo.url, alt: "", width, height: Math.round(width / ratio) });
  const fade =
    "ease-standard transition-opacity duration-200 motion-reduce:transition-none select-none";

  return (
    <svg
      aria-hidden="true"
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className={cn("block shrink-0", className)}
    >
      <filter id={filterId} colorInterpolationFilters="sRGB">
        <feColorMatrix type="matrix" values={INK_MATRIX} result="ink" />
        <feComposite in="ink" in2="SourceAlpha" operator="in" result="shape" />
        <feFlood floodColor="currentColor" />
        <feComposite in2="shape" operator="in" />
      </filter>
      <image
        href={src}
        width="100%"
        height="100%"
        filter={`url(#${filterId})`}
        className={cn(fade, "group-hover:opacity-0 dark:group-hover:opacity-100")}
      />
      <image
        href={src}
        width="100%"
        height="100%"
        className={cn(fade, "opacity-0 group-hover:opacity-100 dark:group-hover:opacity-0")}
      />
    </svg>
  );
}
