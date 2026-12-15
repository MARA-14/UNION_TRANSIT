// Questions fréquentes (page /fr/questions-frequentes et fichier /llms.txt).
// Règle : réponses courtes, autonomes et vraies. Aucun prix ni chiffre qui ne figure pas déjà sur le site.
// Chaque réponse doit se comprendre seule, car les moteurs de recherche et les assistants IA la citent souvent hors contexte.
import { SITE_ADDRESS_DAKAR, SITE_ADDRESS_HQ, SITE_EMAIL } from "@/lib/contact";
import { WHATSAPP_CN, WHATSAPP_SN, formatWhatsAppDisplay } from "@/lib/whatsapp";

export type FaqItem = { q: string; a: string };
export type FaqGroup = { title: string; items: FaqItem[] };

export const FAQ_GROUPS: FaqGroup[] = [
  {
    title: "Union Transit en bref",
    items: [
      {
        q: "Qu'est-ce que Union Transit ?",
        a: "Union Transit est un transitaire et cargo spécialisé sur la ligne Chine Sénégal. L'entreprise expédie les marchandises de Chine (Guangzhou et Yiwu) vers Dakar par avion ou par bateau, et propose aussi le sourcing de produits, le contrôle qualité et le paiement des fournisseurs chinois.",
      },
      {
        q: "Où se trouve Union Transit ?",
        a: `Le siège social d'Union Transit se trouve au Sénégal : ${SITE_ADDRESS_HQ}. Union Transit a aussi un bureau à Dakar (${SITE_ADDRESS_DAKAR}), ainsi qu'une équipe et un bureau en Chine, qui réceptionnent les marchandises à Guangzhou et à Yiwu.`,
      },
      {
        q: "Pour qui travaille Union Transit ?",
        a: "Union Transit travaille pour les commerçants, les entrepreneurs, les e-commerçants, les entreprises et les particuliers qui veulent faire venir des marchandises de Chine au Sénégal.",
      },
      {
        q: "Comment contacter Union Transit ?",
        a: `Par WhatsApp au ${formatWhatsAppDisplay(WHATSAPP_SN)} (Sénégal) ou au ${formatWhatsAppDisplay(WHATSAPP_CN)} (Chine), par e-mail à ${SITE_EMAIL}, ou via le formulaire de devis du site uniontransitgroup.com.`,
      },
    ],
  },
  {
    title: "Délais Chine Sénégal",
    items: [
      {
        q: "Combien de temps met un colis de Chine au Sénégal par avion ?",
        a: "Avec Union Transit, le fret aérien express met 1 à 3 jours entre la Chine et Dakar, et le fret aérien normal 7 à 10 jours.",
      },
      {
        q: "Combien de temps met un conteneur de Chine à Dakar ?",
        a: "Un conteneur complet (20 ou 40 pieds) met en général 40 à 60 jours entre le départ et la mise à disposition à Dakar.",
      },
      {
        q: "Quel est le délai du groupage maritime Chine Dakar ?",
        a: "En groupage maritime (LCL), le bateau part quand le conteneur partagé est plein. Le délai dépend donc du remplissage du conteneur et de la date de départ : Union Transit le précise dans chaque devis, puis envoie un point d'avancement tous les 15 jours pendant le transport.",
      },
    ],
  },
  {
    title: "Prix et devis",
    items: [
      {
        q: "Combien coûte un cargo de Chine au Sénégal ?",
        a: "Le prix dépend du mode de transport (aérien express, aérien normal, groupage ou conteneur), du poids, du volume et du type de marchandise. Les tarifs changent aussi selon la saison, car ils suivent ceux des compagnies de transport. Union Transit envoie un devis écrit et détaillé, sans frais cachés, sous 48 h maximum.",
      },
      {
        q: "Comment obtenir un devis chez Union Transit ?",
        a: "Décrivez votre marchandise (nature, poids, dimensions ou volume) via le formulaire de devis du site ou sur WhatsApp. Un conseiller répond avec un prix clair et un délai précis sous 48 h maximum.",
      },
      {
        q: "Le dédouanement au Sénégal est-il compris dans le prix ?",
        a: "C'est au choix du client. Union Transit peut s'occuper du dédouanement au Sénégal et l'inclure dans le devis, ou faire un prix sans douane si vous préférez gérer le dédouanement vous-même. Précisez votre choix dans la demande de devis.",
      },
      {
        q: "Comment est facturé le groupage maritime ?",
        a: "En groupage, vous partagez un conteneur avec d'autres clients et vous ne payez que le volume que votre marchandise occupe (en mètres cubes), selon le type de produit.",
      },
    ],
  },
  {
    title: "Achat et paiement en Chine",
    items: [
      {
        q: "Union Transit peut-il acheter sur Alibaba ou 1688 pour moi ?",
        a: "Oui. Envoyez les liens ou les références des produits : Union Transit vérifie le fournisseur, passe la commande, paie et réceptionne la marchandise en Chine avant de l'expédier au Sénégal.",
      },
      {
        q: "Comment payer un fournisseur chinois depuis le Sénégal ?",
        a: "Union Transit paie vos fournisseurs chinois pour votre compte, par Alipay, WeChat ou virement bancaire. Vous évitez ainsi les transferts risqués vers un fournisseur que vous ne connaissez pas.",
      },
      {
        q: "Qu'est-ce que le sourcing en Chine ?",
        a: "Le sourcing consiste à chercher et sélectionner pour vous le bon produit et le bon fournisseur en Chine. Chez Union Transit, ce service est facturé à part, sur devis, selon le produit et les recherches à faire.",
      },
      {
        q: "Puis-je regrouper les commandes de plusieurs fournisseurs ?",
        a: "Oui. Faites livrer vos différents fournisseurs à l'équipe Union Transit en Chine : elle regroupe gratuitement vos colis en un seul envoi vers le Sénégal, pour éviter de payer chaque expédition séparément.",
      },
      {
        q: "La marchandise est-elle vérifiée avant le départ ?",
        a: "Oui. Union Transit contrôle la quantité et l'état des colis à leur réception en Chine, avant de les charger.",
      },
    ],
  },
  {
    title: "Suivi, livraison et marchandises",
    items: [
      {
        q: "Comment suivre ma marchandise ?",
        a: "Chaque envoi reçoit un numéro de suivi Union Transit, à saisir sur la page Suivi du site uniontransitgroup.com. Votre conseiller vous renseigne aussi sur WhatsApp, et pour le maritime vous recevez un point d'avancement tous les 15 jours.",
      },
      {
        q: "Où récupérer ma marchandise au Sénégal ?",
        a: "Votre marchandise arrive à Dakar. Vous pouvez la récupérer ou la faire récupérer, ou demander à Union Transit de la faire suivre jusqu'à votre ville. Indiquez votre choix dans la demande de devis.",
      },
      {
        q: "Quelles marchandises peut-on envoyer de Chine au Sénégal ?",
        a: "Union Transit transporte notamment des pièces automobiles, des vêtements et chaussures, de l'électronique et des cosmétiques, et plus largement tout ce que la réglementation autorise. Certains produits sont interdits ou réglementés : en cas de doute, demandez avant d'expédier.",
      },
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = FAQ_GROUPS.flatMap((g) => g.items);
