import { notFound } from "next/navigation";
import { SERVICE_CATEGORIES } from "@/config/services";
import type {
  ICompany,
  IService,
  IServicesPage,
  IStrapiCollectionResponse,
  IStrapiCompany,
  IStrapiResponse,
  IStrapiService,
  ServiceCategory,
} from "@/types";
import { fetchAPI, orFallback } from "../api/fetchAPI";

// Same tags as MODEL_TAGS in app/api/revalidate and the sitemap
export const SERVICES_TAGS = {
  page: "services-page",
  services: "services",
  companies: "companies",
} as const;

const CATEGORIES = Object.keys(SERVICE_CATEGORIES) as ServiceCategory[];
// More than the page will ever list: one request, no pagination
const ALL = { start: 0, limit: 100 };

/** The services page single type; 404 until it is published. */
export async function getServicesPageContent(): Promise<IServicesPage> {
  const response = await orFallback(
    fetchAPI<IStrapiResponse<IServicesPage>>(
      "/services-page",
      {
        fields: [
          "page_title",
          "page_title_background",
          "organizations_intro",
          "individuals_intro",
          "companies_title",
          "companies_intro",
          "cta_title",
          "cta_text",
          "updatedAt",
        ],
      },
      { tags: [SERVICES_TAGS.page] },
    ),
    null,
  );
  if (!response?.data) notFound();
  return response.data;
}

// One offering per line; a leading "-", "*" or "•" typed out of habit is dropped
const toOfferings = (text: string | null) =>
  (text ?? "")
    .split(/\r?\n/)
    .map((line) => line.replace(/^\s*[-*•]\s*/, "").trim())
    .filter(Boolean);

/** Published services in their set order; empty when there are none (or the token can't read them). */
export async function getServices(): Promise<IService[]> {
  const response = await orFallback(
    fetchAPI<IStrapiCollectionResponse<IStrapiService>>(
      "/services",
      {
        fields: ["audience", "category", "title", "summary", "offerings", "updatedAt"],
        sort: ["order:asc", "title:asc"],
        pagination: ALL,
      },
      { tags: [SERVICES_TAGS.services] },
    ),
    null,
  );
  return (response?.data ?? []).map(({ offerings, ...service }) => ({
    ...service,
    offerings: toOfferings(offerings),
  }));
}

/** Published companies with a logo, in their set order (also the home page strip). */
export async function getCompanies(): Promise<ICompany[]> {
  const response = await orFallback(
    fetchAPI<IStrapiCollectionResponse<IStrapiCompany>>(
      "/companies",
      {
        fields: ["name", "url", "relation", "featured", "updatedAt", ...CATEGORIES],
        populate: { logo: { fields: ["url", "width", "height"] } },
        sort: ["order:asc", "name:asc"],
        pagination: ALL,
      },
      { tags: [SERVICES_TAGS.companies] },
    ),
    null,
  );
  return (response?.data ?? []).flatMap((company) =>
    company.logo
      ? [
          {
            id: company.id,
            documentId: company.documentId,
            updatedAt: company.updatedAt,
            name: company.name,
            logo: company.logo,
            url: company.url || null,
            relation: company.relation,
            categories: CATEGORIES.filter((category) => company[category]),
            featured: Boolean(company.featured),
          },
        ]
      : [],
  );
}
