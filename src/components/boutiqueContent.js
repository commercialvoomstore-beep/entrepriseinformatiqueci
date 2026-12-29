// Visible text, FAQ and llms.txt content for the shop, derived from the product
// data so prices stay in step. Plain module: used by the server and the browser.
import { BOUTIQUE_PRODUCTS, BOUTIQUE_CATEGORIES, getProductsForCategory, getCategoryBySlug } from './boutiqueData.js';

// The Microsoft 365 prices in the catalogue are inconsistent: not repeated in
// text or structured data until they are confirmed.
export const UNCONFIRMED_PRICES = new Set(['microsoft-365']);

export const priceValue = (product) => Number(product.price.replace(/\D/g, ''));
export const formatPrice = (product) =>
  `${product.price} F CFA${product.period ? ` ${product.period}` : ''}`;

const cheapest = (products) => products.reduce((a, b) => (priceValue(b) < priceValue(a) ? b : a));

const HOW_TO_ORDER = {
  q: 'Comment commander à Abidjan ?',
  a: 'Sur la fiche produit, cliquez sur « Commander maintenant » pour envoyer votre demande sur WhatsApp au +225 05 01 66 7171. Vous pouvez aussi écrire à contact@entrepriseinformatique.ci. Entreprise informatique est située à Angré Star 14, Abidjan, Côte d’Ivoire.',
};

const INTROS = {
  'windows-10': 'Entreprise informatique vend les licences Microsoft Windows 10 à Abidjan : Pro, Education, Enterprise, LTSC, IoT et Pro for Workstation. La version Pro convient à la plupart des entreprises (BitLocker, Bureau à distance, Hyper-V, jonction au domaine). Le support gratuit de Windows 10 par Microsoft a pris fin le 14 octobre 2025 ; les éditions LTSC ont leurs propres dates de support.',
  'microsoft-office': 'Entreprise informatique vend à Abidjan les licences Microsoft Office 2021 et Office 2024, pour Windows et pour Mac. Ce sont des licences perpétuelles, sans abonnement : Professional Plus, LTSC Standard pour Mac et Home & Business.',
  'microsoft-365': 'Entreprise informatique propose à Abidjan les abonnements Microsoft 365 Business Basic, Standard et Premium pour les entreprises : messagerie Exchange, Teams, stockage OneDrive et, selon la formule, les applications Office. Le tarif dépend de la formule et du nombre d’utilisateurs.',
  'gestion-de-projet': 'Entreprise informatique vend à Abidjan les licences Microsoft Project (planification et suivi de projets) et Microsoft Visio (diagrammes et schémas), en licence poste ou en licence liée à un compte.',
  'windows-server': 'Entreprise informatique fournit à Abidjan les licences Windows Server Standard, Datacenter et Essentials, ainsi que les licences d’accès client (CAL) et RDS, avec l’installation et le support.',
  'logiciel-de-caisse': 'Lotus Pecas est un logiciel de caisse proposé par Entreprise informatique à Abidjan, avec des versions dédiées à la restauration, au commerce de détail et aux salons de beauté.',
  'microsoft-system-center': 'Entreprise informatique propose à Abidjan Microsoft System Center 2025 Datacenter et la suite Enterprise CAL, pour superviser et administrer des serveurs et des environnements de cloud hybride.',
  autodesk: 'Entreprise informatique vend à Abidjan des licences Autodesk : AutoCAD (1 an ou 3 ans), Maya et la collection AEC, pour l’architecture, l’ingénierie, la construction et l’animation 3D.',
  multimedia: 'Entreprise informatique propose à Abidjan CorelDRAW Graphics Suite pour le design graphique et SketchUp Pro pour la modélisation 3D.',
  fortinet: 'Entreprise informatique fournit à Abidjan les services et licences Fortinet pour les pare-feu FortiGate : support FortiCare, RMA sécurisé et FortiConverter.',
};

export function getShopContent(categorySlug) {
  if (!categorySlug) {
    return {
      heading: 'Acheter une licence logicielle à Abidjan',
      intro: `Entreprise informatique est une société informatique située à Angré Star 14, à Abidjan. Sa boutique propose ${BOUTIQUE_PRODUCTS.length} produits : licences Windows, Microsoft Office, Microsoft 365, Windows Server, Project, Visio, Autodesk, CorelDRAW, SketchUp, Fortinet et logiciels de caisse, avec des prix affichés en francs CFA.`,
      prices: BOUTIQUE_CATEGORIES.filter((c) => !UNCONFIRMED_PRICES.has(c.slug)).map((c) => ({
        name: c.name,
        price: `à partir de ${formatPrice(cheapest(getProductsForCategory(c.slug)))}`,
      })),
      faq: [
        {
          q: 'Où acheter une licence Windows ou Office à Abidjan ?',
          a: 'Chez Entreprise informatique, à Angré Star 14, Abidjan. La commande se fait en ligne via WhatsApp au +225 05 01 66 7171.',
        },
        HOW_TO_ORDER,
      ],
    };
  }

  const category = getCategoryBySlug(categorySlug);
  if (!category) return null;
  const products = getProductsForCategory(categorySlug);
  const confirmed = !UNCONFIRMED_PRICES.has(categorySlug);
  const min = cheapest(products);

  return {
    heading: `${category.name} à Abidjan : ${confirmed ? 'prix et licences' : 'formules'}`,
    intro: INTROS[categorySlug],
    prices: products.map((p) => ({ name: p.name, price: confirmed ? formatPrice(p) : 'sur devis' })),
    faq: [
      {
        q: `Quel est le prix ${categorySlug === 'logiciel-de-caisse' ? 'du logiciel de caisse' : `des licences ${category.name}`} à Abidjan ?`,
        a: confirmed
          ? `Chez Entreprise informatique, les prix commencent à ${formatPrice(min)} (${min.name}). Les tarifs de chaque produit sont indiqués sur cette page.`
          : 'Le tarif dépend de la formule et du nombre d’utilisateurs : demandez un devis au +225 05 01 66 7171.',
      },
      HOW_TO_ORDER,
    ],
  };
}
