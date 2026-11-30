import { AboutSection } from "@/components/AboutSection";
import { CompletedProjects } from "@/components/CompletedProjects";
import { ContactSection } from "@/components/ContactSection";
import { DirectionsSection } from "@/components/DirectionsSection";
import { Hero } from "@/components/Hero";
import { JsonLd } from "@/components/JsonLd";
import { PageShell } from "@/components/PageShell";
import { PartnerMarquee } from "@/components/PartnerMarquee";
import { resolveLocale } from "@/lib/page";
import { organizationJsonLd, pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]">) {
  return pageMetadata(await resolveLocale(params), "home");
}

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const locale = await resolveLocale(params);
  return (
    <PageShell locale={locale} page="home" hero>
      <JsonLd data={organizationJsonLd(locale)} />
      <main id="main-content">
        <Hero />
        <AboutSection />
        <DirectionsSection />
        <PartnerMarquee />
        <ContactSection />
        <CompletedProjects />
      </main>
    </PageShell>
  );
}
