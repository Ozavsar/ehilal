import CompanyLogo from "@/components/company-logo";
import { Card } from "@/components/ui/card";
import { COMPANIES_ANCHOR, COMPANY_RELATIONS, SERVICE_CATEGORIES } from "@/config/services";
import type { ICompany } from "@/types";

interface CompaniesSectionProps {
  title: string;
  intro: string | null;
  companies: ICompany[];
}

// A client shows what she did for it; a team she founded or worked in shows that role
const relationLabel = ({ relation, categories }: ICompany) =>
  relation === "client" && categories.length > 0
    ? categories.map((category) => SERVICE_CATEGORIES[category].label).join(" · ")
    : COMPANY_RELATIONS[relation];

function CompanyTile(company: ICompany) {
  const { name, logo, url } = company;
  return (
    <Card
      interactive={Boolean(url)}
      className="group dark:bg-surface-container-low items-center gap-4 px-3 py-6 text-center"
    >
      <CompanyLogo logo={logo} height={40} maxWidth={144} className="text-on-surface-variant" />
      <div className="flex flex-col gap-1">
        {url ? (
          // Stretched over the tile, so the whole tile is the link
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="type-title-small text-on-surface after:absolute after:inset-0 after:rounded-[inherit]"
          >
            {name}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        ) : (
          <span className="type-title-small text-on-surface">{name}</span>
        )}
        <span className="type-label-medium text-on-surface-variant">{relationLabel(company)}</span>
      </div>
    </Card>
  );
}

export default function CompaniesSection({ title, intro, companies }: CompaniesSectionProps) {
  if (companies.length === 0) return null;

  return (
    <section
      id={COMPANIES_ANCHOR}
      aria-labelledby="companies-heading"
      className="flex scroll-mt-8 flex-col gap-8"
    >
      <div className="mx-auto flex max-w-2xl flex-col gap-2 text-center">
        <h2 id="companies-heading" className="type-headline-medium sm:type-headline-large">
          {title}
        </h2>
        {intro && <p className="type-body-large text-on-surface-variant text-pretty">{intro}</p>}
      </div>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-6">
        {companies.map((company) => (
          <li key={company.documentId}>
            <CompanyTile {...company} />
          </li>
        ))}
      </ul>
    </section>
  );
}
