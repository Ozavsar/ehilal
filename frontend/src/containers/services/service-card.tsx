import Link from "next/link";
import { Icon } from "@/components/icon";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { INTERNAL_ROUTES } from "@/config/constants/app-routes";
import { SERVICE_CATEGORIES } from "@/config/services";
import type { IService } from "@/types";

// The contact form fills its subject from ?subject=
const contactHref = (subject: string) =>
  `${INTERNAL_ROUTES.CONTACT.path}?subject=${encodeURIComponent(subject)}`;

export default function ServiceCard({ category, title, summary, offerings }: IService) {
  const { label, icon, ...info } = SERVICE_CATEGORIES[category];
  const proof = "proof" in info ? info.proof : undefined;

  return (
    <Card className="gap-4 p-6">
      <div className="flex items-center gap-3">
        <span className="bg-secondary-container text-on-secondary-container flex size-12 shrink-0 items-center justify-center rounded-md">
          <Icon name={icon} />
        </span>
        <span className="type-label-large text-primary">{label}</span>
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="type-title-large text-on-surface">{title}</h3>
        <p className="type-body-medium text-on-surface-variant">{summary}</p>
      </div>
      {offerings.length > 0 && (
        <ul className="flex flex-col gap-2">
          {offerings.map((offering, index) => (
            <li key={index} className="type-body-medium text-on-surface flex gap-2">
              <Icon name="check" className="text-primary mt-0.5 [--icon-size:20px]" />
              {offering}
            </li>
          ))}
        </ul>
      )}
      <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
        <Button asChild variant="tonal" className="group pr-4">
          <Link href={contactHref(title)}>
            Ask about this
            <span className="sr-only">: {title}</span>
            <Icon
              name="arrow_forward"
              className="ease-standard transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none"
            />
          </Link>
        </Button>
        {proof && (
          <Button asChild variant="ghost">
            <Link href={proof.href}>{proof.label}</Link>
          </Button>
        )}
      </div>
    </Card>
  );
}
