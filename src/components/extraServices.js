import {
  Server, Network, Wifi, Cable, Waypoints, Boxes, Share2,
  Settings, Wrench, Zap,
} from 'lucide-react';

// Catégories de sous-pages ajoutées au menu « Nos services ».
// Chaque entrée a la même forme qu'un service de SiteApp.jsx afin de réutiliser
// le même rendu de page, le même SEO (seo-meta.ts) et le sitemap.
// Le champ `category` sert au regroupement dans le menu déroulant.

const IMG_RESEAU = "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80";
const IMG_SERVEUR = "https://images.unsplash.com/photo-1600267175161-cfaa711b4a81?auto=format&fit=crop&w=800&q=80";
const IMG_CLOUD = "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80";
const IMG_HARDWARE = "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=800&q=80";
const IMG_MAINTENANCE = "https://images.unsplash.com/photo-1588508065123-287b28e013da?auto=format&fit=crop&w=800&q=80";
const IMG_TECH = "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?auto=format&fit=crop&w=800&q=80";
const IMG_DESK = "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80";

export const extraServices = [
  {
    category: "Infrastructure & réseaux",
    label: "Infrastructure informatique Côte d'Ivoire",
    pageTitle: "Infrastructure Informatique en Côte d'Ivoire : Conception & Déploiement",
    href: "/services/infrastructure-informatique-cote-divoire",
    icon: Server,
    desc: "Conception, déploiement et gestion de votre infrastructure informatique partout en Côte d'Ivoire.",
    image: IMG_SERVEUR,
    alt: "infrastructure informatique cote d'ivoire",
    seoTitle: "Infrastructure Informatique Côte d'Ivoire | Entreprise informatique",
    seoDesc: "Conception et déploiement d'infrastructures informatiques fiables pour entreprises en Côte d'Ivoire : serveurs, réseau, câblage, sécurité. Demander un audit.",
    longDesc: "L'infrastructure informatique est la colonne vertébrale de votre entreprise : serveurs, réseau, postes de travail et sécurité doivent fonctionner de concert. Spécialiste de l'infrastructure informatique en Côte d'Ivoire et basé à Angré Star 14, Abidjan, Entreprise informatique conçoit, déploie et administre des socles techniques robustes et évolutifs.",
    contentIntro: "Que vous ouvriez un nouveau site, modernisiez un existant ou interconnectiez plusieurs agences à travers la Côte d'Ivoire, nous bâtissons une infrastructure dimensionnée pour vos usages réels et prête à grandir avec votre activité.",
    features: [
      "Audit et conception d'architecture — analyse de l'existant puis schéma technique complet (serveurs, réseau, sauvegarde, sécurité) avant tout déploiement.",
      "Déploiement de serveurs physiques et virtualisés — installation, configuration et sécurisation adaptées à votre charge de travail.",
      "Interconnexion multi-sites en Côte d'Ivoire — relier vos agences d'Abidjan et de l'intérieur du pays via des liaisons sécurisées (VPN, fibre).",
      "Supervision et évolutivité — monitoring continu et architecture pensée pour absorber votre croissance sans tout reconstruire."
    ],
    faq: [
      { q: "Qu'est-ce qu'une infrastructure informatique d'entreprise ?", a: "C'est l'ensemble des équipements et services qui font fonctionner le système d'information : serveurs, réseau, câblage, postes de travail, stockage, sauvegarde et sécurité. Bien conçue, elle garantit disponibilité, performance et sécurité." },
      { q: "Intervenez-vous partout en Côte d'Ivoire ou seulement à Abidjan ?", a: "Notre base est à Angré Star 14, Abidjan, mais nous concevons et déployons des infrastructures pour des entreprises situées partout en Côte d'Ivoire, y compris les projets multi-sites reliant Abidjan à l'intérieur du pays." },
      { q: "Faut-il un audit avant de déployer une nouvelle infrastructure ?", a: "Oui. Un audit préalable permet d'objectiver vos besoins réels (nombre d'utilisateurs, applications critiques, contraintes de sécurité) et d'éviter une infrastructure sur- ou sous-dimensionnée." },
      { q: "Une infrastructure doit-elle être physique ou dans le cloud ?", a: "Les deux approches sont complémentaires. Nous recommandons souvent une architecture hybride, combinant serveurs locaux pour les besoins critiques et services cloud pour la flexibilité, selon votre budget et vos contraintes." }
    ]
  },
  {
    category: "Infrastructure & réseaux",
    label: "Infrastructure réseau Abidjan",
    pageTitle: "Infrastructure Réseau à Abidjan : Déploiement et Sécurisation",
    href: "/services/infrastructure-reseau-abidjan",
    icon: Network,
    desc: "Déploiement d'infrastructures réseau performantes et sécurisées pour les entreprises d'Abidjan.",
    image: IMG_RESEAU,
    alt: "infrastructure reseau abidjan",
    seoTitle: "Infrastructure Réseau Abidjan | Entreprise informatique",
    seoDesc: "Déploiement et sécurisation d'infrastructures réseau pour entreprises à Abidjan : switches, routeurs, VLAN, Wi-Fi et pare-feu. Demander un audit.",
    longDesc: "Un réseau d'entreprise fiable conditionne la productivité de toutes vos équipes. Spécialiste de l'infrastructure réseau à Abidjan et basé à Angré Star 14, Entreprise informatique conçoit et déploie des réseaux locaux rapides, segmentés et sécurisés pour les PME et grands comptes de la capitale économique.",
    contentIntro: "De la baie de brassage jusqu'au poste de travail, nous installons et configurons l'ensemble de votre infrastructure réseau pour garantir des débits stables, une sécurité renforcée et une administration simple au quotidien.",
    features: [
      "Conception d'architecture réseau — plan d'adressage, segmentation en VLAN et dimensionnement adaptés à votre bâtiment et à vos usages.",
      "Installation d'équipements actifs — switches et routeurs professionnels (Cisco, Fortinet) paramétrés pour la performance et la sécurité.",
      "Sécurisation périmétrique — pare-feu, séparation des réseaux invité et interne, et accès distants protégés par VPN.",
      "Documentation et prise en main — schémas à jour et formation de vos équipes pour une exploitation sereine."
    ],
    faq: [
      { q: "Qu'est-ce qu'une infrastructure réseau d'entreprise ?", a: "C'est l'ensemble des équipements et liaisons qui permettent à vos postes, serveurs et équipements de communiquer : câblage, switches, routeurs, bornes Wi-Fi et pare-feu, organisés selon une architecture cohérente." },
      { q: "Pourquoi segmenter le réseau en VLAN ?", a: "La segmentation en VLAN isole les flux (bureautique, téléphonie, invités, serveurs), ce qui améliore à la fois les performances et la sécurité en limitant la propagation d'un incident ou d'une intrusion." },
      { q: "Combien de temps dure le déploiement d'un réseau à Abidjan ?", a: "La durée dépend de la taille des locaux, du nombre de prises et de la complexité de l'architecture. Un audit préalable permet d'établir un planning précis, avec des interventions planifiées pour limiter l'impact sur votre activité." },
      { q: "Assurez-vous la maintenance du réseau après installation ?", a: "Oui. Nous proposons des contrats de maintenance et de supervision pour garder votre infrastructure réseau performante, sécurisée et à jour dans la durée." }
    ]
  },
  {
    category: "Infrastructure & réseaux",
    label: "Intégrateur réseau Côte d'Ivoire",
    pageTitle: "Intégrateur Réseau en Côte d'Ivoire : Projets Clés en Main",
    href: "/services/integrateur-reseau-cote-divoire",
    icon: Waypoints,
    desc: "Votre intégrateur réseau en Côte d'Ivoire : étude, installation et exploitation clés en main.",
    image: IMG_TECH,
    alt: "integrateur reseau cote d'ivoire",
    seoTitle: "Intégrateur Réseau Côte d'Ivoire | Entreprise informatique",
    seoDesc: "Intégrateur réseau en Côte d'Ivoire : étude, câblage, équipements actifs, sécurité et exploitation. Projets clés en main pour entreprises. Demander un audit.",
    longDesc: "Un projet réseau réussi repose sur un interlocuteur unique capable de piloter l'étude, les travaux et l'exploitation. En tant qu'intégrateur réseau en Côte d'Ivoire, basé à Angré Star 14, Abidjan, Entreprise informatique prend en charge vos projets réseau de bout en bout, de la conception à la maintenance.",
    contentIntro: "Nous coordonnons l'ensemble des métiers (câblage, équipements actifs, sécurité, Wi-Fi) pour vous livrer un réseau cohérent, documenté et opérationnel, sans avoir à multiplier les prestataires.",
    features: [
      "Pilotage de projet clés en main — un interlocuteur unique de l'étude à la mise en service, avec respect des délais et du budget.",
      "Intégration multi-constructeurs — sélection et paramétrage des équipements les plus adaptés (Cisco, Fortinet, Ubiquiti, etc.).",
      "Coordination des travaux — câblage, baies, équipements actifs et sécurité déployés de façon cohérente.",
      "Transfert de compétences — documentation complète et formation pour que vos équipes restent autonomes."
    ],
    faq: [
      { q: "Qu'est-ce qu'un intégrateur réseau ?", a: "Un intégrateur réseau est un prestataire qui conçoit, assemble et met en service l'ensemble des briques d'un réseau d'entreprise (câblage, équipements actifs, sécurité, Wi-Fi) en un projet cohérent et clés en main." },
      { q: "Quel est l'avantage de passer par un intégrateur unique ?", a: "Un intégrateur unique évite la dispersion entre plusieurs fournisseurs : une seule responsabilité, une architecture cohérente, des délais maîtrisés et une documentation homogène de tout le projet." },
      { q: "Travaillez-vous avec des équipements de plusieurs marques ?", a: "Oui. Nous sommes multi-constructeurs et sélectionnons les équipements les mieux adaptés à vos besoins et à votre budget plutôt que d'imposer une marque unique." },
      { q: "Intervenez-vous sur des projets en dehors d'Abidjan ?", a: "Oui, nous menons des projets d'intégration réseau pour des entreprises situées partout en Côte d'Ivoire, y compris des déploiements multi-sites." }
    ]
  },
  {
    category: "Infrastructure & réseaux",
    label: "Installation réseau informatique",
    pageTitle: "Installation de Réseau Informatique pour Entreprises à Abidjan",
    href: "/services/installation-reseau-informatique",
    icon: Share2,
    desc: "Installation complète de votre réseau informatique d'entreprise, du câblage à la configuration.",
    image: IMG_RESEAU,
    alt: "installation reseau informatique entreprise",
    seoTitle: "Installation Réseau Informatique à Abidjan | Entreprise informatique",
    seoDesc: "Installation de réseau informatique d'entreprise à Abidjan : câblage, baie, switches, Wi-Fi et configuration. Service professionnel. Demander un audit.",
    longDesc: "Installer un réseau informatique ne s'improvise pas : chaque prise, chaque équipement et chaque configuration doit répondre à des normes précises. Spécialiste de l'installation de réseau informatique à Abidjan et basé à Angré Star 14, Entreprise informatique assure une mise en place professionnelle et durable de votre réseau d'entreprise.",
    contentIntro: "Nous prenons en charge l'installation complète de votre réseau — câblage structuré, baie de brassage, équipements actifs et Wi-Fi — avec des tests de conformité à la livraison pour garantir un fonctionnement optimal dès le premier jour.",
    features: [
      "Installation de câblage et prises RJ45 — pose soignée et repérée, conforme aux normes, pour un réseau fiable et évolutif.",
      "Montage et raccordement de la baie — organisation propre des équipements, du brassage et de l'alimentation.",
      "Configuration des équipements actifs — switches, routeurs et bornes Wi-Fi paramétrés pour la performance et la sécurité.",
      "Tests et recette — contrôle de chaque lien et certification des performances avant la mise en service."
    ],
    faq: [
      { q: "Que comprend l'installation d'un réseau informatique ?", a: "Elle comprend le câblage structuré, la pose des prises, le montage de la baie de brassage, l'installation et la configuration des équipements actifs (switches, routeurs, bornes Wi-Fi), puis les tests de conformité." },
      { q: "Faut-il arrêter l'activité pendant l'installation ?", a: "Pas nécessairement. Nous planifions les interventions (par zone ou hors heures ouvrées) pour limiter au maximum l'impact sur le travail de vos équipes." },
      { q: "Le réseau installé est-il évolutif ?", a: "Oui. Nous dimensionnons l'installation avec une marge et une organisation claire de la baie, pour pouvoir ajouter facilement des postes ou des équipements par la suite." },
      { q: "Fournissez-vous aussi les équipements ?", a: "Oui, nous pouvons fournir, installer et configurer l'ensemble du matériel réseau, ou travailler avec des équipements que vous possédez déjà." }
    ]
  },
  {
    category: "Infrastructure & réseaux",
    label: "Réseau LAN",
    pageTitle: "Réseau LAN d'Entreprise : Déploiement et Optimisation à Abidjan",
    href: "/services/reseau-lan-entreprise",
    icon: Network,
    desc: "Déploiement et optimisation de votre réseau local (LAN) pour des échanges rapides et fiables.",
    image: IMG_TECH,
    alt: "reseau lan entreprise abidjan",
    seoTitle: "Réseau LAN d'Entreprise à Abidjan | Entreprise informatique",
    seoDesc: "Déploiement et optimisation de réseaux LAN pour entreprises à Abidjan : switches, VLAN, performances et sécurité du réseau local. Demander un audit.",
    longDesc: "Le réseau local (LAN) relie l'ensemble de vos postes, serveurs et imprimantes au sein de vos locaux. Spécialiste du déploiement de réseaux LAN à Abidjan et basé à Angré Star 14, Entreprise informatique conçoit des réseaux locaux rapides, stables et sécurisés, adaptés à la taille de votre entreprise.",
    contentIntro: "Nous optimisons votre réseau local pour des échanges de fichiers rapides, un accès fluide aux applications et serveurs, et une sécurité renforcée grâce à une segmentation maîtrisée.",
    features: [
      "Architecture LAN sur mesure — plan d'adressage et segmentation (VLAN) pensés pour vos usages et votre bâtiment.",
      "Équipements performants — switches manageables et liaisons adaptées pour éviter les goulots d'étranglement.",
      "Qualité de service (QoS) — priorisation des flux critiques (téléphonie, visioconférence, applications métiers).",
      "Sécurité du réseau local — isolation des segments sensibles et contrôle des accès au LAN."
    ],
    faq: [
      { q: "Qu'est-ce qu'un réseau LAN ?", a: "Un LAN (Local Area Network) est un réseau local qui interconnecte les équipements d'un même site (postes, serveurs, imprimantes, bornes Wi-Fi), généralement via du câblage et des switches, pour leur permettre d'échanger à haut débit." },
      { q: "Quelle est la différence entre un LAN et un WAN ?", a: "Le LAN couvre un site local (un bâtiment, un étage), tandis que le WAN (Wide Area Network) relie des sites distants entre eux, par exemple plusieurs agences, souvent via Internet ou des liaisons opérateur sécurisées." },
      { q: "Comment améliorer les performances d'un réseau LAN existant ?", a: "On peut agir sur plusieurs leviers : remplacement des switches vieillissants, segmentation en VLAN, mise en place de la QoS, vérification du câblage et suppression des boucles réseau. Un audit identifie les points de blocage réels." },
      { q: "Un petit bureau a-t-il besoin d'un vrai réseau LAN ?", a: "Dès que plusieurs postes partagent des ressources (fichiers, imprimantes, Internet, serveur), un LAN bien conçu apporte fiabilité et sécurité, même pour une petite structure." }
    ]
  },
  {
    category: "Infrastructure & réseaux",
    label: "Réseau Wi-Fi professionnel",
    pageTitle: "Réseau Wi-Fi Professionnel : Couverture Fiable pour Entreprises",
    href: "/services/reseau-wifi-professionnel",
    icon: Wifi,
    desc: "Déploiement de réseaux Wi-Fi professionnels haute densité, fiables et sécurisés.",
    image: IMG_DESK,
    alt: "reseau wifi professionnel abidjan",
    seoTitle: "Réseau Wi-Fi Professionnel à Abidjan | Entreprise informatique",
    seoDesc: "Installation de réseaux Wi-Fi professionnels à Abidjan : couverture haute densité, itinérance, réseau invité et sécurité. Demander un audit.",
    longDesc: "Un Wi-Fi professionnel n'a rien à voir avec une box grand public : il doit couvrir vos locaux sans zone morte et supporter de nombreux appareils simultanément. Spécialiste du Wi-Fi professionnel à Abidjan et basé à Angré Star 14, Entreprise informatique déploie des réseaux sans fil fiables, rapides et sécurisés.",
    contentIntro: "Après une étude de couverture, nous installons des bornes professionnelles gérées de façon centralisée, pour une connexion stable partout, une itinérance fluide et un réseau invité séparé de votre réseau interne.",
    features: [
      "Étude de couverture (site survey) — cartographie du signal pour placer les bornes au bon endroit et éliminer les zones mortes.",
      "Bornes professionnelles managées — pilotage centralisé, mises à jour et supervision depuis une console unique.",
      "Itinérance transparente (roaming) — déplacement d'une borne à l'autre sans coupure, idéal pour la mobilité et la VoIP.",
      "Réseau invité sécurisé — accès visiteurs isolé de votre réseau interne, avec portail et limites de débit."
    ],
    faq: [
      { q: "Quelle est la différence entre un Wi-Fi professionnel et un Wi-Fi grand public ?", a: "Le Wi-Fi professionnel s'appuie sur plusieurs bornes managées de façon centralisée, conçues pour supporter de nombreux appareils, offrir une itinérance sans coupure et des fonctions de sécurité avancées, là où une box grand public se limite à un seul point d'accès." },
      { q: "Qu'est-ce qu'une étude de couverture Wi-Fi ?", a: "C'est une analyse (sur plan ou sur site) qui mesure la propagation du signal dans vos locaux afin de déterminer le nombre et l'emplacement optimaux des bornes, en tenant compte des murs, des matériaux et de la densité d'utilisateurs." },
      { q: "Peut-on gérer la bande passante des visiteurs ?", a: "Oui. Le réseau invité peut être isolé du réseau interne, protégé par un portail et limité en débit, afin de préserver les performances pour vos usages professionnels." },
      { q: "Le Wi-Fi professionnel est-il adapté à la téléphonie IP ?", a: "Oui, à condition d'activer l'itinérance et la qualité de service. Nous configurons le réseau pour garantir des appels VoIP stables même en déplacement dans vos locaux." }
    ]
  },
  {
    category: "Infrastructure & réseaux",
    label: "Wi-Fi entreprise",
    pageTitle: "Wi-Fi Entreprise : Connexion Sans Fil Sécurisée et Performante",
    href: "/services/wifi-entreprise",
    icon: Wifi,
    desc: "Solutions Wi-Fi d'entreprise sécurisées, centralisées et pensées pour la productivité.",
    image: IMG_CLOUD,
    alt: "wifi entreprise cote d'ivoire",
    seoTitle: "Wi-Fi Entreprise à Abidjan | Entreprise informatique",
    seoDesc: "Solutions Wi-Fi d'entreprise à Abidjan : authentification sécurisée, segmentation, supervision et couverture optimale. Demander un audit.",
    longDesc: "Le Wi-Fi est devenu un outil de travail critique : vos collaborateurs, vos objets connectés et vos visiteurs en dépendent au quotidien. Spécialiste du Wi-Fi entreprise à Abidjan et basé à Angré Star 14, Entreprise informatique déploie des solutions sans fil sécurisées, centralisées et faciles à administrer.",
    contentIntro: "Nous sécurisons l'accès à votre Wi-Fi, séparons les usages (collaborateurs, invités, objets connectés) et supervisons l'ensemble pour garantir performance et confidentialité.",
    features: [
      "Authentification sécurisée — connexion par mot de passe d'entreprise ou par comptes individuels (802.1X / WPA2-Entreprise).",
      "Segmentation des usages — réseaux distincts pour les collaborateurs, les invités et les objets connectés.",
      "Supervision centralisée — tableau de bord des bornes, des appareils connectés et de la santé du réseau.",
      "Évolutivité — ajout de bornes et montée en charge sans refondre l'ensemble du réseau."
    ],
    faq: [
      { q: "Comment sécuriser le Wi-Fi d'une entreprise ?", a: "On combine un chiffrement robuste (WPA2/WPA3), une authentification forte (mot de passe d'entreprise ou comptes individuels via 802.1X), la séparation des réseaux invité et interne, et la supervision des appareils connectés." },
      { q: "Faut-il un mot de passe unique ou des comptes individuels ?", a: "Pour une petite structure, un mot de passe d'entreprise peut suffire. Pour plus de sécurité et de traçabilité, l'authentification par comptes individuels (802.1X) permet de révoquer un accès sans changer le mot de passe de tous." },
      { q: "Peut-on connecter des objets connectés (caméras, imprimantes) au Wi-Fi d'entreprise ?", a: "Oui, de préférence sur un réseau dédié et isolé, afin que ces équipements souvent moins sécurisés n'exposent pas le reste du réseau en cas de faille." },
      { q: "Comment couvrir un bâtiment sur plusieurs étages ?", a: "En déployant plusieurs bornes managées positionnées après une étude de couverture, avec itinérance activée pour un passage fluide d'un étage à l'autre." }
    ]
  },
  {
    category: "Infrastructure & réseaux",
    label: "Câblage informatique",
    pageTitle: "Câblage Informatique Structuré pour Entreprises à Abidjan",
    href: "/services/cablage-informatique",
    icon: Cable,
    desc: "Câblage informatique structuré, propre et normé, pour un réseau durable et évolutif.",
    image: IMG_RESEAU,
    alt: "cablage informatique abidjan",
    seoTitle: "Câblage Informatique Structuré à Abidjan | Entreprise informatique",
    seoDesc: "Câblage informatique structuré pour entreprises à Abidjan : prises RJ45, chemins de câbles, baie et certification. Travail normé. Demander un audit.",
    longDesc: "Le câblage est la fondation invisible mais essentielle de tout réseau d'entreprise : un câblage soigné évite des années de pannes intermittentes. Spécialiste du câblage informatique structuré à Abidjan et basé à Angré Star 14, Entreprise informatique réalise des installations propres, repérées et conformes aux normes.",
    contentIntro: "Du tirage des câbles à la certification des liens, nous réalisons un câblage structuré organisé et durable, capable d'accueillir vos équipements d'aujourd'hui comme vos besoins de demain.",
    features: [
      "Câblage structuré normé — pose en catégorie 6/6A et cheminements organisés selon les règles de l'art.",
      "Repérage et étiquetage — chaque lien est identifié des deux côtés pour faciliter l'exploitation et le dépannage.",
      "Brassage soigné en baie — organisation claire des panneaux, cordons et équipements pour une baie lisible.",
      "Certification des liens — tests et rapport attestant des performances de chaque prise installée."
    ],
    faq: [
      { q: "Qu'est-ce que le câblage structuré ?", a: "C'est une installation réseau standardisée et organisée (baie de brassage, chemins de câbles, prises RJ45 repérées) permettant de raccorder durablement tous les équipements d'un bâtiment, avec une logique claire et évolutive." },
      { q: "Pourquoi certifier le câblage ?", a: "La certification mesure et atteste, à l'aide d'un appareil dédié, que chaque lien respecte les performances de sa catégorie. Elle garantit un réseau fiable et sert de preuve en cas de litige ou de dépannage." },
      { q: "Peut-on ajouter des prises à un câblage existant ?", a: "Oui, à condition que la baie et les chemins de câbles disposent de réserve. Nous privilégions dès l'origine un câblage avec de la marge pour faciliter les extensions futures." },
      { q: "Combien de temps dure une installation de câblage ?", a: "La durée dépend du nombre de prises et de la configuration des locaux. Un relevé préalable permet d'établir un devis et un planning précis." }
    ]
  },
  {
    category: "Infrastructure & réseaux",
    label: "Câblage réseau Cat6A",
    pageTitle: "Câblage Réseau Cat6A : Hautes Performances pour Entreprises",
    href: "/services/cablage-reseau-cat6a",
    icon: Cable,
    desc: "Câblage réseau catégorie 6A pour des débits 10 Gbit/s fiables sur longue durée.",
    image: IMG_HARDWARE,
    alt: "cablage reseau cat6a abidjan",
    seoTitle: "Câblage Réseau Cat6A à Abidjan | Entreprise informatique",
    seoDesc: "Câblage réseau Cat6A à Abidjan : débits 10 Gbit/s, faible diaphonie, certification. Idéal pour serveurs, Wi-Fi 6 et bornes PoE. Demander un audit.",
    longDesc: "La catégorie 6A est aujourd'hui la référence pour un câblage cuivre pérenne, capable de supporter le 10 Gbit/s et les bornes Wi-Fi modernes. Spécialiste du câblage réseau Cat6A à Abidjan et basé à Angré Star 14, Entreprise informatique installe des liaisons performantes, blindées et certifiées.",
    contentIntro: "En choisissant la catégorie 6A, vous investissez dans une infrastructure durable : des débits élevés, une meilleure résistance aux interférences et un réseau prêt pour les usages gourmands en bande passante.",
    features: [
      "Câblage cuivre Cat6A — supporte le 10 Gbit/s sur de bonnes distances, idéal pour les liaisons serveurs et bornes Wi-Fi 6.",
      "Faible diaphonie et blindage — câbles et connectique pensés pour résister aux interférences en environnement dense.",
      "Alimentation PoE/PoE+ — câblage compatible pour alimenter bornes Wi-Fi, caméras et téléphones IP sur le même lien.",
      "Certification Cat6A — tests complets et rapport garantissant les performances de chaque lien."
    ],
    faq: [
      { q: "Quelle est la différence entre Cat6 et Cat6A ?", a: "La catégorie 6A offre une bande passante plus large et supporte le 10 Gbit/s sur une plus grande distance que la Cat6, avec une meilleure immunité aux interférences. Elle est recommandée pour un câblage pérenne et les usages à haut débit." },
      { q: "Le Cat6A est-il utile si mon réseau est en 1 Gbit/s aujourd'hui ?", a: "Oui, car le câblage est l'élément le plus durable du réseau (souvent 10 à 15 ans). Installer du Cat6A maintenant évite de recâbler lors du passage au 10 Gbit/s et à de nouveaux usages." },
      { q: "Le Cat6A convient-il pour alimenter des bornes Wi-Fi ?", a: "Oui. Le Cat6A supporte parfaitement le PoE et le PoE+, permettant d'alimenter en données et en énergie les bornes Wi-Fi, caméras IP et téléphones via un seul câble." },
      { q: "Faut-il du blindé ou du non blindé en Cat6A ?", a: "Le choix dépend de l'environnement. En présence de nombreuses sources d'interférences (fortes densités, proximité électrique), un câblage blindé correctement mis à la terre est préférable. Nous conseillons selon votre contexte." }
    ]
  },
  {
    category: "Infrastructure & réseaux",
    label: "Fibre optique",
    pageTitle: "Fibre Optique en Entreprise : Haut Débit et Interconnexion",
    href: "/services/fibre-optique-entreprise",
    icon: Zap,
    desc: "Déploiement de liaisons fibre optique pour des débits élevés et des interconnexions longue distance.",
    image: IMG_CLOUD,
    alt: "fibre optique entreprise cote d'ivoire",
    seoTitle: "Fibre Optique Entreprise à Abidjan | Entreprise informatique",
    seoDesc: "Déploiement de fibre optique pour entreprises à Abidjan : liaisons inter-bâtiments, backbone, soudure et mesures. Haut débit fiable. Demander un audit.",
    longDesc: "La fibre optique s'impose dès qu'il faut des débits élevés, de longues distances ou une immunité totale aux interférences électriques. Spécialiste de la fibre optique en entreprise à Abidjan et basé à Angré Star 14, Entreprise informatique conçoit et déploie vos liaisons optiques internes et inter-bâtiments.",
    contentIntro: "Qu'il s'agisse de relier deux bâtiments, de constituer un backbone entre vos baies ou de raccorder un data center, nous réalisons des liaisons fibre performantes, soudées et mesurées pour une fiabilité maximale.",
    features: [
      "Liaisons fibre inter-bâtiments — relier plusieurs locaux sur un même site avec un débit élevé et sans perte de signal.",
      "Backbone optique entre baies — dorsale haute capacité reliant vos switches et serveurs.",
      "Soudure et raccordement — fusion des fibres et connectique soignée pour minimiser les pertes.",
      "Mesures et réflectométrie — contrôle de la qualité des liens et rapport de recette."
    ],
    faq: [
      { q: "Quand faut-il privilégier la fibre optique au cuivre ?", a: "La fibre est recommandée pour les longues distances (au-delà de 90–100 m), les très hauts débits, l'interconnexion de bâtiments et les environnements soumis à de fortes interférences électriques, où le cuivre atteint ses limites." },
      { q: "Quelle est la différence entre fibre monomode et multimode ?", a: "La fibre multimode convient aux courtes distances (à l'intérieur d'un bâtiment) à moindre coût d'équipement. La monomode porte sur de très longues distances et des débits supérieurs, idéale pour les interconnexions de sites." },
      { q: "La fibre optique est-elle plus fiable que le cuivre ?", a: "Pour les liaisons concernées, oui : elle est insensible aux interférences électromagnétiques, ne subit pas d'affaiblissement sur de longues distances comme le cuivre et offre une bande passante supérieure." },
      { q: "Pouvez-vous raccorder la fibre arrivant de mon opérateur ?", a: "Nous intervenons sur votre réseau interne (liaisons et backbone). Pour le raccordement opérateur, nous préparons et organisons l'arrivée afin de la connecter proprement à votre infrastructure." }
    ]
  },
  {
    category: "Infrastructure & réseaux",
    label: "Baie informatique",
    pageTitle: "Baie Informatique : Organisation et Sécurisation de vos Équipements",
    href: "/services/baie-informatique",
    icon: Boxes,
    desc: "Fourniture et aménagement de baies informatiques propres, ventilées et sécurisées.",
    image: IMG_SERVEUR,
    alt: "baie informatique abidjan",
    seoTitle: "Baie Informatique à Abidjan | Entreprise informatique",
    seoDesc: "Fourniture et aménagement de baies informatiques à Abidjan : brassage, ventilation, onduleur et gestion des câbles. Installation propre. Demander un audit.",
    longDesc: "La baie informatique regroupe et protège le cœur de votre réseau : switches, serveurs, brassage et alimentation. Spécialiste de l'aménagement de baies informatiques à Abidjan et basé à Angré Star 14, Entreprise informatique conçoit des baies organisées, ventilées et sécurisées.",
    contentIntro: "Une baie bien pensée simplifie l'exploitation, améliore le refroidissement et réduit les risques de panne. Nous vous accompagnons du choix de la baie à son aménagement complet.",
    features: [
      "Choix et fourniture de la baie — dimensionnement (hauteur en U, profondeur) adapté à vos équipements et à votre croissance.",
      "Gestion des câbles et brassage — organisation claire avec panneaux et guides-câbles pour une baie lisible.",
      "Ventilation et refroidissement — ventilateurs et aération pour maintenir une température stable des équipements.",
      "Protection électrique — onduleur et distribution (PDU) pour sécuriser l'alimentation de vos équipements critiques."
    ],
    faq: [
      { q: "Qu'est-ce qu'une baie informatique ?", a: "C'est une armoire normée (en 19 pouces) destinée à accueillir et protéger les équipements réseau et serveurs : switches, panneaux de brassage, serveurs, onduleur et distribution électrique, de façon organisée et sécurisée." },
      { q: "Comment choisir la taille d'une baie ?", a: "On la choisit selon le nombre d'unités (U) nécessaires aujourd'hui, en prévoyant une réserve pour l'avenir, ainsi que la profondeur requise par les serveurs et les contraintes de l'emplacement (ventilation, accès)." },
      { q: "Faut-il climatiser la baie ou le local technique ?", a: "Cela dépend de la densité d'équipements et de la température ambiante. Pour des baies chargées ou dans un climat chaud, une ventilation renforcée, voire une climatisation du local, prolonge la durée de vie du matériel." },
      { q: "Une baie doit-elle être protégée par un onduleur ?", a: "Oui, fortement recommandé. Un onduleur protège vos équipements contre les coupures et les micro-coupures de courant, évitant pertes de données et pannes matérielles." }
    ]
  },
  {
    category: "Infrastructure & réseaux",
    label: "Installation baie réseau",
    pageTitle: "Installation de Baie Réseau : Montage et Brassage Professionnel",
    href: "/services/installation-baie-reseau",
    icon: Boxes,
    desc: "Installation et mise en service de baies réseau : montage, brassage et raccordement propres.",
    image: IMG_HARDWARE,
    alt: "installation baie reseau abidjan",
    seoTitle: "Installation de Baie Réseau à Abidjan | Entreprise informatique",
    seoDesc: "Installation de baie réseau à Abidjan : montage, intégration des équipements, brassage et mise en service. Travail propre et documenté. Demander un audit.",
    longDesc: "L'installation d'une baie réseau conditionne la fiabilité de tout le système : un montage soigné et un brassage ordonné facilitent l'exploitation pendant des années. Spécialiste de l'installation de baies réseau à Abidjan et basé à Angré Star 14, Entreprise informatique assure un montage propre, documenté et conforme.",
    contentIntro: "Nous installons votre baie de A à Z : fixation, intégration des équipements, brassage ordonné et mise en service, avec une documentation claire pour vos futures interventions.",
    features: [
      "Montage et fixation de la baie — mise en place stable et sécurisée dans votre local technique.",
      "Intégration des équipements — panneaux de brassage, switches, onduleur et serveurs positionnés de façon logique.",
      "Brassage ordonné et repéré — cordons rangés et identifiés pour une baie lisible et facile à maintenir.",
      "Mise en service et documentation — contrôle du bon fonctionnement et plan de la baie remis au client."
    ],
    faq: [
      { q: "Que comprend l'installation d'une baie réseau ?", a: "Elle comprend le montage de la baie, l'intégration des équipements (brassage, switches, onduleur, serveurs), le câblage interne ordonné et repéré, puis la mise en service et la documentation." },
      { q: "Pourquoi un brassage ordonné est-il important ?", a: "Un brassage ordonné et étiqueté facilite énormément le dépannage et les évolutions : on identifie immédiatement chaque lien, ce qui réduit les temps d'intervention et les erreurs." },
      { q: "Pouvez-vous réorganiser une baie existante mal câblée ?", a: "Oui. Nous réalisons des reprises de baie : remise en ordre du brassage, étiquetage, ajout de guides-câbles et documentation, souvent sans interrompre durablement le service." },
      { q: "Installez-vous l'onduleur dans la baie ?", a: "Oui, nous intégrons l'onduleur et la distribution électrique (PDU) dans la baie pour protéger les équipements et organiser proprement l'alimentation." }
    ]
  },
  {
    category: "Infrastructure & réseaux",
    label: "Configuration réseau",
    pageTitle: "Configuration Réseau : Paramétrage Sécurisé de vos Équipements",
    href: "/services/configuration-reseau",
    icon: Settings,
    desc: "Configuration professionnelle de vos switches, routeurs, VLAN, VPN et règles de sécurité.",
    image: IMG_TECH,
    alt: "configuration reseau abidjan",
    seoTitle: "Configuration Réseau à Abidjan | Entreprise informatique",
    seoDesc: "Configuration réseau à Abidjan : switches, routeurs, VLAN, VPN, QoS et règles de sécurité. Paramétrage professionnel et documenté. Demander un audit.",
    longDesc: "Un bon matériel réseau ne vaut que par sa configuration : segmentation, sécurité et priorités de flux font toute la différence. Spécialiste de la configuration réseau à Abidjan et basé à Angré Star 14, Entreprise informatique paramètre vos équipements pour un réseau performant, sécurisé et administrable.",
    contentIntro: "Nous configurons l'ensemble de vos équipements réseau selon les bonnes pratiques — VLAN, routage, VPN, qualité de service et règles de pare-feu — et vous remettons une documentation à jour.",
    features: [
      "Configuration des switches et VLAN — segmentation des flux pour plus de performance et de sécurité.",
      "Routage et VPN — paramétrage des routeurs et des accès distants chiffrés entre sites et pour le télétravail.",
      "Qualité de service (QoS) — priorisation des flux sensibles comme la VoIP et la visioconférence.",
      "Règles de sécurité et sauvegarde des configs — pare-feu paramétré et configurations sauvegardées pour une restauration rapide."
    ],
    faq: [
      { q: "Que comprend la configuration d'un réseau d'entreprise ?", a: "Elle couvre le paramétrage des switches (VLAN), des routeurs (routage, VPN), des règles de pare-feu, de la qualité de service, ainsi que la sauvegarde des configurations et leur documentation." },
      { q: "Pouvez-vous configurer des équipements que je possède déjà ?", a: "Oui. Nous intervenons sur votre matériel existant (Cisco, Fortinet, MikroTik, Ubiquiti, etc.) pour le paramétrer ou corriger une configuration, ou sur du matériel que nous fournissons." },
      { q: "Qu'est-ce qu'un VLAN et pourquoi le configurer ?", a: "Un VLAN est un réseau virtuel qui isole logiquement des groupes d'équipements sur une même infrastructure physique. Il améliore la sécurité et les performances en séparant les flux (bureautique, téléphonie, invités, serveurs)." },
      { q: "Sauvegardez-vous les configurations réseau ?", a: "Oui. Nous sauvegardons les configurations des équipements afin de pouvoir les restaurer rapidement en cas de panne ou de remplacement de matériel, limitant fortement les temps d'arrêt." }
    ]
  },
  {
    category: "Infrastructure & réseaux",
    label: "Maintenance réseau",
    pageTitle: "Maintenance Réseau : Supervision et Dépannage pour Entreprises",
    href: "/services/maintenance-reseau",
    icon: Wrench,
    desc: "Maintenance préventive et curative de votre réseau, avec supervision et dépannage réactif.",
    image: IMG_MAINTENANCE,
    alt: "maintenance reseau abidjan",
    seoTitle: "Maintenance Réseau à Abidjan | Entreprise informatique",
    seoDesc: "Maintenance réseau à Abidjan : supervision, mises à jour, dépannage et contrats SLA. Gardez un réseau fiable et sécurisé. Demander un audit.",
    longDesc: "Un réseau n'est jamais figé : équipements qui vieillissent, mises à jour de sécurité, incidents à traiter. Spécialiste de la maintenance réseau à Abidjan et basé à Angré Star 14, Entreprise informatique maintient votre réseau fiable, à jour et sécurisé grâce à la supervision et à un dépannage réactif.",
    contentIntro: "Avec un contrat de maintenance, nous surveillons votre réseau en continu, appliquons les mises à jour nécessaires et intervenons rapidement en cas d'incident, selon des délais garantis.",
    features: [
      "Supervision proactive — monitoring des équipements et alertes pour détecter les anomalies avant qu'elles n'impactent l'activité.",
      "Maintenance préventive — mises à jour, vérifications et optimisations régulières des équipements réseau.",
      "Dépannage curatif réactif — intervention à distance ou sur site pour rétablir rapidement le service.",
      "Contrats avec SLA — délais d'intervention garantis et reporting régulier de l'état de votre réseau."
    ],
    faq: [
      { q: "Que couvre un contrat de maintenance réseau ?", a: "Il couvre généralement la supervision des équipements, l'application des mises à jour de sécurité, la maintenance préventive, le dépannage curatif (à distance et sur site) et un reporting régulier, le tout encadré par des engagements de délais (SLA)." },
      { q: "Quelle est la différence entre maintenance préventive et curative ?", a: "La maintenance préventive consiste à entretenir et mettre à jour le réseau pour éviter les pannes, tandis que la maintenance curative intervient après un incident pour diagnostiquer et rétablir le service." },
      { q: "Qu'est-ce qu'un SLA dans la maintenance réseau ?", a: "Un SLA (engagement de niveau de service) définit contractuellement des délais de prise en charge et de résolution selon la criticité de l'incident, pour garantir une réactivité claire et mesurable." },
      { q: "Intervenez-vous sur un réseau que vous n'avez pas installé ?", a: "Oui. Nous réalisons d'abord un audit pour documenter l'existant, puis nous assurons la maintenance et la supervision de votre réseau, même s'il a été installé par un autre prestataire." }
    ]
  }
];

// Regroupement prêt à l'emploi pour le menu « Nos services ».
// Chaque catégorie pointe vers une page catégorie (pillarHref) qui existe déjà
// comme service dans SiteApp.jsx : « Réseaux & Infrastructure » EST la catégorie
// « Infrastructure & réseaux » (même service).
export const serviceCategories = [
  {
    name: "Infrastructure & réseaux",
    pillarHref: "/services/reseaux-infrastructure",
    items: extraServices.filter((s) => s.category === "Infrastructure & réseaux"),
  },
];

// Les href des pages catégories (niveau 2). Sert à repérer, dans le menu,
// le service qui fait aussi office de catégorie.
export const categoryHrefs = serviceCategories.map((c) => c.pillarHref);

// Fil d'Ariane à 3 niveaux pour une sous-page :
// Accueil › Nos services › <Catégorie> › <Sous-page>.
export function getSubServiceCrumb(href) {
  const sub = extraServices.find((s) => s.href === href);
  if (!sub) return null;
  const cat = serviceCategories.find((c) => c.items.some((i) => i.href === href));
  return {
    categoryName: cat ? cat.name : sub.category,
    pillarHref: cat ? cat.pillarHref : "/services",
    label: sub.label,
  };
}
