import { notFound } from "next/navigation";
import { visibleServices } from "@/content/site";
import { ui } from "@/content/ui";
import { PageHero, ServiceCard } from "@/components/ui";
import { breadcrumbSchema, JsonLd } from "@/lib/schema";
import { isLocale, pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/services">) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  return pageMeta(lang, "/services");
}

export default async function Services({ params }: PageProps<"/[lang]/services">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <>
      <JsonLd data={breadcrumbSchema(lang, [ui.nav.services[lang], "/services"])} />
      <PageHero lang={lang} eyebrow={ui.sections.servicesEyebrow[lang]} title={lang === "hi" ? "सीतामढ़ी में हमारी सेवाएँ" : "Our services in Sitamarhi"} lead={ui.pages.servicesLead[lang]} />
      <section className="mx-auto grid max-w-7xl gap-5 px-5 py-20 sm:grid-cols-2 lg:grid-cols-4">
        {visibleServices().map((s, i) => (
          <div key={s.slug} className="reveal flex" style={{ "--d": `${(i % 4) * 90}ms` } as React.CSSProperties}>
            <ServiceCard s={s} lang={lang} />
          </div>
        ))}
      </section>
    </>
  );
}
