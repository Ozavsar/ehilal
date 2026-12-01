import type { IconName } from "@/components/icon-names";
import { INTERNAL_ROUTES } from "@/config/constants/app-routes";
import type { CompanyRelation, ServiceAudience, ServiceCategory } from "@/types";

// Fixed lists of the services page: the CMS picks one of these keys, the labels and icons are code

/** Tab order; `label` is the tab, `heading` the panel's (screen reader) heading */
export const SERVICE_AUDIENCES = [
  { id: "organizations", label: "Organizations", heading: "Services for organizations" },
  { id: "individuals", label: "Individuals", heading: "Services for individuals" },
] as const satisfies readonly { id: ServiceAudience; label: string; heading: string }[];

interface CategoryInfo {
  label: string;
  icon: IconName;
  /** Where the site already shows this kind of work */
  proof?: { label: string; href: string };
}

export const SERVICE_CATEGORIES = {
  software: { label: "Software", icon: "code" },
  training: {
    label: "Training",
    icon: "school",
    proof: { label: "See my courses", href: INTERNAL_ROUTES.COURSES.path },
  },
  consulting: { label: "Consulting", icon: "lightbulb" },
  speaking: {
    label: "Speaking",
    icon: "podium",
    proof: { label: "Past talks", href: INTERNAL_ROUTES.CONFERENCES.path },
  },
} as const satisfies Record<ServiceCategory, CategoryInfo>;

export const COMPANY_RELATIONS = {
  founder: "Co-founder",
  in_house: "In-house",
  client: "Client",
} as const satisfies Record<CompanyRelation, string>;

/** Anchor of the companies section (home page strip → services page) */
export const COMPANIES_ANCHOR = "companies";
