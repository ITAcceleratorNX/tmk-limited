import { JsonLd } from "@/components/JsonLd";
import { PageShell } from "@/components/PageShell";
import { CompanyView } from "@/components/views/CompanyView";
import { QaitadanWorks } from "@/components/views/QaitadanWorks";
import { resolveLocale } from "@/lib/page";
import { breadcrumbJsonLd, crumbsFor, pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/qaitadan-creative-partners">) {
  return pageMetadata(await resolveLocale(params), "qaitadan");
}

export default async function Page({ params }: PageProps<"/[locale]/qaitadan-creative-partners">) {
  const locale = await resolveLocale(params);
  return (
    <PageShell locale={locale} page="qaitadan" hero>
      <JsonLd data={breadcrumbJsonLd(locale, crumbsFor(locale, "qaitadan"))} />
      <CompanyView company="qaitadan">
        <QaitadanWorks />
      </CompanyView>
    </PageShell>
  );
}
