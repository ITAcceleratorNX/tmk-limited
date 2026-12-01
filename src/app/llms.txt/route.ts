import { getTranslations, pageKeys, pagePath, type Locale } from "@/lib/i18n";
import { absoluteUrl } from "@/lib/seo";
import { companyLinks, siteConfig, workflowContacts } from "@/lib/site";
import { workflowOffices } from "@/lib/workflow-offices";

/**
 * /llms.txt (llmstxt.org): a plain-text map of the site for AI assistants and AI search.
 * Built from the same dictionaries as the pages, so it never contradicts the site.
 */
export const dynamic = "force-static";

const languageName: Record<Locale, string> = { ru: "Русский", kz: "Қазақша", en: "English" };

function pageLinks(locale: Locale) {
  const t = getTranslations(locale);
  return pageKeys
    .map((page) => `- [${t.meta[page].title}](${absoluteUrl(pagePath(page, locale))}): ${t.meta[page].description}`)
    .join("\n");
}

function build() {
  const ru = getTranslations("ru");
  const c = ru.companies;
  const offices = workflowOffices
    .map((o) => `- ${o.name.ru} — ${o.address.ru}${o.officeClass ? `, класс ${o.officeClass}` : ""}${o.url ? ` (${o.url})` : ""}`)
    .join("\n");

  return `# ${siteConfig.name}

> ${ru.meta.home.description}

${ru.hero.subtitle}

## Компании холдинга

- [${c.workflow.name}](${absoluteUrl(pagePath("workflow", "ru"))}): ${c.workflow.intro} Сайт: ${companyLinks.workflow.site}
- [${c.valar.name}](${absoluteUrl(pagePath("valar", "ru"))}): ${c.valar.intro} Сайт: ${companyLinks.extraspace.site}
- [${c.technohorizon.name}](${absoluteUrl(pagePath("technohorizon", "ru"))}): ${c.technohorizon.intro} Сайт: ${companyLinks.technohorizon.site}
- [${c.qaitadan.name}](${absoluteUrl(pagePath("qaitadan", "ru"))}): ${c.qaitadan.intro} Instagram: ${companyLinks.qaitadan.site}

## Офисы Workflow

${offices}

Телефон Workflow: ${workflowContacts.phoneDisplay}

## Контакты и реквизиты

- Телефон: ${siteConfig.phoneDisplay}
- E-mail: ${siteConfig.email}
- Адрес: ${ru.contact.addressLine1} ${ru.contactsPage.addressLine}
- ${ru.requisites.legalName}, ${ru.requisites.binLabel} ${siteConfig.legal.bin}
- Instagram: ${siteConfig.instagram}

## Страницы — ${languageName.ru}

${pageLinks("ru")}

## Pages — ${languageName.en}

${pageLinks("en")}

## Беттер — ${languageName.kz}

${pageLinks("kz")}
`;
}

export function GET() {
  return new Response(build(), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
