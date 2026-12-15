import { BLOG_ARTICLES } from "@/content/blog";
import { FAQ_GROUPS } from "@/content/faq";
import { SITE_ADDRESS_DAKAR, SITE_ADDRESS_HQ, SITE_EMAIL, SITE_FACEBOOK } from "@/lib/contact";
import { LANDINGS } from "@/lib/landings";
import { absoluteUrl, SITE_URL } from "@/lib/seo";
import { WHATSAPP_CN, WHATSAPP_SN, formatWhatsAppDisplay } from "@/lib/whatsapp";
import messages from "../../../messages/fr.json";

// Fichier /llms.txt : résumé du site en Markdown, au format proposé sur llmstxt.org,
// pour que les assistants IA comprennent vite qui est Union Transit et quelles pages citer.
export const dynamic = "force-static";

export function GET() {
  const landing = messages.landing as unknown as Record<string, { meta: { description: string } }>;
  const nav = messages.landing.common.nav as Record<string, string>;

  const lines: string[] = [
    "# Union Transit",
    "",
    "> Union Transit (Union Transit Group) est un transitaire et cargo spécialisé sur la ligne Chine Sénégal : fret aérien express (1 à 3 jours) et normal (7 à 10 jours), groupage maritime (LCL) et conteneur complet 20 ou 40 pieds (40 à 60 jours) depuis Guangzhou et Yiwu vers Dakar. L'entreprise propose aussi le sourcing de produits en Chine, le contrôle qualité avant expédition, le paiement des fournisseurs chinois (Alipay, WeChat, virement) et le regroupement gratuit des colis de plusieurs fournisseurs.",
    "",
    `- Siège social : ${SITE_ADDRESS_HQ}. Bureau à Dakar : ${SITE_ADDRESS_DAKAR}. Équipe et bureau en Chine (Guangzhou, Yiwu).`,
    `- Contact : WhatsApp ${formatWhatsAppDisplay(WHATSAPP_SN)} (Sénégal), ${formatWhatsAppDisplay(WHATSAPP_CN)} (Chine), e-mail ${SITE_EMAIL}.`,
    "- Dédouanement au Sénégal inclus dans le devis si le client le souhaite, sinon prix sans douane.",
    "- Devis écrit, sans frais cachés, sous 48 h maximum. Les prix dépendent du mode de transport, du poids, du volume, du type de marchandise et de la saison : ils ne sont pas publiés, il faut demander un devis.",
    "- Chaque envoi a un numéro de suivi. Pour le maritime, un point d'avancement est envoyé tous les 15 jours.",
    "- Clients : commerçants, entrepreneurs, e-commerçants, entreprises et particuliers au Sénégal.",
    `- Facebook : ${SITE_FACEBOOK}`,
    "",
    "## Services",
    "",
    ...LANDINGS.map((l) => `- [${nav[l.key]}](${absoluteUrl(l.href, "fr")}): ${landing[l.key].meta.description}`),
    `- [Tous les services](${absoluteUrl("/services", "fr")})`,
    "",
    "## Questions fréquentes",
    "",
    `Version web : ${absoluteUrl("/faq", "fr")}`,
    "",
  ];

  for (const group of FAQ_GROUPS) {
    lines.push(`### ${group.title}`, "");
    for (const item of group.items) {
      lines.push(`**${item.q}**`, item.a, "");
    }
  }

  lines.push(
    "## Guides (blog)",
    "",
    ...BLOG_ARTICLES.map((a) => `- [${a.title}](${SITE_URL}/fr/blog/${a.slug}): ${a.description}`),
    "",
    "## Pages utiles",
    "",
    `- [Demander un devis / contact](${absoluteUrl("/contact", "fr")})`,
    `- [Suivre une marchandise](${absoluteUrl("/tracking", "fr")})`,
    `- [À propos d'Union Transit](${absoluteUrl("/about", "fr")})`,
    "",
  );

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
