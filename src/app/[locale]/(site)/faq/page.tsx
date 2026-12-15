import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import FinalBanner from "@/components/FinalBanner";
import { FAQ_GROUPS, FAQ_ITEMS } from "@/content/faq";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata(locale, "faqPage.meta", "/faq");
}

export default async function FaqPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("faqPage");
  const tc = await getTranslations("landing.common");

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      url: absoluteUrl("/faq", locale),
      mainEntity: FAQ_ITEMS.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: tc("breadcrumbHome"), item: absoluteUrl("/", locale) },
        { "@type": "ListItem", position: 2, name: t("title"), item: absoluteUrl("/faq", locale) },
      ],
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="bg-gradient-to-b from-surface to-white py-16 sm:py-20">
        <div className="container-page text-center max-w-2xl mx-auto">
          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-navy">{t("title")}</h1>
          <p className="mt-4 text-navy/70">{t("subtitle")}</p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="container-page max-w-3xl mx-auto space-y-12">
          {FAQ_GROUPS.map((group) => (
            <div key={group.title}>
              <h2 className="font-heading text-2xl font-bold text-navy">{group.title}</h2>
              <div className="mt-6 space-y-6">
                {group.items.map((item) => (
                  <div key={item.q} className="rounded-xl border border-navy/10 bg-white p-5">
                    <h3 className="font-heading font-semibold text-navy">{item.q}</h3>
                    <p className="mt-2 text-sm sm:text-base text-navy/70 leading-relaxed">{item.a}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <FinalBanner title={tc("ctaTitle")} subtitle={tc("ctaSubtitle")} ctaLabel={tc("ctaButton")} ctaHref="/contact" />
    </>
  );
}
