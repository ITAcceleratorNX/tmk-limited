import { JsonLd } from "@/components/JsonLd";
import { PageShell } from "@/components/PageShell";
import { CompanyView } from "@/components/views/CompanyView";
import { resolveLocale } from "@/lib/page";
import { breadcrumbJsonLd, crumbsFor, pageMetadata, servicesJsonLd } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/tmk-technohorizon-llp">) {
  return pageMetadata(await resolveLocale(params), "technohorizon");
}

export default async function Page({ params }: PageProps<"/[locale]/tmk-technohorizon-llp">) {
  const locale = await resolveLocale(params);
  return (
    <PageShell locale={locale} page="technohorizon" hero>
      <JsonLd data={[breadcrumbJsonLd(locale, crumbsFor(locale, "technohorizon")), ...servicesJsonLd(locale, "technohorizon")]} />
      <CompanyView company="technohorizon" />
    </PageShell>
  );
}
