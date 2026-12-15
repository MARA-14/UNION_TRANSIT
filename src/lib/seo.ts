import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { getPathname } from "@/i18n/navigation";
import { routing, type StaticPathnames } from "@/i18n/routing";
import { SITE_ADDRESS_DAKAR, SITE_ADDRESS_HQ, SITE_EMAIL, SITE_FACEBOOK, SITE_TIKTOK } from "@/lib/contact";
import { WHATSAPP_CN, WHATSAPP_SN } from "@/lib/whatsapp";

// Domaine de production : sert aux URLs canoniques, au sitemap et aux balises hreflang.
export const SITE_URL = "https://uniontransitgroup.com";

// Code fourni par Google Search Console (méthode « Balise HTML »).
export const GOOGLE_SITE_VERIFICATION = "SKJ6TaFiJp--4gKigOlHpF6hID_e6z9pZKZvxIG7X7Y";

// Code fourni par Bing Webmaster Tools (méthode « Balise Meta » : msvalidate.01).
export const BING_SITE_VERIFICATION = "F7785E37DE035B3DC98C30849F3B2016";

// Pages publiques à faire indexer (réclamation, CGU, confidentialité restent indexables mais en priorité basse).
export const INDEXED_PAGES: { href: StaticPathnames; priority: number }[] = [
  { href: "/", priority: 1 },
  { href: "/services", priority: 0.9 },
  { href: "/cargo-chine-senegal", priority: 0.9 },
  { href: "/fret-aerien-chine-dakar", priority: 0.9 },
  { href: "/groupage-maritime-chine-dakar", priority: 0.9 },
  { href: "/conteneur-chine-dakar", priority: 0.9 },
  { href: "/achat-sourcing-chine", priority: 0.8 },
  { href: "/ecommerce-chine-senegal", priority: 0.8 },
  { href: "/blog", priority: 0.7 },
  { href: "/faq", priority: 0.8 },
  { href: "/contact", priority: 0.8 },
  { href: "/about", priority: 0.7 },
  { href: "/tracking", priority: 0.5 },
  { href: "/claim", priority: 0.3 },
  { href: "/privacy", priority: 0.1 },
  { href: "/terms", priority: 0.1 },
];

export function absoluteUrl(href: StaticPathnames, locale: string) {
  const path = getPathname({ href, locale });
  return `${SITE_URL}${path === `/${locale}/` ? `/${locale}` : path}`;
}

export function languageAlternates(href: StaticPathnames) {
  const languages: Record<string, string> = {};
  for (const locale of routing.locales) {
    languages[locale] = absoluteUrl(href, locale);
  }
  languages["x-default"] = absoluteUrl(href, routing.defaultLocale);
  return languages;
}

// Métadonnées d'une page : titre et description traduits, URL canonique et hreflang.
export async function pageMetadata(
  locale: string,
  namespace: string,
  href: StaticPathnames,
): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace });
  const url = absoluteUrl(href, locale);
  return {
    title: t("title"),
    description: t("description"),
    alternates: { canonical: url, languages: languageAlternates(href) },
    openGraph: {
      title: t("title"),
      description: t("description"),
      url,
      siteName: "Union Transit",
      locale: "fr_SN",
      type: "website",
      images: [{ url: "/logo.png", alt: "Union Transit" }],
    },
  };
}

// Données structurées (schema.org) décrivant l'entreprise pour Google.
export function organizationJsonLd(locale: string) {
  const description =
    "Transitaire et cargo entre la Chine (Guangzhou, Yiwu) et le Sénégal (Dakar) : fret aérien express et normal, groupage maritime, conteneur complet, sourcing, contrôle qualité et paiement des fournisseurs.";
  const service = (name: string, href: StaticPathnames) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name, url: absoluteUrl(href, locale) },
  });
  const organization = {
    "@type": ["Organization", "LocalBusiness"],
    "@id": `${SITE_URL}/#organization`,
    name: "Union Transit",
    alternateName: ["Union Transit Group", "UTG Cargo"],
    url: `${SITE_URL}/${locale}`,
    logo: `${SITE_URL}/logo.png`,
    sameAs: [SITE_FACEBOOK, SITE_TIKTOK],
    image: `${SITE_URL}/logo.png`,
    description,
    email: SITE_EMAIL,
    telephone: `+${WHATSAPP_SN}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_ADDRESS_HQ.split(", Kaolack")[0],
      addressLocality: "Kaolack",
      addressCountry: "SN",
    },
    areaServed: [
      { "@type": "Country", name: "Senegal" },
      { "@type": "Country", name: "China" },
    ],
    department: {
      "@type": "LocalBusiness",
      name: "Union Transit — bureau de Dakar",
      parentOrganization: { "@id": `${SITE_URL}/#organization` },
      telephone: `+${WHATSAPP_SN}`,
      address: {
        "@type": "PostalAddress",
        streetAddress: SITE_ADDRESS_DAKAR.split(", Dakar")[0],
        addressLocality: "Dakar",
        addressCountry: "SN",
      },
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: `+${WHATSAPP_SN}`,
        contactType: "customer service",
        areaServed: "SN",
        availableLanguage: ["French", "English", "Wolof"],
      },
      {
        "@type": "ContactPoint",
        telephone: `+${WHATSAPP_CN}`,
        contactType: "customer service",
        areaServed: "CN",
        availableLanguage: ["French", "English", "Chinese"],
      },
    ],
    knowsAbout: [
      "Cargo Chine Sénégal",
      "Fret aérien Chine Dakar",
      "Fret maritime Chine Dakar",
      "Groupage conteneur LCL",
      "Conteneur complet FCL",
      "Sourcing en Chine",
      "Transitaire Chine Sénégal",
      "Paiement de fournisseurs chinois",
      "Dédouanement au Sénégal",
      "Contrôle qualité en Chine",
    ],
    slogan: "Le cargo associé de votre business.",
    knowsLanguage: ["fr", "en", "wo", "zh"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services Chine → Sénégal",
      itemListElement: [
        service("Cargo Chine Sénégal", "/cargo-chine-senegal"),
        service("Fret aérien Chine Dakar (express 1 à 3 jours, normal 7 à 10 jours)", "/fret-aerien-chine-dakar"),
        service("Groupage maritime Chine Dakar (LCL)", "/groupage-maritime-chine-dakar"),
        service("Conteneur complet Chine Dakar 20 et 40 pieds (FCL)", "/conteneur-chine-dakar"),
        service("Sourcing, achat et paiement de fournisseurs en Chine", "/achat-sourcing-chine"),
        service("Import pour e-commerce depuis la Chine", "/ecommerce-chine-senegal"),
      ],
    },
  };
  const website = {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: "Union Transit",
    inLanguage: "fr",
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
  return { "@context": "https://schema.org", "@graph": [organization, website] };
}
