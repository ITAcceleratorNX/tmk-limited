import type { ExternalCompanyLink } from "@/lib/i18n/types";

/** External link to a holding company's site/Instagram: new tab, tracked as click_company_site. */
export function CompanyLink({
  link,
  className,
  children,
}: {
  link: ExternalCompanyLink;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <a href={link.href} target="_blank" rel="noopener" data-company={link.company} className={className}>
      {children ?? link.label}
    </a>
  );
}
