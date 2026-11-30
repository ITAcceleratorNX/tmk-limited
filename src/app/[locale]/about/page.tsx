import { JsonLd } from "@/components/JsonLd";
import { PageShell } from "@/components/PageShell";
import { AboutView } from "@/components/views/AboutView";
import { resolveLocale } from "@/lib/page";
import { breadcrumbJsonLd, crumbsFor, organizationJsonLd, pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/about">) {
  return pageMetadata(await resolveLocale(params), "about");
}

export default async function Page({ params }: PageProps<"/[locale]/about">) {
  const locale = await resolveLocale(params);
  return (
    <PageShell locale={locale} page="about" hero>
      <JsonLd data={[organizationJsonLd(locale), breadcrumbJsonLd(locale, crumbsFor(locale, "about"))]} />
      <AboutView />
    </PageShell>
  );
}
