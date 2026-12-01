import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/json-ld";
import HomeContainer from "@/containers/home";
import { HOME_SEO } from "@/config/seo";
import { getHomePageContent } from "@/lib/services/pages";
import { getCompanies } from "@/lib/services/services-page";
import { getStrapiBlurDataURL } from "@/lib/getImage";
import { orNotFound } from "@/lib/api/fetchAPI";
import { buildMeta, profilePageJsonLd } from "@/lib/metadata";

export default async function Home() {
  const [content, companies] = await Promise.all([
    orNotFound(getHomePageContent()),
    getCompanies(),
  ]);
  if (!content) {
    notFound();
  }

  const blurDataURL = await getStrapiBlurDataURL(content.hero_image);

  return (
    <>
      {/* The Person it is about (photo included) is in the root layout */}
      <JsonLd data={profilePageJsonLd(content.updatedAt || undefined)} />
      <HomeContainer
        content={{ ...content, hero_image: { ...content.hero_image, blurDataURL } }}
        companies={companies.filter((company) => company.featured)}
      />
    </>
  );
}

export function generateMetadata(): Promise<Metadata> {
  // The title already names the site; the OG image is the Site Settings default
  return buildMeta({ ...HOME_SEO, path: "/", absoluteTitle: true });
}
