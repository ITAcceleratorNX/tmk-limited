import { JsonLd } from "@/components/JsonLd";
import { PageShell } from "@/components/PageShell";
import { ContactsView } from "@/components/views/ContactsView";
import { resolveLocale } from "@/lib/page";
import { breadcrumbJsonLd, crumbsFor, pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/contacts">) {
  return pageMetadata(await resolveLocale(params), "contacts");
}

export default async function Page({ params }: PageProps<"/[locale]/contacts">) {
  const locale = await resolveLocale(params);
  return (
    <PageShell locale={locale} page="contacts">
      <JsonLd data={breadcrumbJsonLd(locale, crumbsFor(locale, "contacts"))} />
      <ContactsView />
    </PageShell>
  );
}
