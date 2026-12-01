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

/**
 * A company logo as a silhouette in the current text colour (a CSS mask), so every logo matches
 * the palette in both themes. In the light theme the original colours fade in while the closest
 * `group` is hovered (dark logos would vanish on the dark surfaces). Decorative: name it nearby.
 */
export default function CompanyLogo({ logo, height, maxWidth, className }: CompanyLogoProps) {
  const ratio = logo.width && logo.height ? logo.width / logo.height : 1;
  const width = Math.min(maxWidth, Math.round(height * ratio));
  const { props } = getImageProps({
    src: logo.url,
    alt: "",
    width,
    height: Math.round(width / ratio),
  });

  return (
    <span className={cn("relative block shrink-0", className)} style={{ width, height }}>
      {/* The optimizer's same-origin URL (SVGs too, next.config.mjs): masks are fetched with CORS */}
      <span
        aria-hidden="true"
        className="ease-standard absolute inset-0 bg-current mask-contain mask-center mask-no-repeat transition-opacity duration-200 group-hover:opacity-0 motion-reduce:transition-none dark:group-hover:opacity-100"
        style={{ maskImage: `url("${props.src}")` }}
      />
      {/* eslint-disable-next-line @next/next/no-img-element -- the props come from getImageProps */}
      <img
        {...props}
        alt=""
        draggable={false}
        className="ease-standard absolute inset-0 size-full object-contain opacity-0 transition-opacity duration-200 select-none group-hover:opacity-100 motion-reduce:transition-none dark:group-hover:opacity-0"
      />
    </span>
  );
}
