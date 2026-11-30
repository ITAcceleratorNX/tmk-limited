import { JsonLd } from "@/components/JsonLd";
import { PageShell } from "@/components/PageShell";
import { PolicyPage } from "@/components/PolicyPage";
import { resolveLocale } from "@/lib/page";
import { breadcrumbJsonLd, crumbsFor, pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/policy">) {
  return pageMetadata(await resolveLocale(params), "policy");
}

export default async function Page({ params }: PageProps<"/[locale]/policy">) {
  const locale = await resolveLocale(params);
  return (
    <PageShell locale={locale} page="policy">
      <JsonLd data={breadcrumbJsonLd(locale, crumbsFor(locale, "policy"))} />
      <PolicyPage />
    </PageShell>
  );
}
