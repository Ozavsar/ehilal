import Link from "next/link";
import CompanyLogo from "@/components/company-logo";
import { Icon } from "@/components/icon";
import { INTERNAL_ROUTES } from "@/config/constants/app-routes";
import { COMPANIES_ANCHOR } from "@/config/services";
import { cn } from "@/lib/utils";
import type { ICompany } from "@/types";

interface CompaniesStripProps {
  companies: ICompany[];
  className?: string;
  style?: React.CSSProperties;
}

// The featured companies' logos under the hero's actions, linking to the full list
export default function CompaniesStrip({ companies, className, style }: CompaniesStripProps) {
  if (companies.length === 0) return null;

  return (
    <div className={cn("flex flex-col gap-4", className)} style={style}>
      <Link
        href={`${INTERNAL_ROUTES.SERVICES.path}#${COMPANIES_ANCHOR}`}
        className="group/link type-label-large text-on-surface-variant hover:text-primary ease-standard flex w-fit items-center gap-1 transition-colors duration-200"
      >
        Companies I&apos;ve worked with
        <Icon
          name="arrow_forward"
          className="ease-standard transition-transform duration-200 [--icon-size:18px] group-hover/link:translate-x-1 motion-reduce:transition-none"
        />
      </Link>
      <ul className="flex flex-wrap items-center gap-x-8 gap-y-4">
        {companies.map(({ documentId, name, logo }) => (
          <li key={documentId} className="group">
            <CompanyLogo
              logo={logo}
              height={28}
              maxWidth={120}
              className="text-on-surface-variant"
            />
            <span className="sr-only">{name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
