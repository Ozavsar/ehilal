import type { Metadata } from "next";
import JsonLd from "@/components/json-ld";
import ServicesContainer from "@/containers/services";
import { INTERNAL_ROUTES } from "@/config/constants/app-routes";
import { PAGE_SEO } from "@/config/seo";
import { breadcrumbJsonLd, buildPageMeta, jsonLdGraph, serviceListJsonLd } from "@/lib/metadata";
import { getCompanies, getServices, getServicesPageContent } from "@/lib/services/services-page";

export default async function ServicesPage() {
  const [content, services, companies] = await Promise.all([
    getServicesPageContent(),
    getServices(),
    getCompanies(),
  ]);

  return (
    <>
      <JsonLd
        data={jsonLdGraph(
          breadcrumbJsonLd([
            { name: INTERNAL_ROUTES.SERVICES.label, path: INTERNAL_ROUTES.SERVICES.path },
          ]),
          serviceListJsonLd(services),
        )}
      />
      <ServicesContainer content={content} services={services} companies={companies} />
    </>
  );
}

export function generateMetadata(): Promise<Metadata> {
  return buildPageMeta(PAGE_SEO.SERVICES, INTERNAL_ROUTES.SERVICES.path);
}
