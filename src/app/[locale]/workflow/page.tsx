import { JsonLd } from "@/components/JsonLd";
import { PageShell } from "@/components/PageShell";
import { CompanyView } from "@/components/views/CompanyView";
import { WorkflowBlocks } from "@/components/views/WorkflowBlocks";
import { resolveLocale } from "@/lib/page";
import { breadcrumbJsonLd, crumbsFor, pageMetadata, servicesJsonLd, workflowJsonLd } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/workflow">) {
  return pageMetadata(await resolveLocale(params), "workflow");
}

export default async function Page({ params }: PageProps<"/[locale]/workflow">) {
  const locale = await resolveLocale(params);
  return (
    <PageShell locale={locale} page="workflow" hero>
      <JsonLd data={[breadcrumbJsonLd(locale, crumbsFor(locale, "workflow")), workflowJsonLd(locale), ...servicesJsonLd(locale, "workflow")]} />
      <CompanyView company="workflow">
        <WorkflowBlocks />
      </CompanyView>
    </PageShell>
  );
}
