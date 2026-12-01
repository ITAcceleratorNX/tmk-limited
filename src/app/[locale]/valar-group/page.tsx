import { JsonLd } from "@/components/JsonLd";
import { PageShell } from "@/components/PageShell";
import { CompanyView } from "@/components/views/CompanyView";
import { ExtraSpacePhotos } from "@/components/views/ExtraSpacePhotos";
import { resolveLocale } from "@/lib/page";
import { breadcrumbJsonLd, crumbsFor, pageMetadata, servicesJsonLd } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/valar-group">) {
  return pageMetadata(await resolveLocale(params), "valar");
}

export default async function Page({ params }: PageProps<"/[locale]/valar-group">) {
  const locale = await resolveLocale(params);
  return (
    <PageShell locale={locale} page="valar" hero>
      <JsonLd data={[breadcrumbJsonLd(locale, crumbsFor(locale, "valar")), ...servicesJsonLd(locale, "valar")]} />
      <CompanyView company="valar">
        <ExtraSpacePhotos />
      </CompanyView>
    </PageShell>
  );
}
