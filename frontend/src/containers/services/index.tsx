import MotionGrid from "@/components/motion-grid";
import TitleSection from "@/components/title-section";
import { PAGE_SEO } from "@/config/seo";
import { SERVICE_AUDIENCES } from "@/config/services";
import { cn } from "@/lib/utils";
import type { ICompany, IService, IServicesPage } from "@/types";
import AudienceTabs from "./audience-tabs";
import CompaniesSection from "./companies-section";
import ServiceCard from "./service-card";
import ServicesCta from "./services-cta";

interface IServicesContainerProps {
  content: IServicesPage;
  services: IService[];
  companies: ICompany[];
}

// Two columns from 600px; an odd last card spans both. Three columns from 1200px when the cards
// fill whole rows of three, so four cards stay a 2 × 2 grid.
const GRID_CLASS_NAME =
  "gap-4 sm:grid-cols-2 sm:gap-6 md:grid-cols-2 sm:[&>:last-child:nth-child(odd)]:col-span-2";
const GRID_THREE_CLASS_NAME = "lg:grid-cols-3 lg:[&>:last-child:nth-child(odd)]:col-span-1";

function ServicesPanel({
  id,
  heading,
  intro,
  services,
}: {
  id: string;
  heading: string;
  intro: string | null;
  services: IService[];
}) {
  return (
    <section aria-labelledby={`${id}-heading`} className="flex flex-col gap-6">
      <h2 id={`${id}-heading`} className="sr-only">
        {heading}
      </h2>
      {intro && (
        <p className="type-body-large text-on-surface-variant text-center text-pretty">{intro}</p>
      )}
      <MotionGrid
        className={cn(GRID_CLASS_NAME, services.length % 3 === 0 && GRID_THREE_CLASS_NAME)}
      >
        {services.map((service) => (
          <ServiceCard key={service.documentId} {...service} />
        ))}
      </MotionGrid>
    </section>
  );
}

export default function ServicesContainer({
  content,
  services,
  companies,
}: IServicesContainerProps) {
  const intros = {
    organizations: content.organizations_intro,
    individuals: content.individuals_intro,
  };
  const panels = SERVICE_AUDIENCES.map((audience) => ({
    ...audience,
    services: services.filter((service) => service.audience === audience.id),
  }))
    .filter((audience) => audience.services.length > 0)
    .map((audience) => ({
      id: audience.id,
      label: audience.label,
      panel: <ServicesPanel {...audience} intro={intros[audience.id]} />,
    }));

  // <main> is the (client) template's
  return (
    <>
      <TitleSection
        as="h1"
        text={content.page_title}
        backgroundText={content.page_title_background}
        subtitle={PAGE_SEO.SERVICES.subtitle}
      />
      <div className="container flex flex-col gap-16 pb-8 sm:gap-24 sm:pb-12">
        {panels.length > 1 ? (
          <AudienceTabs tabs={panels} label="Who the services are for" />
        ) : (
          panels[0]?.panel
        )}

        <CompaniesSection
          title={content.companies_title}
          intro={content.companies_intro}
          companies={companies}
        />

        <ServicesCta title={content.cta_title} text={content.cta_text} />
      </div>
    </>
  );
}
