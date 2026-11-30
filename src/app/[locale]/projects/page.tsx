import { JsonLd } from "@/components/JsonLd";
import { PageShell } from "@/components/PageShell";
import { ProjectsView } from "@/components/views/ProjectsView";
import { resolveLocale } from "@/lib/page";
import { breadcrumbJsonLd, crumbsFor, pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/projects">) {
  return pageMetadata(await resolveLocale(params), "projects");
}

export default async function Page({ params }: PageProps<"/[locale]/projects">) {
  const locale = await resolveLocale(params);
  return (
    <PageShell locale={locale} page="projects">
      <JsonLd data={breadcrumbJsonLd(locale, crumbsFor(locale, "projects"))} />
      <ProjectsView />
    </PageShell>
  );
}
