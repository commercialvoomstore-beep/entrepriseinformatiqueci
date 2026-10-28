import {
  Server, Network, Wifi, Cable, Waypoints, Boxes, Share2,
  Settings, Wrench, Zap,
  PhoneCall, Phone, PhoneForwarded, Radio, Building2, Globe, Headset,
  Camera, Cctv, Video, Eye, MapPin, HardDrive, MonitorDot,
  Lock, SatelliteDish,
  Fingerprint, KeyRound, CreditCard, ScanFace, DoorClosed,
  Siren, AlertTriangle, Home, ShieldAlert, Scan, Antenna, ShieldCheck,
  Flame, Thermometer, BellRing, AlertCircle, Hand,
  Terminal, Layers, Save, Monitor, Database, Cpu,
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
const IMG_VOIP = "https://images.unsplash.com/photo-1596526131083-e8c633c948d2?auto=format&fit=crop&w=800&q=80";
const IMG_SUPPORT = "https://images.unsplash.com/photo-1534536281715-e28d76689b4d?auto=format&fit=crop&w=800&q=80";
const IMG_CCTV = "https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=800&q=80";
const IMG_SECU = "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80";
const IMG_STARLINK = "https://i.pinimg.com/236x/91/34/82/9134825319112d571cf420ab945d6735.jpg";
const IMG_ACCES = "https://images.unsplash.com/photo-1601933470928-c5c53f08b4f8?auto=format&fit=crop&w=800&q=80";
const IMG_ALARME = "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=800&q=80";
const IMG_INCENDIE = "https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=800&q=80";
const IMG_SYSTEMES = "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80";

export const extraServices = [
  {
    category: "Infrastructure & réseaux",
    label: "Infrastructure informatique",
    pageTitle: "Infrastructure Informatique en Côte d'Ivoire : Conception & Déploiement",
    href: "/services/infrastructure-informatique-cote-divoire",
    icon: Server,
    desc: "Conception, déploiement et gestion de votre infrastructure informatique partout en Côte d'Ivoire.",
    image: IMG_SERVEUR,
    alt: "infrastructure informatique cote d'ivoire",
    seoTitle: "Infrastructure Informatique Côte d'Ivoire | Entreprise informatique",
    seoDesc: "Conception et déploiement d'infrastructures informatiques fiables pour entreprises en Abidjan, Côte d'Ivoire : serveurs, réseau, câblage, sécurité.",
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
    label: "Infrastructure réseau",
    pageTitle: "Infrastructure Réseau à Abidjan : Déploiement et Sécurisation",
    href: "/services/infrastructure-reseau-abidjan",
    icon: Network,
    desc: "Déploiement d'infrastructures réseau performantes et sécurisées pour les entreprises d'Abidjan.",
    image: IMG_RESEAU,
    alt: "infrastructure reseau abidjan",
    seoTitle: "Infrastructure Réseau Abidjan | Entreprise informatique",
    seoDesc: "Déploiement et sécurisation d'infrastructures réseau pour entreprises à Abidjan, Côte d'Ivoire : switches, routeurs, VLAN, Wi-Fi et pare-feu. Demander un audit.",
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
    seoDesc: "Intégrateur réseau en Abidjan, Côte d'Ivoire : étude, câblage, équipements actifs, sécurité et exploitation. Projets clés en main pour entreprises.",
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
    seoDesc: "Installation de réseau informatique d'entreprise à Abidjan, Côte d'Ivoire : câblage, baie, switches, Wi-Fi et configuration. Service professionnel.",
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
    seoDesc: "Déploiement et optimisation de réseaux LAN pour entreprises à Abidjan, Côte d'Ivoire : switches, VLAN, performances et sécurité du réseau local.",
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
    seoDesc: "Installation de réseaux Wi-Fi professionnels à Abidjan, Côte d'Ivoire : couverture haute densité, itinérance, réseau invité et sécurité. Demander un audit.",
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
    seoDesc: "Solutions Wi-Fi d'entreprise à Abidjan, Côte d'Ivoire : authentification sécurisée, segmentation, supervision et couverture optimale. Demander un audit.",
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
    seoDesc: "Câblage informatique structuré pour entreprises à Abidjan, Côte d'Ivoire : prises RJ45, chemins de câbles, baie et certification. Travail normé.",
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
    seoDesc: "Câblage réseau Cat6A à Abidjan, Côte d'Ivoire : débits 10 Gbit/s, faible diaphonie, certification. Idéal pour serveurs, Wi-Fi 6 et bornes PoE.",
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
    seoDesc: "Déploiement de fibre optique pour entreprises à Abidjan, Côte d'Ivoire : liaisons inter-bâtiments, backbone, soudure et mesures. Haut débit fiable.",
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
    seoDesc: "Fourniture et aménagement de baies informatiques à Abidjan, Côte d'Ivoire : brassage, ventilation, onduleur et gestion des câbles. Installation propre.",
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
    seoDesc: "Installation de baie réseau à Abidjan, Côte d'Ivoire : montage, intégration des équipements, brassage et mise en service. Travail propre et documenté.",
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
    seoDesc: "Configuration réseau à Abidjan, Côte d'Ivoire : switches, routeurs, VLAN, VPN, QoS et règles de sécurité. Paramétrage professionnel et documenté.",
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
    seoDesc: "Maintenance réseau à Abidjan, Côte d'Ivoire : supervision, mises à jour, dépannage et contrats SLA. Gardez un réseau fiable et sécurisé. Demander un audit.",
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
  },
  {
    category: "Téléphonie",
    label: "Téléphonie IP",
    pageTitle: "Téléphonie IP pour Entreprises à Abidjan : Communications Modernes",
    href: "/services/telephonie-ip-professionnelle",
    icon: PhoneCall,
    desc: "Déploiement de la téléphonie IP pour des communications d'entreprise modernes et économiques.",
    image: IMG_VOIP,
    alt: "telephonie ip entreprise abidjan",
    seoTitle: "Téléphonie IP pour Entreprises à Abidjan | Entreprise informatique",
    seoDesc: "Déploiement de téléphonie IP pour entreprises à Abidjan, Côte d'Ivoire : standard moderne, mobilité, intégration métier et coûts réduits. Demander un audit.",
    longDesc: "La téléphonie IP remplace les lignes classiques par des communications qui passent par votre réseau informatique, pour plus de fonctions et des coûts réduits. Spécialiste de la téléphonie IP à Abidjan et basé à Angré Star 14, Entreprise informatique déploie des solutions fiables et évolutives pour les entreprises de Côte d'Ivoire.",
    contentIntro: "Nous concevons et mettons en service votre téléphonie IP de bout en bout : standard, postes, mobilité et intégration à vos outils, avec une qualité d'appel maîtrisée sur votre réseau.",
    features: [
      "Standard téléphonique moderne — accueil, menus vocaux, files d'attente et renvois intelligents pour une image professionnelle.",
      "Mobilité des collaborateurs — joignables sur poste fixe, mobile ou softphone, au bureau comme en télétravail.",
      "Réduction des coûts — appels inter-sites gratuits et tarifs optimisés par rapport aux lignes traditionnelles.",
      "Qualité de service garantie — réseau configuré (QoS) pour des appels nets et stables."
    ],
    faq: [
      { q: "Qu'est-ce que la téléphonie IP ?", a: "La téléphonie IP permet de passer les appels via le réseau informatique et Internet plutôt que par les lignes téléphoniques classiques, en ajoutant des fonctions avancées (renvois, menus vocaux, messagerie unifiée) et en réduisant les coûts." },
      { q: "Faut-il changer tout le matériel pour passer à la téléphonie IP ?", a: "Pas forcément. On peut réutiliser une partie de l'existant et combiner postes IP, softphones sur ordinateur et applications mobiles. Un audit détermine ce qui est conservable et ce qui doit évoluer." },
      { q: "La téléphonie IP est-elle fiable en Côte d'Ivoire ?", a: "Oui, à condition d'un réseau bien dimensionné et d'une connexion Internet adaptée, idéalement avec un lien de secours. Nous configurons la qualité de service pour prioriser la voix et garantir des appels stables." },
      { q: "Peut-on garder ses numéros actuels ?", a: "Dans la plupart des cas, les numéros existants peuvent être conservés via la portabilité auprès de l'opérateur, afin de ne rien changer pour vos clients." }
    ]
  },
  {
    category: "Téléphonie",
    label: "Téléphonie VoIP",
    pageTitle: "Téléphonie VoIP : Voix sur IP pour Entreprises à Abidjan",
    href: "/services/telephonie-voip",
    icon: Phone,
    desc: "Solutions VoIP (Voix sur IP) pour des communications flexibles et à faible coût.",
    image: IMG_CLOUD,
    alt: "telephonie voip abidjan",
    seoTitle: "Téléphonie VoIP à Abidjan | Entreprise informatique",
    seoDesc: "Téléphonie VoIP pour entreprises à Abidjan, Côte d'Ivoire : voix sur IP, softphones, visioconférence et intégration. Communications flexibles et économiques.",
    longDesc: "La VoIP (Voix sur IP) transporte vos appels sous forme de données sur Internet, offrant flexibilité et économies. Spécialiste de la VoIP à Abidjan et basé à Angré Star 14, Entreprise informatique déploie des solutions de voix sur IP adaptées aux PME et grands comptes.",
    contentIntro: "Nous mettons en place votre solution VoIP (postes, softphones, visioconférence) et sécurisons les flux voix pour des communications claires, où que soient vos équipes.",
    features: [
      "Appels voix et vidéo sur IP — communications unifiées depuis un poste, un ordinateur ou un mobile.",
      "Softphones et applications mobiles — votre ligne professionnelle vous suit partout.",
      "Sécurisation des flux voix — chiffrement et bonnes pratiques pour protéger vos communications.",
      "Intégration aux outils collaboratifs — messagerie, présence et visioconférence réunies."
    ],
    faq: [
      { q: "Quelle est la différence entre VoIP et téléphonie IP ?", a: "Les deux termes sont très proches : la VoIP (Voix sur IP) désigne la technologie de transport de la voix sur un réseau IP, tandis que la « téléphonie IP » désigne l'ensemble du service téléphonique d'entreprise qui s'appuie sur cette technologie." },
      { q: "De quelle connexion Internet ai-je besoin pour la VoIP ?", a: "Une connexion stable avec un débit suffisant et, idéalement, une qualité de service pour prioriser la voix. Pour les entreprises sensibles, un lien de secours (4G/5G ou second opérateur) est recommandé." },
      { q: "La VoIP permet-elle la visioconférence ?", a: "Oui. La plupart des solutions VoIP modernes intègrent la visioconférence, le partage d'écran et la messagerie instantanée, pour des communications unifiées." },
      { q: "La qualité des appels est-elle bonne en VoIP ?", a: "Avec un réseau correctement configuré (QoS) et une connexion adaptée, la qualité est excellente, souvent supérieure à la téléphonie analogique, avec une voix HD." }
    ]
  },
  {
    category: "Téléphonie",
    label: "IPBX",
    pageTitle: "IPBX : Standard Téléphonique IP pour Entreprises à Abidjan",
    href: "/services/ipbx",
    icon: Server,
    desc: "Mise en place d'un standard téléphonique IPBX, hébergé ou sur site.",
    image: IMG_SERVEUR,
    alt: "ipbx standard telephonique abidjan",
    seoTitle: "IPBX : Standard Téléphonique IP à Abidjan | Entreprise informatique",
    seoDesc: "IPBX pour entreprises à Abidjan, Côte d'Ivoire : standard téléphonique IP sur site ou hébergé (Cloud PBX), menus vocaux, files d'attente et renvois.",
    longDesc: "L'IPBX est le cœur de la téléphonie d'entreprise moderne : il gère vos appels, vos postes et vos fonctions avancées. Spécialiste de l'IPBX à Abidjan et basé à Angré Star 14, Entreprise informatique déploie des standards téléphoniques IP sur site ou hébergés dans le cloud.",
    contentIntro: "Nous concevons, installons et configurons votre IPBX selon votre organisation : accueil, services, horaires et renvois, avec une administration simple et évolutive.",
    features: [
      "IPBX sur site ou hébergé (Cloud PBX) — selon votre préférence de maîtrise, de budget et de maintenance.",
      "Fonctions avancées — menus vocaux (SVI), files d'attente, groupes d'appels, messagerie et renvois horaires.",
      "Évolutivité — ajout de postes et de sites sans refondre le système.",
      "Administration simplifiée — console de gestion claire pour piloter votre standard au quotidien."
    ],
    faq: [
      { q: "Qu'est-ce qu'un IPBX ?", a: "Un IPBX (standard téléphonique privé sur IP) est le système qui gère les appels internes et externes d'une entreprise : distribution des appels, menus vocaux, files d'attente, renvois et messagerie, en s'appuyant sur le réseau IP." },
      { q: "Quelle est la différence entre un IPBX sur site et un Cloud PBX ?", a: "Un IPBX sur site est hébergé dans vos locaux (vous en gardez la maîtrise), tandis qu'un Cloud PBX est hébergé chez un fournisseur, sans matériel à gérer, avec maintenance et mises à jour prises en charge à distance." },
      { q: "Un IPBX convient-il à une petite entreprise ?", a: "Oui. Les solutions IPBX, notamment en version cloud, sont modulables et accessibles dès quelques postes, avec la possibilité d'évoluer à mesure que l'entreprise grandit." },
      { q: "Peut-on connecter plusieurs sites à un même IPBX ?", a: "Oui. Un IPBX peut relier plusieurs agences, avec des appels inter-sites gratuits et un plan de numérotation unifié, même pour des équipes réparties sur différents sites." }
    ]
  },
  {
    category: "Téléphonie",
    label: "Installation IPBX",
    pageTitle: "Installation d'IPBX à Abidjan : Déploiement et Configuration",
    href: "/services/installation-ipbx",
    icon: Wrench,
    desc: "Installation et configuration complète de votre standard téléphonique IPBX.",
    image: IMG_SUPPORT,
    alt: "installation ipbx abidjan",
    seoTitle: "Installation d'IPBX à Abidjan | Entreprise informatique",
    seoDesc: "Installation d'IPBX à Abidjan, Côte d'Ivoire : déploiement, configuration des postes, menus vocaux et formation. Standard téléphonique clés en main.",
    longDesc: "Réussir l'installation d'un IPBX demande méthode et expérience, de la configuration du standard à la formation des équipes. Spécialiste de l'installation d'IPBX à Abidjan et basé à Angré Star 14, Entreprise informatique met en service votre standard téléphonique IP clés en main.",
    contentIntro: "Nous prenons en charge toute l'installation : paramétrage du standard, raccordement des postes, scénarios d'appels et formation, pour un système opérationnel dès le premier jour.",
    features: [
      "Installation et paramétrage du standard — mise en service de l'IPBX et des lignes opérateur (trunk SIP).",
      "Configuration des postes et softphones — déclaration et test de chaque utilisateur et de ses droits.",
      "Scénarios d'appels — menus vocaux, horaires, files d'attente et renvois adaptés à votre organisation.",
      "Formation et documentation — prise en main par vos équipes et guide d'administration remis."
    ],
    faq: [
      { q: "Combien de temps dure l'installation d'un IPBX ?", a: "La durée dépend du nombre de postes, de sites et de la complexité des scénarios d'appels. Un cadrage préalable permet d'établir un planning précis, avec une mise en service planifiée pour limiter l'interruption." },
      { q: "L'installation perturbe-t-elle les communications en cours ?", a: "Nous préparons et testons la configuration en amont, puis planifions la bascule (souvent hors heures ouvrées) afin de réduire au maximum l'impact sur votre activité." },
      { q: "Qu'est-ce qu'un trunk SIP et est-il nécessaire ?", a: "Un trunk SIP est le lien qui relie votre IPBX au réseau téléphonique via Internet. Il remplace les lignes classiques et permet de passer et recevoir des appels externes à moindre coût." },
      { q: "Assurez-vous le support après l'installation ?", a: "Oui. Nous proposons des contrats de maintenance et de support pour faire évoluer la configuration, ajouter des postes et intervenir rapidement en cas de besoin." }
    ]
  },
  {
    category: "Téléphonie",
    label: "Téléphonie entreprise",
    pageTitle: "Téléphonie d'Entreprise à Abidjan : Communications Unifiées",
    href: "/services/telephonie-entreprise",
    icon: Building2,
    desc: "Solutions de téléphonie d'entreprise complètes, fiables et évolutives.",
    image: IMG_DESK,
    alt: "telephonie entreprise abidjan",
    seoTitle: "Téléphonie d'Entreprise à Abidjan | Entreprise informatique",
    seoDesc: "Téléphonie d'entreprise à Abidjan, Côte d'Ivoire : standard IP, postes, mobilité, visioconférence et intégration CRM. Communications unifiées.",
    longDesc: "Une téléphonie d'entreprise moderne unifie appels, mobilité et outils collaboratifs au service de votre productivité. Spécialiste de la téléphonie d'entreprise à Abidjan et basé à Angré Star 14, Entreprise informatique conçoit des solutions complètes adaptées à votre organisation.",
    contentIntro: "Du standard aux postes, de la mobilité à l'intégration à vos logiciels métiers, nous bâtissons une téléphonie cohérente, simple à administrer et prête à évoluer avec votre entreprise.",
    features: [
      "Standard et postes adaptés — dimensionnement selon vos services, vos horaires et vos besoins d'accueil.",
      "Communications unifiées — voix, visio, messagerie et présence réunies dans une même expérience.",
      "Intégration CRM/ERP — remontée de fiche client à l'appel et historisation des échanges.",
      "Supervision et reporting — statistiques d'appels pour piloter l'accueil et la relation client."
    ],
    faq: [
      { q: "Qu'apporte une téléphonie d'entreprise par rapport à des lignes classiques ?", a: "Elle apporte des fonctions avancées (menus vocaux, files d'attente, renvois, statistiques), la mobilité des collaborateurs, l'intégration aux logiciels métiers et une réduction des coûts, le tout centralisé et évolutif." },
      { q: "La téléphonie d'entreprise convient-elle au télétravail ?", a: "Oui. Grâce aux softphones et applications mobiles, les collaborateurs utilisent leur ligne professionnelle depuis chez eux ou en déplacement, avec les mêmes fonctions qu'au bureau." },
      { q: "Peut-on intégrer la téléphonie à notre CRM ?", a: "Oui. L'intégration permet d'afficher automatiquement la fiche d'un client lors d'un appel entrant et d'enregistrer l'historique des échanges, améliorant la relation client." },
      { q: "La solution est-elle évolutive si notre effectif augmente ?", a: "Oui. L'ajout de postes, de services ou de sites se fait simplement, sans remplacer l'ensemble du système, ce qui accompagne la croissance de l'entreprise." }
    ]
  },
  {
    category: "Téléphonie",
    label: "Téléphonie LAN",
    pageTitle: "Téléphonie LAN : Voix sur le Réseau Local de l'Entreprise",
    href: "/services/telephonie-lan",
    icon: Network,
    desc: "Déploiement de la téléphonie sur votre réseau local (LAN), postes IP et PoE.",
    image: IMG_RESEAU,
    alt: "telephonie lan abidjan",
    seoTitle: "Téléphonie LAN à Abidjan | Entreprise informatique",
    seoDesc: "Téléphonie LAN à Abidjan, Côte d'Ivoire : postes IP sur le réseau local, alimentation PoE, VLAN voix et qualité de service. Voix et données unifiées.",
    longDesc: "La téléphonie LAN fait passer la voix par le même réseau local que vos données, avec des postes IP alimentés par le câble réseau. Spécialiste de la téléphonie LAN à Abidjan et basé à Angré Star 14, Entreprise informatique déploie des postes IP performants sur un réseau pensé pour la voix.",
    contentIntro: "Nous intégrons la téléphonie à votre réseau local avec un VLAN voix dédié, l'alimentation PoE des postes et une qualité de service garantissant des appels nets, sans perturber vos données.",
    features: [
      "Postes IP alimentés en PoE — un seul câble réseau pour les données et l'alimentation du téléphone.",
      "VLAN voix dédié — séparation des flux voix et données pour plus de qualité et de sécurité.",
      "Qualité de service (QoS) — priorisation de la voix pour éviter coupures et grésillements.",
      "Câblage et switches adaptés — infrastructure dimensionnée pour supporter la téléphonie sur le LAN."
    ],
    faq: [
      { q: "Qu'est-ce que la téléphonie LAN ?", a: "C'est l'utilisation du réseau local (LAN) de l'entreprise pour transporter la voix : les téléphones IP se branchent sur les prises réseau et communiquent via le même câblage que les ordinateurs." },
      { q: "Qu'est-ce qu'un VLAN voix et pourquoi est-il recommandé ?", a: "Un VLAN voix est un réseau virtuel dédié aux téléphones, séparé des données. Il améliore la qualité des appels (priorisation) et la sécurité, en isolant le trafic voix du reste du réseau." },
      { q: "Qu'est-ce que le PoE pour la téléphonie ?", a: "Le PoE (Power over Ethernet) alimente les téléphones IP directement par le câble réseau, sans bloc d'alimentation séparé, ce qui simplifie l'installation et le câblage des postes." },
      { q: "Mon réseau actuel peut-il supporter la téléphonie LAN ?", a: "Cela dépend des switches et du câblage. Un audit vérifie la compatibilité PoE, la capacité des switches et la qualité du câblage, puis nous adaptons l'infrastructure si nécessaire." }
    ]
  },
  {
    category: "Téléphonie",
    label: "Téléphonie DECT",
    pageTitle: "Téléphonie DECT : Téléphones Sans Fil Professionnels à Abidjan",
    href: "/services/telephonie-dect",
    icon: Radio,
    desc: "Déploiement de la téléphonie sans fil DECT pour la mobilité dans vos locaux.",
    image: IMG_SUPPORT,
    alt: "telephonie dect sans fil abidjan",
    seoTitle: "Téléphonie DECT à Abidjan | Entreprise informatique",
    seoDesc: "Téléphonie DECT à Abidjan, Côte d'Ivoire : combinés sans fil professionnels, bornes multicellulaires et itinérance pour la mobilité interne. Demander un audit.",
    longDesc: "La téléphonie DECT offre une mobilité sans fil fiable à l'intérieur de vos locaux, idéale pour les équipes qui se déplacent (entrepôts, ateliers, hôtels, santé). Spécialiste de la téléphonie DECT à Abidjan et basé à Angré Star 14, Entreprise informatique déploie des combinés et bornes couvrant l'ensemble de vos espaces.",
    contentIntro: "Après une étude de couverture, nous installons des bornes DECT et des combinés professionnels offrant une itinérance sans coupure, intégrés à votre standard IP.",
    features: [
      "Combinés sans fil professionnels — robustes et autonomes, adaptés aux environnements exigeants.",
      "Couverture multicellulaire — plusieurs bornes pour couvrir de grands espaces sans zone morte.",
      "Itinérance sans coupure — déplacement d'une borne à l'autre en gardant l'appel actif.",
      "Intégration à l'IPBX — les combinés DECT profitent des mêmes fonctions que les postes fixes."
    ],
    faq: [
      { q: "Qu'est-ce que la téléphonie DECT ?", a: "La DECT est une technologie de téléphonie sans fil dédiée aux communications vocales à l'intérieur d'un site. Elle utilise des bornes et des combinés professionnels, distincts du Wi-Fi, pour une voix fiable et une bonne autonomie." },
      { q: "Quelle est la différence entre la DECT et un téléphone Wi-Fi ?", a: "La DECT utilise une fréquence dédiée à la voix, ce qui offre une grande stabilité et une bonne autonomie des combinés. Le téléphone Wi-Fi partage le réseau de données, ce qui peut convenir mais dépend fortement de la qualité du Wi-Fi." },
      { q: "La DECT convient-elle à de grands locaux ?", a: "Oui. Une installation multicellulaire (plusieurs bornes) permet de couvrir de vastes espaces — entrepôts, étages, hôtels — avec une itinérance fluide d'une borne à l'autre." },
      { q: "Les combinés DECT fonctionnent-ils avec un IPBX ?", a: "Oui. Les bases DECT IP s'intègrent à votre standard, de sorte que les combinés sans fil bénéficient des mêmes fonctions (renvois, messagerie, transferts) que les postes fixes." }
    ]
  },
  {
    category: "Téléphonie",
    label: "Standard téléphonique IP",
    pageTitle: "Standard Téléphonique IP à Abidjan : Accueil et Gestion des Appels",
    href: "/services/standard-telephonique-ip",
    icon: PhoneForwarded,
    desc: "Mise en place d'un standard téléphonique IP avec accueil, menus et files d'attente.",
    image: IMG_VOIP,
    alt: "standard telephonique ip abidjan",
    seoTitle: "Standard Téléphonique IP à Abidjan | Entreprise informatique",
    seoDesc: "Standard téléphonique IP à Abidjan, Côte d'Ivoire : accueil vocal, menus (SVI), files d'attente, renvois et statistiques. Image professionnelle.",
    longDesc: "Un standard téléphonique IP soigné renvoie une image professionnelle et oriente efficacement chaque appel. Spécialiste du standard téléphonique IP à Abidjan et basé à Angré Star 14, Entreprise informatique conçoit des scénarios d'accueil clairs et une distribution d'appels optimisée.",
    contentIntro: "Nous configurons votre standard IP selon votre organisation : messages d'accueil, menus vocaux, horaires et files d'attente, pour qu'aucun appel ne soit perdu.",
    features: [
      "Accueil vocal personnalisé — messages et menus (SVI) qui orientent l'appelant vers le bon service.",
      "Files d'attente et distribution — répartition des appels pour réduire l'attente et les pertes.",
      "Gestion des horaires — annonces et renvois automatiques selon les heures d'ouverture.",
      "Statistiques d'appels — suivi du volume et de la qualité de l'accueil pour s'améliorer."
    ],
    faq: [
      { q: "Qu'est-ce qu'un standard téléphonique IP ?", a: "C'est le système qui reçoit et distribue les appels de l'entreprise via le réseau IP : il gère l'accueil vocal, les menus, les files d'attente, les renvois et la messagerie, pour orienter chaque appel efficacement." },
      { q: "Qu'est-ce qu'un SVI (serveur vocal interactif) ?", a: "Le SVI est le menu vocal qui accueille l'appelant (« tapez 1 pour… ») et l'oriente automatiquement vers le bon service ou la bonne personne, améliorant l'accueil et réduisant la charge du standard." },
      { q: "Peut-on gérer des horaires d'ouverture automatiquement ?", a: "Oui. Le standard peut diffuser des messages et rediriger les appels différemment selon les horaires (ouverture, fermeture, jours fériés), sans intervention manuelle." },
      { q: "Peut-on suivre la performance de l'accueil téléphonique ?", a: "Oui. Des statistiques détaillent le nombre d'appels, les temps d'attente et les appels manqués, ce qui permet d'ajuster l'organisation de l'accueil et des files d'attente." }
    ]
  },
  {
    category: "Téléphonie",
    label: "Solution téléphonique entreprise",
    pageTitle: "Solution Téléphonique d'Entreprise à Abidjan : Choix et Déploiement",
    href: "/services/solution-telephonique-entreprise",
    icon: Headset,
    desc: "Conseil et déploiement de la solution téléphonique la mieux adaptée à votre entreprise.",
    image: IMG_DESK,
    alt: "solution telephonique entreprise abidjan",
    seoTitle: "Solution Téléphonique d'Entreprise à Abidjan | Entreprise informatique",
    seoDesc: "Solution téléphonique d'entreprise à Abidjan, Côte d'Ivoire : audit, choix entre sur site et cloud, déploiement et accompagnement. Sur mesure.",
    longDesc: "Choisir la bonne solution téléphonique conditionne la qualité de vos communications et votre budget. Spécialiste des solutions téléphoniques d'entreprise à Abidjan et basé à Angré Star 14, Entreprise informatique vous conseille et déploie la solution la plus adaptée à votre réalité.",
    contentIntro: "Après une analyse de vos besoins, nous recommandons et déployons la solution la plus pertinente — sur site ou cloud — puis nous vous accompagnons dans la durée.",
    features: [
      "Audit et conseil neutre — recommandation basée sur vos usages réels, pas sur une solution imposée.",
      "Choix sur site ou cloud — selon vos besoins de maîtrise, de budget et de maintenance.",
      "Déploiement clés en main — installation, configuration, portabilité des numéros et formation.",
      "Accompagnement dans la durée — maintenance, support et évolutions de votre solution."
    ],
    faq: [
      { q: "Comment choisir entre une solution téléphonique sur site et dans le cloud ?", a: "Le choix dépend de votre besoin de maîtrise, de votre budget et de vos ressources internes. Le cloud évite la gestion du matériel et facilite la mobilité ; le sur site offre davantage de contrôle. Un audit permet de trancher selon votre contexte." },
      { q: "Faut-il un seul prestataire pour la téléphonie et le réseau ?", a: "C'est souvent préférable : la téléphonie IP dépendant du réseau, un interlocuteur unique garantit une configuration cohérente (QoS, VLAN voix) et une responsabilité claire en cas d'incident." },
      { q: "Peut-on faire évoluer la solution plus tard ?", a: "Oui. Les solutions modernes sont modulaires : ajout de postes, de sites, de fonctions ou passage au cloud se font progressivement, sans tout remplacer." },
      { q: "Accompagnez-vous la conduite du changement ?", a: "Oui. Nous formons les utilisateurs et les administrateurs, et remettons une documentation, afin que la nouvelle solution soit réellement adoptée par vos équipes." }
    ]
  },
  {
    category: "Téléphonie",
    label: "Téléphonie IP Côte d'Ivoire",
    pageTitle: "Téléphonie IP en Côte d'Ivoire : Déploiement Multi-Sites",
    href: "/services/telephonie-ip-cote-divoire",
    icon: Globe,
    desc: "Déploiement de la téléphonie IP pour les entreprises partout en Côte d'Ivoire.",
    image: IMG_CLOUD,
    alt: "telephonie ip cote d'ivoire",
    seoTitle: "Téléphonie IP Côte d'Ivoire | Entreprise informatique",
    seoDesc: "Téléphonie IP en Abidjan, Côte d'Ivoire : standard cloud ou sur site, déploiement multi-sites, appels inter-agences gratuits et support local.",
    longDesc: "Déployer la téléphonie IP à l'échelle de la Côte d'Ivoire permet de relier vos agences et de réduire fortement vos coûts de communication. Spécialiste de la téléphonie IP en Côte d'Ivoire et basé à Angré Star 14, Abidjan, Entreprise informatique conçoit des solutions multi-sites avec un support local.",
    contentIntro: "Que vos équipes soient à Abidjan ou à l'intérieur du pays, nous unifions votre téléphonie avec un plan de numérotation commun, des appels inter-sites gratuits et un accompagnement de proximité.",
    features: [
      "Déploiement multi-sites — relier vos agences d'Abidjan et de l'intérieur du pays sous un même système.",
      "Appels inter-agences gratuits — communications internes sans surcoût entre tous vos sites.",
      "Plan de numérotation unifié — une logique d'appel commune et cohérente pour toute l'entreprise.",
      "Support local réactif — une équipe basée en Côte d'Ivoire pour l'installation et la maintenance."
    ],
    faq: [
      { q: "La téléphonie IP est-elle adaptée au contexte ivoirien ?", a: "Oui, à condition d'un réseau et d'une connexion Internet bien dimensionnés, idéalement avec un lien de secours. Elle est particulièrement intéressante pour relier plusieurs sites et réduire les coûts de communication." },
      { q: "Peut-on relier plusieurs agences en Côte d'Ivoire ?", a: "Oui. Un même système (souvent en cloud) relie toutes vos agences avec un plan de numérotation unifié et des appels internes gratuits, même entre Abidjan et l'intérieur du pays." },
      { q: "Que se passe-t-il en cas de coupure Internet sur un site ?", a: "On prévoit des mécanismes de secours : bascule sur un lien 4G/5G, renvoi automatique vers un mobile ou un autre site, afin de maintenir la joignabilité malgré un incident réseau." },
      { q: "Proposez-vous un support local ?", a: "Oui. Notre équipe est basée à Angré Star 14, Abidjan, et intervient à distance comme sur site pour l'installation, la configuration et la maintenance partout en Côte d'Ivoire." }
    ]
  },
  {
    category: "Vidéosurveillance",
    label: "Vidéosurveillance Côte d'Ivoire",
    pageTitle: "Vidéosurveillance en Côte d'Ivoire : Installation et Surveillance",
    href: "/services/videosurveillance-cote-divoire",
    icon: Globe,
    desc: "Installation de systèmes de vidéosurveillance pour entreprises partout en Côte d'Ivoire.",
    image: IMG_CCTV,
    alt: "videosurveillance cote d'ivoire",
    seoTitle: "Vidéosurveillance Côte d'Ivoire | Entreprise informatique",
    seoDesc: "Installation de vidéosurveillance en Abidjan, Côte d'Ivoire : caméras IP, CCTV, NVR et surveillance à distance pour entreprises et sites multiples.",
    longDesc: "Sécuriser ses locaux par la vidéosurveillance est devenu incontournable pour les entreprises en Côte d'Ivoire. Spécialiste de la vidéosurveillance et basé à Angré Star 14, Abidjan, Entreprise informatique installe des systèmes de caméras fiables partout dans le pays, y compris pour les entreprises multi-sites.",
    contentIntro: "Que vos locaux soient à Abidjan ou à l'intérieur du pays, nous déployons des systèmes de vidéosurveillance adaptés, avec visionnage à distance centralisé pour tous vos sites.",
    features: [
      "Déploiement national — installation de caméras pour vos locaux partout en Côte d'Ivoire.",
      "Supervision multi-sites — visionnage centralisé de tous vos sites depuis une seule interface.",
      "Caméras adaptées au climat — matériel résistant à la chaleur, à la poussière et aux intempéries.",
      "Support local — équipe basée à Abidjan pour l'installation et la maintenance."
    ],
    faq: [
      { q: "Installez-vous la vidéosurveillance en dehors d'Abidjan ?", a: "Oui. Nous intervenons partout en Côte d'Ivoire pour installer et maintenir des systèmes de vidéosurveillance, y compris pour des entreprises disposant de plusieurs sites à travers le pays." },
      { q: "Peut-on surveiller plusieurs sites depuis un seul endroit ?", a: "Oui. Les caméras IP de vos différents sites peuvent être regroupées sur une interface unique, permettant de visionner l'ensemble de vos locaux à distance depuis un ordinateur ou un smartphone." },
      { q: "Les caméras résistent-elles au climat ivoirien ?", a: "Nous sélectionnons des caméras extérieures étanches et résistantes à la chaleur et à la poussière, avec les indices de protection adaptés aux conditions locales." },
      { q: "Proposez-vous un contrat de maintenance ?", a: "Oui. Nous proposons des contrats de maintenance pour vérifier régulièrement les caméras, les enregistrements et le bon fonctionnement du système dans la durée." }
    ]
  },
  {
    category: "Vidéosurveillance",
    label: "Vidéosurveillance Abidjan",
    pageTitle: "Vidéosurveillance à Abidjan : Caméras et Surveillance Professionnelle",
    href: "/services/videosurveillance-abidjan",
    icon: MapPin,
    desc: "Installation de vidéosurveillance professionnelle pour les entreprises d'Abidjan.",
    image: IMG_CCTV,
    alt: "videosurveillance abidjan",
    seoTitle: "Vidéosurveillance à Abidjan | Entreprise informatique",
    seoDesc: "Vidéosurveillance à Abidjan, Côte d'Ivoire : installation de caméras IP, CCTV et NVR, visionnage à distance et maintenance pour commerces et entreprises.",
    longDesc: "Commerces, bureaux et entrepôts d'Abidjan ont besoin d'une vidéosurveillance fiable pour dissuader et constater. Spécialiste de la vidéosurveillance à Angré Star 14, Abidjan, Entreprise informatique installe des systèmes de caméras professionnels adaptés à chaque local.",
    contentIntro: "Nous étudions vos locaux à Abidjan pour couvrir les zones sensibles (entrées, caisses, stocks, parkings) avec des caméras performantes et un accès à distance sécurisé.",
    features: [
      "Intervention rapide à Abidjan — étude sur site et installation par nos techniciens locaux.",
      "Couverture des zones sensibles — entrées, caisses, réserves, parkings et points de passage.",
      "Vision nocturne — caméras infrarouges pour une surveillance efficace de nuit.",
      "Accès mobile sécurisé — vos images disponibles en direct sur smartphone."
    ],
    faq: [
      { q: "Combien de caméras faut-il pour mon local à Abidjan ?", a: "Le nombre dépend de la surface, des zones à couvrir et des angles de vue. Une étude sur site permet de définir le positionnement optimal pour éviter les angles morts tout en maîtrisant le budget." },
      { q: "Quel délai pour installer un système à Abidjan ?", a: "Pour un local standard, l'installation se fait généralement en une à deux journées après validation de l'étude. Les projets plus importants sont planifiés par étapes." },
      { q: "La vidéosurveillance fonctionne-t-elle la nuit ?", a: "Oui. Les caméras équipées d'infrarouge offrent une vision nocturne nette, même dans l'obscurité, pour une surveillance 24h/24." },
      { q: "Peut-on ajouter des caméras plus tard ?", a: "Oui. Un système bien dimensionné (NVR et réseau) permet d'ajouter des caméras ultérieurement, au fur et à mesure de vos besoins." }
    ]
  },
  {
    category: "Vidéosurveillance",
    label: "Installation caméra de surveillance",
    pageTitle: "Installation de Caméras de Surveillance à Abidjan",
    href: "/services/installation-camera-surveillance",
    icon: Wrench,
    desc: "Installation professionnelle de caméras de surveillance, intérieures et extérieures.",
    image: IMG_SUPPORT,
    alt: "installation camera de surveillance abidjan",
    seoTitle: "Installation Caméra de Surveillance Abidjan | Entreprise informatique",
    seoDesc: "Installation de caméras de surveillance à Abidjan, Côte d'Ivoire : pose, câblage, configuration et visionnage à distance. Travail soigné et garanti.",
    longDesc: "Une caméra mal placée ou mal réglée ne protège rien : l'installation est déterminante. Spécialiste de l'installation de caméras de surveillance à Angré Star 14, Abidjan, Entreprise informatique assure une pose soignée, un câblage propre et une configuration optimale.",
    contentIntro: "De la fixation des caméras au réglage des angles et à la configuration de l'accès distant, nous installons votre système de surveillance clés en main, prêt à l'emploi.",
    features: [
      "Pose intérieure et extérieure — fixation robuste et étanche, orientée pour couvrir les zones clés.",
      "Câblage propre et sécurisé — cheminement discret des câbles et alimentation protégée.",
      "Configuration complète — enregistrement, détection de mouvement et accès à distance paramétrés.",
      "Formation à l'usage — prise en main du visionnage et de la relecture des enregistrements."
    ],
    faq: [
      { q: "Où faut-il placer les caméras de surveillance ?", a: "On privilégie les points d'entrée, les zones de passage et les endroits sensibles (caisses, stocks, parkings), en évitant les contre-jours et les angles morts. Une étude préalable définit le positionnement optimal." },
      { q: "Faut-il tirer des câbles pour chaque caméra ?", a: "Les caméras IP sont généralement raccordées par un câble réseau (souvent avec alimentation PoE). Des solutions Wi-Fi existent, mais le câblage reste plus fiable pour une installation fixe." },
      { q: "L'installation inclut-elle le réglage de l'accès à distance ?", a: "Oui. Nous configurons le visionnage à distance sécurisé sur smartphone et ordinateur, ainsi que la détection de mouvement et les paramètres d'enregistrement." },
      { q: "Intervenez-vous pour remplacer d'anciennes caméras ?", a: "Oui. Nous pouvons remplacer ou moderniser un système existant, en réutilisant le câblage lorsque c'est possible, et en améliorant la qualité d'image et les fonctions." }
    ]
  },
  {
    category: "Vidéosurveillance",
    label: "Caméra IP",
    pageTitle: "Caméras IP pour Entreprises à Abidjan : Haute Définition et Réseau",
    href: "/services/camera-ip",
    icon: Camera,
    desc: "Déploiement de caméras IP haute définition connectées à votre réseau.",
    image: IMG_CCTV,
    alt: "camera ip entreprise abidjan",
    seoTitle: "Caméra IP pour Entreprises à Abidjan | Entreprise informatique",
    seoDesc: "Caméras IP à Abidjan, Côte d'Ivoire : haute définition, vision nocturne, détection intelligente et PoE. Images nettes et accès réseau. Demander un audit.",
    longDesc: "Les caméras IP offrent une qualité d'image supérieure et des fonctions intelligentes, tout en s'intégrant à votre réseau informatique. Spécialiste des caméras IP à Angré Star 14, Abidjan, Entreprise informatique déploie des caméras performantes adaptées à vos besoins de sécurité.",
    contentIntro: "Nous installons des caméras IP haute définition, alimentées par le réseau (PoE), avec détection intelligente et stockage sécurisé sur NVR, pour une surveillance précise et évolutive.",
    features: [
      "Haute définition — images nettes permettant d'identifier clairement personnes et détails.",
      "Alimentation PoE — un seul câble réseau pour les données et l'alimentation de la caméra.",
      "Détection intelligente — alertes sur mouvement, franchissement de zone ou intrusion.",
      "Intégration réseau — caméras raccordées à un NVR et accessibles à distance en toute sécurité."
    ],
    faq: [
      { q: "Qu'est-ce qu'une caméra IP ?", a: "Une caméra IP est une caméra numérique connectée au réseau informatique, qui transmet des images haute définition et propose des fonctions avancées (détection, accès distant, alertes), contrairement aux caméras analogiques classiques." },
      { q: "Quels sont les avantages du PoE pour les caméras IP ?", a: "Le PoE (Power over Ethernet) alimente la caméra par le câble réseau, ce qui simplifie l'installation : un seul câble pour les données et l'alimentation, sans prise électrique à proximité." },
      { q: "Les caméras IP ont-elles une bonne vision de nuit ?", a: "Oui. La plupart des caméras IP professionnelles disposent d'un éclairage infrarouge offrant une vision nocturne nette, et certaines proposent même une image couleur en basse lumière." },
      { q: "Combien de caméras IP un réseau peut-il supporter ?", a: "Cela dépend de la capacité du réseau et du NVR. Un dimensionnement adapté (switches, bande passante, stockage) permet de supporter de quelques caméras à plusieurs dizaines." }
    ]
  },
  {
    category: "Vidéosurveillance",
    label: "Système de vidéosurveillance",
    pageTitle: "Système de Vidéosurveillance Complet pour Entreprises à Abidjan",
    href: "/services/systeme-videosurveillance",
    icon: Cctv,
    desc: "Conception de systèmes de vidéosurveillance complets, de la caméra au visionnage.",
    image: IMG_CCTV,
    alt: "systeme de videosurveillance abidjan",
    seoTitle: "Système de Vidéosurveillance à Abidjan | Entreprise informatique",
    seoDesc: "Système de vidéosurveillance complet à Abidjan, Côte d'Ivoire : caméras IP, NVR, stockage, réseau et accès distant. Solution clés en main. Demander un audit.",
    longDesc: "Un système de vidéosurveillance efficace est un ensemble cohérent : caméras, enregistreur, réseau, stockage et accès distant. Spécialiste des systèmes de vidéosurveillance à Angré Star 14, Abidjan, Entreprise informatique conçoit des solutions complètes et fiables.",
    contentIntro: "Nous concevons votre système de A à Z, en dimensionnant chaque élément (caméras, NVR, stockage, réseau) pour une surveillance performante et une relecture fluide des enregistrements.",
    features: [
      "Architecture complète — caméras, enregistreur NVR, réseau et stockage pensés ensemble.",
      "Dimensionnement du stockage — durée de conservation des images adaptée à vos besoins.",
      "Accès distant sécurisé — visionnage en direct et des enregistrements, protégé par authentification.",
      "Évolutivité — système prêt à accueillir de nouvelles caméras sans tout remplacer."
    ],
    faq: [
      { q: "De quoi se compose un système de vidéosurveillance ?", a: "Il se compose de caméras (IP ou analogiques), d'un enregistreur (NVR ou DVR), d'un espace de stockage, du réseau qui relie le tout et d'une interface de visionnage en local et à distance." },
      { q: "Quelle durée de conservation des images choisir ?", a: "Cela dépend de vos besoins et de la réglementation. La durée se traduit en capacité de stockage : plus on souhaite conserver longtemps et en haute qualité, plus il faut de stockage sur le NVR." },
      { q: "Peut-on mélanger caméras intérieures et extérieures ?", a: "Oui. Un même système gère des caméras de types différents (intérieur, extérieur, dôme, tube), chacune choisie selon la zone à couvrir et les conditions." },
      { q: "Le système fonctionne-t-il en cas de coupure de courant ?", a: "Avec un onduleur, les caméras et le NVR continuent de fonctionner un certain temps lors d'une coupure. Nous recommandons un onduleur pour sécuriser l'enregistrement." }
    ]
  },
  {
    category: "Vidéosurveillance",
    label: "Installation CCTV",
    pageTitle: "Installation CCTV à Abidjan : Vidéosurveillance en Circuit Fermé",
    href: "/services/installation-cctv",
    icon: Video,
    desc: "Installation de systèmes CCTV (circuit fermé) pour la surveillance de vos locaux.",
    image: IMG_SUPPORT,
    alt: "installation cctv abidjan",
    seoTitle: "Installation CCTV à Abidjan | Entreprise informatique",
    seoDesc: "Installation CCTV à Abidjan, Côte d'Ivoire : systèmes de vidéosurveillance en circuit fermé, caméras, enregistreur et visionnage. Pose professionnelle.",
    longDesc: "Le CCTV (circuit fermé de télévision) reste une référence pour surveiller un site de manière autonome et sécurisée. Spécialiste de l'installation CCTV à Angré Star 14, Abidjan, Entreprise informatique déploie des systèmes de vidéosurveillance en circuit fermé fiables et bien dimensionnés.",
    contentIntro: "Nous installons votre système CCTV complet — caméras, enregistreur et écrans de contrôle — pour une surveillance autonome de vos locaux, avec option de visionnage à distance.",
    features: [
      "Système en circuit fermé — vidéosurveillance autonome et maîtrisée de votre site.",
      "Caméras et enregistreur adaptés — matériel dimensionné selon vos zones et votre budget.",
      "Écran de contrôle — poste de visionnage sur site pour un suivi en temps réel.",
      "Option accès distant — visionnage sécurisé depuis l'extérieur si souhaité."
    ],
    faq: [
      { q: "Qu'est-ce que le CCTV ?", a: "Le CCTV (Closed-Circuit Television) désigne un système de vidéosurveillance en circuit fermé : les images des caméras sont transmises à un enregistreur et à des écrans dédiés, sans diffusion publique, pour surveiller un site de façon autonome." },
      { q: "Quelle est la différence entre CCTV et vidéosurveillance IP ?", a: "Le terme CCTV englobe les systèmes traditionnels en circuit fermé. La vidéosurveillance IP est une évolution moderne utilisant le réseau informatique et des caméras numériques, avec plus de fonctions et un accès distant facilité. Les deux peuvent coexister." },
      { q: "Un système CCTV peut-il être consulté à distance ?", a: "Oui, lorsque l'enregistreur est connecté à Internet et correctement sécurisé, il est possible de visionner les caméras à distance, en plus du poste de contrôle sur site." },
      { q: "Faut-il une pièce dédiée pour le CCTV ?", a: "Pas nécessairement, mais l'enregistreur doit être placé dans un endroit sécurisé et aéré. Nous conseillons un emplacement discret et protégé pour éviter qu'il soit facilement accessible." }
    ]
  },
  {
    category: "Vidéosurveillance",
    label: "NVR",
    pageTitle: "NVR : Enregistreur Vidéo Réseau pour Vidéosurveillance à Abidjan",
    href: "/services/nvr-enregistreur",
    icon: HardDrive,
    desc: "Installation et configuration d'enregistreurs NVR pour vos caméras IP.",
    image: IMG_HARDWARE,
    alt: "nvr enregistreur videosurveillance abidjan",
    seoTitle: "NVR : Enregistreur Vidéo Réseau à Abidjan | Entreprise informatique",
    seoDesc: "NVR à Abidjan, Côte d'Ivoire : installation et configuration d'enregistreurs vidéo réseau pour caméras IP, stockage et accès distant sécurisé.",
    longDesc: "Le NVR est le cerveau de votre vidéosurveillance IP : il enregistre, stocke et donne accès à vos images. Spécialiste des enregistreurs NVR à Angré Star 14, Abidjan, Entreprise informatique installe et configure des NVR fiables et bien dimensionnés.",
    contentIntro: "Nous installons votre NVR, dimensionnons le stockage selon la durée de conservation souhaitée et configurons l'accès distant sécurisé pour visionner et relire vos enregistrements facilement.",
    features: [
      "Enregistrement centralisé — tous les flux des caméras IP réunis sur un seul appareil.",
      "Stockage dimensionné — capacité adaptée au nombre de caméras et à la durée de conservation.",
      "Accès distant sécurisé — visionnage du direct et des archives depuis smartphone ou PC.",
      "Fiabilité — configuration des sauvegardes et alertes pour ne rien perdre."
    ],
    faq: [
      { q: "Quelle est la différence entre un NVR et un DVR ?", a: "Le NVR (Network Video Recorder) enregistre les flux des caméras IP via le réseau, en haute définition. Le DVR (Digital Video Recorder) est destiné aux caméras analogiques. Le NVR est la solution moderne pour un système de caméras IP." },
      { q: "Quelle capacité de stockage pour mon NVR ?", a: "Elle dépend du nombre de caméras, de leur résolution et de la durée de conservation souhaitée. Nous calculons la capacité nécessaire lors de l'étude pour garantir la période d'archivage visée." },
      { q: "Le NVR permet-il la détection de mouvement ?", a: "Oui. Le NVR, associé aux caméras IP, permet de déclencher l'enregistrement ou des alertes sur détection de mouvement, ce qui optimise le stockage et facilite la relecture." },
      { q: "Peut-on sauvegarder les enregistrements ailleurs ?", a: "Oui. Selon les besoins, les enregistrements peuvent être sauvegardés sur un stockage secondaire ou exportés, afin de sécuriser les images importantes contre la perte ou le vol du NVR." }
    ]
  },
  {
    category: "Vidéosurveillance",
    label: "Surveillance à distance",
    pageTitle: "Surveillance à Distance : Visionnez vos Caméras depuis Partout",
    href: "/services/surveillance-a-distance",
    icon: Eye,
    desc: "Accès à distance sécurisé à vos caméras depuis smartphone ou ordinateur.",
    image: IMG_CLOUD,
    alt: "surveillance a distance camera abidjan",
    seoTitle: "Surveillance à Distance à Abidjan | Entreprise informatique",
    seoDesc: "Surveillance à distance à Abidjan, Côte d'Ivoire : visionnez vos caméras en direct sur smartphone et PC, alertes en temps réel et accès sécurisé.",
    longDesc: "Garder un œil sur vos locaux où que vous soyez est l'un des grands atouts de la vidéosurveillance moderne. Spécialiste de la surveillance à distance à Angré Star 14, Abidjan, Entreprise informatique configure un accès sécurisé à vos caméras depuis n'importe quel appareil.",
    contentIntro: "Nous paramétrons le visionnage à distance de vos caméras — en direct et en relecture — avec des alertes en temps réel et une connexion sécurisée pour protéger vos images.",
    features: [
      "Visionnage mobile — vos caméras en direct sur smartphone, tablette ou ordinateur.",
      "Alertes en temps réel — notifications en cas de mouvement ou d'intrusion détectée.",
      "Accès sécurisé — connexion protégée par authentification pour éviter tout accès non autorisé.",
      "Relecture des enregistrements — retrouvez facilement un événement passé, à distance."
    ],
    faq: [
      { q: "Comment fonctionne la surveillance à distance ?", a: "Le NVR ou les caméras sont connectés à Internet de façon sécurisée ; une application dédiée permet ensuite de visionner le direct et les enregistrements depuis votre smartphone ou votre ordinateur, où que vous soyez." },
      { q: "La surveillance à distance est-elle sécurisée ?", a: "Oui, à condition d'une configuration rigoureuse : mots de passe forts, mises à jour, chiffrement et bonnes pratiques réseau. Nous paramétrons l'accès pour limiter les risques d'intrusion." },
      { q: "Reçoit-on des alertes en cas d'événement ?", a: "Oui. Le système peut envoyer des notifications sur votre téléphone en cas de détection de mouvement ou d'intrusion, pour réagir rapidement." },
      { q: "Faut-il une bonne connexion Internet ?", a: "Une connexion stable est recommandée, surtout côté site surveillé, pour transmettre les flux vidéo. La qualité d'affichage à distance s'adapte généralement à la bande passante disponible." }
    ]
  },
  {
    category: "Vidéosurveillance",
    label: "Caméra de sécurité entreprise",
    pageTitle: "Caméras de Sécurité pour Entreprises à Abidjan",
    href: "/services/camera-securite-entreprise",
    icon: MonitorDot,
    desc: "Caméras de sécurité adaptées aux entreprises : bureaux, commerces et entrepôts.",
    image: IMG_SECU,
    alt: "camera de securite entreprise abidjan",
    seoTitle: "Caméra de Sécurité Entreprise à Abidjan | Entreprise informatique",
    seoDesc: "Caméras de sécurité pour entreprises à Abidjan, Côte d'Ivoire : bureaux, commerces, entrepôts. Dissuasion, protection des biens et accès distant.",
    longDesc: "Protéger ses locaux, ses biens et ses collaborateurs est une priorité pour toute entreprise. Spécialiste des caméras de sécurité pour entreprises à Angré Star 14, Abidjan, Entreprise informatique déploie des solutions adaptées aux bureaux, commerces et sites industriels.",
    contentIntro: "Nous concevons un dispositif de caméras de sécurité adapté à votre activité, pour dissuader les intrusions, protéger vos biens et disposer de preuves en cas d'incident.",
    features: [
      "Dissuasion visible — la présence de caméras réduit les risques de vol et d'intrusion.",
      "Protection des biens et des personnes — surveillance des zones sensibles et des accès.",
      "Preuves en cas d'incident — enregistrements exploitables en cas de litige ou de sinistre.",
      "Solutions par secteur — dispositifs adaptés aux bureaux, commerces, entrepôts et sites industriels."
    ],
    faq: [
      { q: "Pourquoi installer des caméras de sécurité en entreprise ?", a: "Elles dissuadent les intrusions et les vols, protègent les collaborateurs, permettent de surveiller les zones sensibles et fournissent des preuves exploitables en cas d'incident ou de litige." },
      { q: "Quels types de caméras pour une entreprise ?", a: "Le choix dépend des zones : caméras dôme discrètes pour l'intérieur, caméras tube pour l'extérieur, modèles à vision nocturne ou grand-angle. Nous sélectionnons le matériel adapté à chaque emplacement." },
      { q: "Peut-on limiter l'accès aux images à certaines personnes ?", a: "Oui. Les accès au visionnage peuvent être protégés et limités à des personnes autorisées, avec des droits différents selon les profils, pour préserver la confidentialité." },
      { q: "La vidéosurveillance en entreprise doit-elle respecter des règles ?", a: "Oui. Il faut notamment informer les personnes filmées et respecter la réglementation sur la protection des données. Nous vous conseillons sur le positionnement et les bonnes pratiques de conformité." }
    ]
  },
  {
    category: "Vidéosurveillance",
    label: "Maintenance vidéosurveillance",
    pageTitle: "Maintenance de Vidéosurveillance à Abidjan : Systèmes Toujours Opérationnels",
    href: "/services/maintenance-videosurveillance",
    icon: Wrench,
    desc: "Maintenance préventive et curative de vos systèmes de vidéosurveillance.",
    image: IMG_MAINTENANCE,
    alt: "maintenance videosurveillance abidjan",
    seoTitle: "Maintenance Vidéosurveillance à Abidjan | Entreprise informatique",
    seoDesc: "Maintenance de vidéosurveillance à Abidjan, Côte d'Ivoire : vérification des caméras, du NVR et des enregistrements, nettoyage et dépannage. Système fiable.",
    longDesc: "Un système de vidéosurveillance n'a de valeur que s'il fonctionne le jour où l'on en a besoin. Spécialiste de la maintenance de vidéosurveillance à Angré Star 14, Abidjan, Entreprise informatique maintient vos caméras et enregistreurs en parfait état de marche.",
    contentIntro: "Nous vérifions régulièrement vos caméras, votre NVR et vos enregistrements, nettoyons les optiques et intervenons en cas de panne, pour un système fiable en permanence.",
    features: [
      "Vérification des caméras — contrôle des angles, de la netteté et de la vision nocturne.",
      "Contrôle des enregistrements — vérification que le NVR enregistre bien et conserve la durée prévue.",
      "Nettoyage et entretien — optiques, fixations et connexions vérifiées et nettoyées.",
      "Dépannage réactif — intervention rapide en cas de caméra hors service ou de panne du système."
    ],
    faq: [
      { q: "Pourquoi entretenir un système de vidéosurveillance ?", a: "Avec le temps, les optiques s'encrassent, des caméras peuvent se dérégler ou tomber en panne, et le stockage peut se saturer. Une maintenance régulière garantit que le système enregistre réellement et reste exploitable en cas de besoin." },
      { q: "À quelle fréquence faut-il une maintenance ?", a: "Une vérification périodique (souvent une à deux fois par an, plus selon l'environnement) est recommandée. Un contrat de maintenance définit un calendrier adapté à votre installation." },
      { q: "Que faire si une caméra ne fonctionne plus ?", a: "Nous diagnostiquons la panne (alimentation, câble, caméra ou NVR) et procédons à la réparation ou au remplacement du matériel concerné, pour rétablir rapidement la surveillance." },
      { q: "Intervenez-vous sur un système installé par un autre prestataire ?", a: "Oui. Après un état des lieux de l'installation existante, nous pouvons en assurer la maintenance et proposer, si besoin, des améliorations ou des mises à niveau." }
    ]
  },
  {
    category: "Interconnexion de sites",
    label: "Interconnexion de sites",
    pageTitle: "Interconnexion de Sites : Relier vos Locaux en un Réseau Unique",
    href: "/services/interconnexion-de-sites-entreprise",
    icon: Waypoints,
    desc: "Reliez plusieurs locaux en un réseau unique, sécurisé et simple à administrer.",
    image: IMG_CLOUD,
    alt: "interconnexion de sites entreprise",
    seoTitle: "Interconnexion de Sites d'Entreprise Abidjan | Entreprise informatique",
    seoDesc: "Interconnexion de sites à Abidjan, Côte d'Ivoire : relier siège, agences et entrepôts en un réseau unique via VPN, radio ou fibre. Partage sécurisé.",
    longDesc: "Relier vos différents locaux en un seul réseau permet de partager applications, fichiers et services de manière transparente. Spécialiste de l'interconnexion de sites à Angré Star 14, Abidjan, Entreprise informatique conçoit des liaisons sécurisées entre vos sites.",
    contentIntro: "Nous analysons la distance, le débit nécessaire et l'environnement pour choisir la meilleure technologie de liaison, puis déployons un réseau multi-sites unifié et sécurisé.",
    features: [
      "Choix de la liaison adaptée — VPN, radio Point-to-Point, fibre ou satellite selon vos contraintes.",
      "Partage de ressources — applications, serveurs et fichiers accessibles depuis tous vos sites.",
      "Sécurité de bout en bout — chiffrement des échanges et segmentation du réseau.",
      "Administration centralisée — un réseau unifié, plus simple à superviser et à faire évoluer."
    ],
    faq: [
      { q: "Pourquoi interconnecter ses sites ?", a: "Pour que tous vos locaux partagent les mêmes ressources (serveurs, applications, téléphonie, fichiers) de façon sécurisée, éviter les doublons et simplifier l'administration, comme si tous les utilisateurs étaient sur un même réseau." },
      { q: "Quelle technologie choisir pour relier deux sites ?", a: "Cela dépend de la distance et de l'environnement : VPN via Internet (économique et flexible), liaison radio Point-to-Point (bâtiments proches), fibre dédiée (haut débit) ou satellite (sites isolés). Une étude définit la meilleure option." },
      { q: "L'interconnexion est-elle sécurisée ?", a: "Oui. Les échanges entre sites sont chiffrés (VPN) et le réseau est segmenté, afin de protéger les données qui circulent entre vos locaux." },
      { q: "Peut-on ajouter un nouveau site plus tard ?", a: "Oui. Une architecture bien pensée permet d'ajouter facilement un nouveau site au réseau existant, avec le même niveau de sécurité et d'intégration." }
    ]
  },
  {
    category: "Interconnexion de sites",
    label: "Interconnexion réseau",
    pageTitle: "Interconnexion Réseau : Relier vos Réseaux en Toute Sécurité",
    href: "/services/interconnexion-reseau",
    icon: Network,
    desc: "Interconnexion de réseaux d'entreprise, sécurisée et performante.",
    image: IMG_RESEAU,
    alt: "interconnexion reseau entreprise abidjan",
    seoTitle: "Interconnexion Réseau à Abidjan | Entreprise informatique",
    seoDesc: "Interconnexion réseau à Abidjan, Côte d'Ivoire : relier vos réseaux et sites via VPN, routage et liaisons dédiées. Performances et sécurité. Demander un audit.",
    longDesc: "L'interconnexion réseau relie plusieurs réseaux d'entreprise pour qu'ils communiquent de façon fluide et sécurisée. Spécialiste de l'interconnexion réseau à Angré Star 14, Abidjan, Entreprise informatique met en place le routage et les liaisons nécessaires entre vos réseaux.",
    contentIntro: "Nous configurons le routage, les VPN et les équipements pour interconnecter vos réseaux, en garantissant performance, sécurité et facilité d'administration.",
    features: [
      "Routage inter-réseaux — configuration des routeurs pour faire communiquer vos réseaux efficacement.",
      "VPN sécurisés — tunnels chiffrés entre réseaux distants via Internet.",
      "Segmentation et sécurité — séparation des flux et contrôle des accès entre réseaux.",
      "Supervision — suivi de l'état des liaisons pour anticiper les incidents."
    ],
    faq: [
      { q: "Qu'est-ce que l'interconnexion réseau ?", a: "C'est le fait de relier plusieurs réseaux (de sites, de services ou de partenaires) pour qu'ils puissent échanger des données de façon contrôlée et sécurisée, via du routage et, souvent, des tunnels VPN." },
      { q: "Quelle différence avec l'interconnexion de sites ?", a: "L'interconnexion de sites est un cas d'usage de l'interconnexion réseau, centré sur les locaux d'une même entreprise. L'interconnexion réseau est un terme plus large qui peut aussi concerner des réseaux internes, partenaires ou cloud." },
      { q: "Comment garantir la sécurité entre réseaux interconnectés ?", a: "Par le chiffrement (VPN), la segmentation (VLAN, pare-feu), le contrôle des accès et la supervision, afin que seuls les flux autorisés circulent entre les réseaux." },
      { q: "Peut-on interconnecter son réseau avec un cloud ?", a: "Oui. On peut relier le réseau de l'entreprise à des ressources cloud via des liaisons sécurisées (VPN ou liaisons dédiées), pour un accès fluide aux applications hébergées." }
    ]
  },
  {
    category: "Interconnexion de sites",
    label: "Réseau inter-sites",
    pageTitle: "Réseau Inter-Sites : Une Infrastructure Unifiée pour vos Agences",
    href: "/services/reseau-inter-sites",
    icon: Share2,
    desc: "Création d'un réseau inter-sites unifié pour vos agences et bureaux.",
    image: IMG_TECH,
    alt: "reseau inter-sites agences abidjan",
    seoTitle: "Réseau Inter-Sites à Abidjan | Entreprise informatique",
    seoDesc: "Réseau inter-sites à Abidjan, Côte d'Ivoire : infrastructure unifiée reliant vos agences, plan d'adressage commun et sécurité centralisée. Demander un audit.",
    longDesc: "Un réseau inter-sites unifie l'ensemble de vos agences sous une même infrastructure, cohérente et sécurisée. Spécialiste du réseau inter-sites à Angré Star 14, Abidjan, Entreprise informatique conçoit des architectures multi-sites simples à exploiter.",
    contentIntro: "Nous bâtissons un réseau inter-sites avec un plan d'adressage commun, un routage optimisé et une sécurité centralisée, pour que vos agences fonctionnent comme un tout.",
    features: [
      "Plan d'adressage commun — une logique réseau cohérente sur l'ensemble de vos sites.",
      "Routage optimisé — chemins efficaces entre agences pour de bonnes performances.",
      "Sécurité centralisée — politiques de sécurité appliquées uniformément à tous les sites.",
      "Services partagés — serveurs, téléphonie et applications accessibles partout."
    ],
    faq: [
      { q: "Qu'est-ce qu'un réseau inter-sites ?", a: "C'est un réseau qui relie plusieurs sites d'une entreprise sous une infrastructure unifiée, avec un plan d'adressage et des règles communes, afin que tous les sites partagent ressources et services de façon transparente." },
      { q: "Faut-il un plan d'adressage commun ?", a: "Oui, c'est fortement recommandé. Un plan d'adressage cohérent évite les conflits d'adresses entre sites et simplifie le routage, la sécurité et l'administration de l'ensemble." },
      { q: "Comment assurer de bonnes performances entre sites ?", a: "En choisissant des liaisons adaptées au débit nécessaire, en optimisant le routage et, si besoin, en appliquant une qualité de service pour prioriser les flux critiques (téléphonie, applications métiers)." },
      { q: "Un réseau inter-sites est-il adapté aux PME ?", a: "Oui. Dès qu'une entreprise a deux sites ou plus à faire travailler ensemble, un réseau inter-sites bien conçu apporte simplicité, sécurité et efficacité, quelle que soit sa taille." }
    ]
  },
  {
    category: "Interconnexion de sites",
    label: "VPN site à site",
    pageTitle: "VPN Site à Site : Interconnexion Sécurisée via Internet",
    href: "/services/vpn-site-a-site",
    icon: Lock,
    desc: "Mise en place de VPN site à site pour relier vos locaux de façon chiffrée.",
    image: IMG_SECU,
    alt: "vpn site a site entreprise abidjan",
    seoTitle: "VPN Site à Site à Abidjan | Entreprise informatique",
    seoDesc: "VPN site à site à Abidjan, Côte d'Ivoire : tunnels chiffrés entre vos sites via Internet, accès sécurisé aux ressources et télétravail. Demander un audit.",
    longDesc: "Le VPN site à site est la solution économique et flexible pour relier des locaux distants en toute sécurité, en passant par Internet. Spécialiste du VPN site à site à Angré Star 14, Abidjan, Entreprise informatique déploie des tunnels chiffrés fiables entre vos sites.",
    contentIntro: "Nous configurons des tunnels VPN chiffrés entre vos pare-feu ou routeurs, pour que vos sites communiquent comme un seul réseau, avec un bon niveau de sécurité et un coût maîtrisé.",
    features: [
      "Tunnels chiffrés — échanges protégés entre vos sites via Internet (IPsec).",
      "Coût maîtrisé — s'appuie sur vos connexions Internet existantes, sans liaison dédiée coûteuse.",
      "Accès aux ressources — serveurs et applications d'un site accessibles depuis les autres.",
      "Compatibilité télétravail — accès distant sécurisé pour les collaborateurs nomades."
    ],
    faq: [
      { q: "Qu'est-ce qu'un VPN site à site ?", a: "C'est une liaison chiffrée (généralement IPsec) établie entre les équipements de deux sites via Internet, permettant à leurs réseaux de communiquer de façon sécurisée, comme s'ils étaient directement connectés." },
      { q: "Quelle est la différence entre VPN site à site et VPN nomade ?", a: "Le VPN site à site relie en permanence les réseaux de deux sites entre eux. Le VPN nomade (ou client) permet à un utilisateur isolé (en télétravail) de se connecter de façon sécurisée au réseau de l'entreprise depuis son ordinateur." },
      { q: "Le VPN site à site est-il fiable sur une connexion grand public ?", a: "Il fonctionne sur la plupart des connexions Internet, mais la stabilité dépend de leur qualité. Pour des usages critiques, on recommande des connexions professionnelles ou un lien de secours." },
      { q: "Faut-il des équipements spécifiques ?", a: "Il faut des pare-feu ou routeurs compatibles VPN de chaque côté. Nous pouvons utiliser vos équipements existants s'ils le permettent, ou en fournir des adaptés." }
    ]
  },
  {
    category: "Interconnexion de sites",
    label: "Liaison Point to Point",
    pageTitle: "Liaison Point-to-Point : Pont Sans Fil Haut Débit entre Bâtiments",
    href: "/services/liaison-point-to-point",
    icon: Waypoints,
    desc: "Pont sans fil Point-to-Point haut débit pour relier deux bâtiments proches.",
    image: IMG_TECH,
    alt: "liaison point to point abidjan",
    seoTitle: "Liaison Point-to-Point à Abidjan | Entreprise informatique",
    seoDesc: "Liaison Point-to-Point à Abidjan, Côte d'Ivoire : pont radio sans fil haut débit entre deux bâtiments, sans travaux de génie civil. Rapide à déployer.",
    longDesc: "La liaison Point-to-Point crée un pont sans fil haut débit entre deux bâtiments, sans tranchée ni câble à tirer. Spécialiste des liaisons Point-to-Point à Angré Star 14, Abidjan, Entreprise informatique déploie des ponts radio fiables et rapides à mettre en œuvre.",
    contentIntro: "Lorsque deux sites sont en visibilité directe, une liaison radio Point-to-Point relie leurs réseaux à haut débit, pour un coût et des délais bien inférieurs à une liaison câblée.",
    features: [
      "Pont sans fil haut débit — liaison radio directe entre deux points en visibilité.",
      "Sans génie civil — pas de tranchée ni de câble à tirer entre les bâtiments.",
      "Déploiement rapide — mise en service en quelques jours après étude de visibilité.",
      "Alternative à la fibre — solution économique quand le câblage est impossible ou trop coûteux."
    ],
    faq: [
      { q: "Qu'est-ce qu'une liaison Point-to-Point ?", a: "C'est une liaison radio directe entre deux antennes installées sur deux bâtiments en visibilité, créant un pont réseau sans fil à haut débit sans câble entre les sites." },
      { q: "Quelle distance peut couvrir une liaison Point-to-Point ?", a: "Selon le matériel et l'environnement, de quelques centaines de mètres à plusieurs kilomètres, à condition d'une visibilité dégagée entre les deux points (sans obstacle majeur)." },
      { q: "Faut-il une visibilité directe entre les sites ?", a: "Oui, une ligne de vue dégagée est nécessaire pour une liaison radio fiable. Une étude préalable vérifie la visibilité et les obstacles éventuels (bâtiments, arbres)." },
      { q: "La liaison Point-to-Point est-elle sensible à la pluie ?", a: "Les fortes pluies peuvent légèrement affecter certaines fréquences, mais un matériel bien choisi et bien dimensionné maintient une liaison stable dans la grande majorité des conditions." }
    ]
  },
  {
    category: "Interconnexion de sites",
    label: "Liaison radio",
    pageTitle: "Liaison Radio : Interconnexion Sans Fil entre vos Sites",
    href: "/services/liaison-radio",
    icon: Radio,
    desc: "Liaisons radio professionnelles pour relier vos sites sans câblage.",
    image: IMG_RESEAU,
    alt: "liaison radio interconnexion abidjan",
    seoTitle: "Liaison Radio pour Entreprises à Abidjan | Entreprise informatique",
    seoDesc: "Liaison radio à Abidjan, Côte d'Ivoire : interconnexion sans fil de vos sites, déploiement rapide sans câblage, haut débit. Alternative à la fibre.",
    longDesc: "La liaison radio relie vos sites par les ondes, sans câble à tirer, idéale quand le génie civil est impossible ou trop coûteux. Spécialiste des liaisons radio à Angré Star 14, Abidjan, Entreprise informatique déploie des liaisons sans fil professionnelles et fiables.",
    contentIntro: "Nous étudions la visibilité et l'environnement radio pour installer des liaisons sans fil stables entre vos sites, avec un bon débit et une mise en service rapide.",
    features: [
      "Interconnexion sans câble — relier des sites sans tranchée ni raccordement filaire.",
      "Déploiement rapide — installation en quelques jours après étude.",
      "Haut débit — débits adaptés au partage d'applications et de fichiers entre sites.",
      "Fiabilité — matériel professionnel et fréquences choisies pour limiter les interférences."
    ],
    faq: [
      { q: "Dans quels cas choisir une liaison radio ?", a: "Quand il est impossible ou trop coûteux de tirer un câble ou une fibre entre deux sites, et qu'une visibilité (ou quasi-visibilité) existe entre eux. C'est une alternative rapide et économique au génie civil." },
      { q: "La liaison radio est-elle sécurisée ?", a: "Oui. Les liaisons radio professionnelles chiffrent les communications, et on y ajoute généralement un VPN pour renforcer la confidentialité des échanges entre sites." },
      { q: "Quelle est la différence avec le Wi-Fi classique ?", a: "La liaison radio d'interconnexion utilise des antennes directionnelles dédiées pour relier deux points précis à longue portée, contrairement au Wi-Fi qui diffuse dans toutes les directions sur de courtes distances." },
      { q: "Les conditions météo affectent-elles la liaison ?", a: "Les intempéries peuvent influer sur certaines fréquences, mais un dimensionnement correct et un bon choix de matériel assurent une liaison stable dans la quasi-totalité des situations." }
    ]
  },
  {
    category: "Interconnexion de sites",
    label: "Liaison sans fil longue distance",
    pageTitle: "Liaison Sans Fil Longue Distance entre Sites Distants",
    href: "/services/liaison-sans-fil-longue-distance",
    icon: Wifi,
    desc: "Liaisons sans fil longue distance pour relier des sites éloignés.",
    image: IMG_CLOUD,
    alt: "liaison sans fil longue distance cote d'ivoire",
    seoTitle: "Liaison Sans Fil Longue Distance à Abidjan | Entreprise informatique",
    seoDesc: "Liaison sans fil longue distance à Abidjan et en Côte d'Ivoire : relier des sites éloignés par radio haut débit, sans câblage. Demander un audit.",
    longDesc: "Relier des sites éloignés sans câblage est possible grâce aux liaisons sans fil longue distance. Spécialiste de ces liaisons à Angré Star 14, Abidjan, Entreprise informatique déploie des ponts radio longue portée pour interconnecter vos sites distants en Côte d'Ivoire.",
    contentIntro: "Avec des antennes directionnelles et un relais si nécessaire, nous établissons des liaisons sans fil fiables sur de longues distances, là où le câblage n'est pas envisageable.",
    features: [
      "Longue portée — liaisons radio sur plusieurs kilomètres entre sites en visibilité.",
      "Relais intermédiaires — contournement des obstacles via des points relais si besoin.",
      "Haut débit — bande passante adaptée aux échanges entre sites distants.",
      "Étude de faisabilité — analyse de la visibilité et du profil du terrain avant déploiement."
    ],
    faq: [
      { q: "Jusqu'à quelle distance peut-on établir une liaison sans fil ?", a: "Avec du matériel professionnel et une visibilité dégagée, on peut atteindre plusieurs kilomètres, voire davantage avec des relais. Une étude de faisabilité précise la portée réaliste selon le terrain." },
      { q: "Que faire s'il y a des obstacles entre les deux sites ?", a: "On peut installer un ou plusieurs points relais intermédiaires pour contourner les obstacles (collines, bâtiments) et maintenir la liaison entre les sites distants." },
      { q: "La liaison longue distance est-elle fiable ?", a: "Oui, à condition d'une étude sérieuse (visibilité, fréquences, dimensionnement) et d'un matériel adapté. On peut aussi prévoir une redondance pour les usages critiques." },
      { q: "Est-ce moins cher qu'une fibre dédiée ?", a: "Souvent oui, surtout sur de longues distances où la fibre impliquerait des travaux de génie civil importants. La liaison sans fil évite ces coûts, avec une mise en service plus rapide." }
    ]
  },
  {
    category: "Interconnexion de sites",
    label: "Interconnexion agences",
    pageTitle: "Interconnexion d'Agences : Relier vos Points de Vente et Bureaux",
    href: "/services/interconnexion-agences",
    icon: Building2,
    desc: "Interconnexion de vos agences, points de vente et bureaux en un réseau unique.",
    image: IMG_DESK,
    alt: "interconnexion agences entreprise abidjan",
    seoTitle: "Interconnexion d'Agences à Abidjan | Entreprise informatique",
    seoDesc: "Interconnexion d'agences à Abidjan, Côte d'Ivoire : relier points de vente et bureaux, téléphonie et applications partagées, sécurité centralisée.",
    longDesc: "Les entreprises à plusieurs agences ont besoin que chaque point partage les mêmes outils et données. Spécialiste de l'interconnexion d'agences à Angré Star 14, Abidjan, Entreprise informatique relie vos points de vente et bureaux en un réseau cohérent.",
    contentIntro: "Nous interconnectons vos agences pour centraliser applications, téléphonie et données, avec une sécurité uniforme et une administration simplifiée de l'ensemble.",
    features: [
      "Agences reliées — chaque point de vente ou bureau rattaché au réseau de l'entreprise.",
      "Applications centralisées — caisse, stock, CRM et ERP partagés entre agences.",
      "Téléphonie unifiée — appels inter-agences gratuits et numérotation commune.",
      "Sécurité homogène — mêmes règles de sécurité appliquées à toutes les agences."
    ],
    faq: [
      { q: "Pourquoi interconnecter ses agences ?", a: "Pour que chaque agence accède aux mêmes applications et données (caisse, stock, CRM), centraliser la gestion, unifier la téléphonie et appliquer une sécurité cohérente, au lieu de gérer des sites isolés." },
      { q: "Les logiciels de caisse et de stock peuvent-ils être partagés ?", a: "Oui. Une fois les agences interconnectées, les applications métiers (caisse, gestion de stock, CRM, ERP) peuvent être centralisées et accessibles en temps réel depuis chaque point." },
      { q: "Comment relier une nouvelle agence ?", a: "On choisit la liaison adaptée (VPN, radio, Starlink) selon l'emplacement, puis on la raccorde au réseau existant avec les mêmes règles de sécurité et d'accès que les autres agences." },
      { q: "La téléphonie peut-elle être mutualisée entre agences ?", a: "Oui. Avec une téléphonie IP interconnectée, les appels entre agences sont gratuits et un plan de numérotation commun facilite les communications internes." }
    ]
  },
  {
    category: "Interconnexion de sites",
    label: "Réseau multi-sites",
    pageTitle: "Réseau Multi-Sites : Une Infrastructure Cohérente et Évolutive",
    href: "/services/reseau-multi-sites",
    icon: Globe,
    desc: "Conception et gestion de réseaux multi-sites performants et sécurisés.",
    image: IMG_SERVEUR,
    alt: "reseau multi-sites entreprise cote d'ivoire",
    seoTitle: "Réseau Multi-Sites à Abidjan | Entreprise informatique",
    seoDesc: "Réseau multi-sites à Abidjan et en Côte d'Ivoire : architecture unifiée, routage, sécurité centralisée et supervision. Évolutif. Demander un audit.",
    longDesc: "Un réseau multi-sites relie l'ensemble de vos implantations sous une architecture unique, pensée pour durer et évoluer. Spécialiste des réseaux multi-sites à Angré Star 14, Abidjan, Entreprise informatique conçoit des infrastructures cohérentes pour les entreprises étendues.",
    contentIntro: "Nous concevons votre réseau multi-sites avec une architecture unifiée, un routage optimisé, une sécurité centralisée et une supervision globale, prête à accueillir de nouveaux sites.",
    features: [
      "Architecture unifiée — une logique commune pour tous vos sites, simple à exploiter.",
      "Sécurité centralisée — politiques et supervision gérées de façon globale.",
      "Routage et QoS — chemins optimisés et priorisation des flux critiques entre sites.",
      "Évolutivité — ajout de nouveaux sites sans refondre l'infrastructure."
    ],
    faq: [
      { q: "Qu'est-ce qu'un réseau multi-sites ?", a: "C'est une infrastructure réseau qui relie toutes les implantations d'une entreprise (siège, agences, entrepôts) sous une architecture unique et cohérente, avec une sécurité et une administration centralisées." },
      { q: "Comment superviser un réseau multi-sites ?", a: "Via des outils de supervision centralisés qui surveillent l'état des liaisons, des équipements et des services sur tous les sites, avec des alertes pour intervenir avant qu'un incident n'impacte l'activité." },
      { q: "Peut-on prioriser certains flux entre sites ?", a: "Oui. La qualité de service (QoS) permet de prioriser les flux sensibles (téléphonie, visioconférence, applications métiers) pour garantir leur bon fonctionnement entre les sites." },
      { q: "Le réseau multi-sites est-il évolutif ?", a: "Oui. Une architecture bien conçue permet d'ajouter de nouveaux sites ou d'augmenter les débits sans tout reconstruire, accompagnant la croissance de l'entreprise." }
    ]
  },
  {
    category: "Interconnexion de sites",
    label: "Interconnexion de sites Abidjan",
    pageTitle: "Interconnexion de Sites à Abidjan : Relier vos Locaux dans la Ville",
    href: "/services/interconnexion-sites-abidjan",
    icon: MapPin,
    desc: "Interconnexion de vos sites situés à Abidjan, par VPN, radio ou fibre.",
    image: IMG_RESEAU,
    alt: "interconnexion de sites abidjan",
    seoTitle: "Interconnexion de Sites à Abidjan | Entreprise informatique",
    seoDesc: "Interconnexion de sites à Abidjan, Côte d'Ivoire : relier vos locaux de la ville par VPN, liaison radio ou fibre. Réseau unifié et sécurisé. Demander un audit.",
    longDesc: "Les entreprises d'Abidjan avec plusieurs locaux dans la ville gagnent à les relier en un réseau unique. Spécialiste de l'interconnexion de sites à Angré Star 14, Abidjan, Entreprise informatique déploie les liaisons adaptées au contexte urbain d'Abidjan.",
    contentIntro: "Selon la distance entre vos locaux dans Abidjan, nous choisissons la liaison la plus pertinente — VPN, pont radio ou fibre — pour un réseau unifié, rapide et sécurisé.",
    features: [
      "Liaisons adaptées à Abidjan — VPN, radio Point-to-Point ou fibre selon vos locaux.",
      "Intervention locale rapide — techniciens basés à Abidjan pour l'étude et le déploiement.",
      "Réseau unifié — vos locaux de la ville reliés comme un seul réseau.",
      "Sécurité et performance — échanges chiffrés et débits adaptés à vos usages."
    ],
    faq: [
      { q: "Comment relier deux locaux situés dans Abidjan ?", a: "Selon la distance et la visibilité, on utilise un VPN via Internet, un pont radio Point-to-Point (bâtiments proches en visibilité) ou une fibre dédiée. Une étude détermine la meilleure option pour vos locaux." },
      { q: "Quel est le délai de déploiement à Abidjan ?", a: "Un VPN se met en place rapidement ; une liaison radio en quelques jours après étude de visibilité ; une fibre dépend des travaux et de l'opérateur. Nous précisons le planning après l'étude." },
      { q: "La liaison est-elle sécurisée ?", a: "Oui. Les échanges entre vos sites sont chiffrés (VPN) et le réseau segmenté, afin de protéger vos données qui circulent entre les locaux." },
      { q: "Intervenez-vous pour l'étude sur place ?", a: "Oui. Notre équipe basée à Angré Star 14 se déplace sur vos sites d'Abidjan pour étudier la faisabilité et proposer la solution d'interconnexion la plus adaptée." }
    ]
  },
  {
    category: "Interconnexion de sites",
    label: "Interconnexion réseau Côte d'Ivoire",
    pageTitle: "Interconnexion Réseau en Côte d'Ivoire : Relier vos Sites dans le Pays",
    href: "/services/interconnexion-reseau-cote-divoire",
    icon: Globe,
    desc: "Interconnexion de vos sites répartis partout en Côte d'Ivoire.",
    image: IMG_CLOUD,
    alt: "interconnexion reseau cote d'ivoire",
    seoTitle: "Interconnexion Réseau Côte d'Ivoire | Entreprise informatique",
    seoDesc: "Interconnexion réseau en Côte d'Ivoire : relier vos sites d'Abidjan et de l'intérieur du pays par VPN, radio ou satellite Starlink. Demander un audit.",
    longDesc: "Relier des sites répartis à travers la Côte d'Ivoire demande les bonnes technologies et une bonne connaissance du terrain. Spécialiste de l'interconnexion réseau en Côte d'Ivoire et basé à Angré Star 14, Abidjan, Entreprise informatique relie vos sites, y compris les plus éloignés.",
    contentIntro: "Entre Abidjan et l'intérieur du pays, nous combinons VPN, liaisons radio et satellite Starlink pour relier tous vos sites, même ceux mal desservis par les réseaux terrestres.",
    features: [
      "Couverture nationale — relier vos sites partout en Côte d'Ivoire, villes et zones reculées.",
      "Technologies combinées — VPN, radio longue distance et Starlink selon l'emplacement.",
      "Sites isolés raccordés — connexion satellite pour les zones sans réseau terrestre fiable.",
      "Support local — équipe basée à Abidjan pour l'étude, le déploiement et la maintenance."
    ],
    faq: [
      { q: "Peut-on relier un site en zone reculée de Côte d'Ivoire ?", a: "Oui. Lorsque les réseaux terrestres sont absents ou peu fiables, une connexion satellite comme Starlink permet de raccorder un site isolé au réseau de l'entreprise, puis de le sécuriser par VPN." },
      { q: "Quelles technologies pour relier Abidjan à l'intérieur du pays ?", a: "Selon les sites : VPN sur les connexions Internet existantes, liaisons radio longue distance avec relais, ou satellite Starlink pour les zones mal desservies. On combine souvent plusieurs approches." },
      { q: "Comment garantir la sécurité sur de longues distances ?", a: "Les échanges sont chiffrés par VPN quelle que soit la liaison physique utilisée, ce qui protège les données même lorsqu'elles transitent par Internet ou le satellite." },
      { q: "Assurez-vous la maintenance des sites distants ?", a: "Oui. Nous supervisons les liaisons à distance et intervenons sur site lorsque nécessaire, avec une équipe basée à Abidjan couvrant l'ensemble du pays." }
    ]
  },
  {
    category: "Interconnexion de sites",
    label: "Starlink entreprise Côte d'Ivoire",
    pageTitle: "Starlink Entreprise en Côte d'Ivoire : Connecter vos Sites par Satellite",
    href: "/services/starlink-entreprise-cote-divoire",
    icon: SatelliteDish,
    desc: "Connectivité Starlink pour entreprises : relier vos sites isolés par satellite.",
    image: IMG_STARLINK,
    alt: "starlink entreprise cote d'ivoire interconnexion",
    seoTitle: "Starlink Entreprise Côte d'Ivoire | Entreprise informatique",
    seoDesc: "Starlink pour entreprises en Abidjan, Côte d'Ivoire : internet satellite haut débit pour sites isolés, interconnexion et secours de liaison. Installation pro.",
    longDesc: "Starlink apporte un internet satellite haut débit là où les réseaux terrestres font défaut, idéal pour connecter et interconnecter des sites d'entreprise isolés. Spécialiste de Starlink entreprise en Côte d'Ivoire et basé à Angré Star 14, Abidjan, Entreprise informatique déploie des solutions professionnelles autour de Starlink.",
    contentIntro: "Nous installons et intégrons Starlink à votre réseau d'entreprise : connexion de sites isolés, interconnexion par VPN et solution de secours pour fiabiliser vos liaisons critiques.",
    features: [
      "Internet satellite haut débit — connecter des sites sans réseau terrestre fiable.",
      "Intégration au réseau d'entreprise — Starlink raccordé et sécurisé par VPN pour relier vos sites.",
      "Solution de secours — bascule sur Starlink en cas de coupure de la liaison principale.",
      "Installation professionnelle — étude d'obstruction, fixation et configuration par nos techniciens."
    ],
    faq: [
      { q: "Starlink convient-il à un usage professionnel en Côte d'Ivoire ?", a: "Oui. Starlink offre un bon débit et une faible latence, adaptés aux usages professionnels, en particulier pour les sites isolés ou mal desservis par les opérateurs terrestres." },
      { q: "Peut-on interconnecter des sites via Starlink ?", a: "Oui. Starlink fournit la connexion Internet du site, sur laquelle on établit un VPN pour l'interconnecter de façon sécurisée au reste du réseau de l'entreprise." },
      { q: "Starlink peut-il servir de connexion de secours ?", a: "Oui. Starlink est une excellente solution de secours : en cas de coupure de la liaison principale, le réseau bascule automatiquement sur Starlink pour maintenir l'activité." },
      { q: "Quelle différence avec l'offre Starlink résidentielle ?", a: "Pour une entreprise, on privilégie une installation professionnelle (étude d'obstruction, fixation sécurisée, intégration réseau et VPN) et, selon les besoins, des forfaits adaptés à un usage professionnel et à la priorité de trafic." }
    ]
  },
  {
    category: "Contrôle d'accès",
    label: "Contrôle d'accès Côte d'Ivoire",
    pageTitle: "Contrôle d'Accès en Côte d'Ivoire : Sécurisez vos Locaux",
    href: "/services/controle-acces-cote-divoire",
    icon: Fingerprint,
    desc: "Installation de systèmes de contrôle d'accès pour entreprises partout en Côte d'Ivoire.",
    image: IMG_ACCES,
    alt: "controle d'acces cote d'ivoire",
    seoTitle: "Contrôle d'Accès Côte d'Ivoire | Entreprise informatique",
    seoDesc: "Contrôle d'accès en Côte d'Ivoire : badge, biométrie et serrures électriques pour sécuriser vos locaux, à Abidjan et partout dans le pays. Demander un audit.",
    longDesc: "Sécuriser l'accès à ses locaux est une préoccupation croissante pour les entreprises de Côte d'Ivoire. Spécialiste du contrôle d'accès et basé à Angré Star 14, Abidjan, Entreprise informatique installe des systèmes fiables partout dans le pays, y compris pour les sites multiples.",
    contentIntro: "Que votre entreprise ait un seul site ou plusieurs implantations en Côte d'Ivoire, nous déployons des solutions de contrôle d'accès cohérentes, avec une gestion centralisée des droits sur l'ensemble de vos locaux.",
    features: [
      "Déploiement national — installation de systèmes de contrôle d'accès partout en Côte d'Ivoire.",
      "Gestion multi-sites — droits d'accès administrés de façon centralisée sur tous vos locaux.",
      "Matériel adapté au climat — équipements résistants à la chaleur et à la poussière.",
      "Support local — équipe basée à Abidjan pour l'installation et la maintenance."
    ],
    faq: [
      { q: "Installez-vous le contrôle d'accès en dehors d'Abidjan ?", a: "Oui. Nous intervenons partout en Côte d'Ivoire pour installer et maintenir des systèmes de contrôle d'accès, y compris pour des entreprises disposant de plusieurs sites à travers le pays." },
      { q: "Peut-on gérer les droits d'accès de plusieurs sites depuis un seul endroit ?", a: "Oui. Un logiciel de gestion centralisé permet d'administrer les droits d'accès de tous vos sites en Côte d'Ivoire depuis une seule interface." },
      { q: "Le matériel résiste-t-il au climat local ?", a: "Nous sélectionnons des lecteurs et serrures adaptés à la chaleur et à la poussière, avec les indices de protection nécessaires pour une installation durable." },
      { q: "Proposez-vous un contrat de maintenance ?", a: "Oui. Nous proposons des contrats de maintenance pour vérifier régulièrement le bon fonctionnement de vos lecteurs, serrures et logiciels de gestion." }
    ]
  },
  {
    category: "Contrôle d'accès",
    label: "Contrôle d'accès Abidjan",
    pageTitle: "Contrôle d'Accès à Abidjan : Sécurisez l'Entrée de vos Locaux",
    href: "/services/controle-acces-abidjan",
    icon: MapPin,
    desc: "Installation de contrôle d'accès professionnel pour les entreprises d'Abidjan.",
    image: IMG_ACCES,
    alt: "controle d'acces abidjan",
    seoTitle: "Contrôle d'Accès à Abidjan | Entreprise informatique",
    seoDesc: "Contrôle d'accès à Abidjan, Côte d'Ivoire : badgeuse, lecteur biométrique et serrure électrique pour bureaux, commerces et entrepôts. Demander un audit.",
    longDesc: "Bureaux, commerces et entrepôts d'Abidjan ont besoin d'un contrôle d'accès fiable pour protéger leurs locaux et leurs équipes. Spécialiste du contrôle d'accès à Angré Star 14, Abidjan, Entreprise informatique installe des systèmes professionnels adaptés à chaque local.",
    contentIntro: "Nous étudions vos locaux à Abidjan pour sécuriser les entrées sensibles (accueil, bureaux, réserves, parkings) avec des lecteurs performants et une gestion simple des droits d'accès.",
    features: [
      "Intervention rapide à Abidjan — étude sur site et installation par nos techniciens locaux.",
      "Sécurisation des zones sensibles — accueil, bureaux, réserves et parkings.",
      "Badge ou biométrie — solution adaptée au niveau de sécurité souhaité.",
      "Gestion simple des droits — ajout et suppression d'accès en quelques clics."
    ],
    faq: [
      { q: "Quel système choisir pour mon local à Abidjan ?", a: "Le choix dépend du niveau de sécurité souhaité et du nombre d'utilisateurs : badge RFID pour un usage courant, biométrie pour les zones sensibles. Une étude sur site permet de recommander la solution adaptée." },
      { q: "Quel délai pour installer un contrôle d'accès à Abidjan ?", a: "Pour une porte standard, l'installation se fait généralement en une journée après validation de l'étude. Les projets multi-portes sont planifiés par étapes." },
      { q: "Peut-on ajouter des portes plus tard ?", a: "Oui. Un système bien dimensionné permet d'ajouter des lecteurs supplémentaires au fur et à mesure de vos besoins, sans tout remplacer." },
      { q: "Le système fonctionne-t-il en cas de coupure de courant ?", a: "Les installations prévoient des solutions de secours (batteries, mode dégradé) pour garantir la sécurité des personnes tout en maintenant le contrôle d'accès." }
    ]
  },
  {
    category: "Contrôle d'accès",
    label: "Contrôle d'accès biométrique",
    pageTitle: "Contrôle d'Accès Biométrique : Identification par Empreinte ou Visage",
    href: "/services/controle-acces-biometrique",
    icon: ScanFace,
    desc: "Systèmes biométriques (empreinte, visage) pour un contrôle d'accès de haute sécurité.",
    image: IMG_ACCES,
    alt: "controle d'acces biometrique abidjan",
    seoTitle: "Contrôle d'Accès Biométrique à Abidjan | Entreprise informatique",
    seoDesc: "Contrôle d'accès biométrique à Abidjan, Côte d'Ivoire : empreinte digitale, reconnaissance faciale, haute sécurité sans badge à perdre. Demander un audit.",
    longDesc: "La biométrie identifie la personne elle-même, pas un objet qu'elle porte, pour un niveau de sécurité supérieur. Spécialiste du contrôle d'accès biométrique à Angré Star 14, Abidjan, Entreprise informatique déploie des lecteurs d'empreinte et de reconnaissance faciale fiables.",
    contentIntro: "Nous installons des lecteurs biométriques (empreinte digitale ou reconnaissance faciale) pour sécuriser vos zones sensibles, sans risque de badge prêté, perdu ou copié.",
    features: [
      "Identification par empreinte digitale — reconnaissance rapide et fiable, sans badge à porter.",
      "Reconnaissance faciale — contrôle sans contact, pratique pour les flux importants.",
      "Sécurité renforcée — impossible de prêter ou de dupliquer sa propre biométrie.",
      "Intégration logicielle — gestion des droits biométriques depuis le même logiciel que vos autres accès."
    ],
    faq: [
      { q: "La biométrie est-elle plus sûre que le badge ?", a: "Oui. Un badge peut être prêté, perdu ou copié, alors que l'empreinte digitale ou le visage sont propres à chaque personne et ne peuvent pas être transmis à quelqu'un d'autre." },
      { q: "Quelle est la différence entre empreinte digitale et reconnaissance faciale ?", a: "L'empreinte digitale nécessite un contact avec le lecteur et est très fiable. La reconnaissance faciale fonctionne sans contact, ce qui est pratique pour les flux importants, avec une fiabilité désormais très élevée sur les équipements professionnels." },
      { q: "Les données biométriques sont-elles stockées de façon sécurisée ?", a: "Oui. Les systèmes professionnels stockent un gabarit chiffré de l'empreinte ou du visage, non réversible, et non l'image brute, ce qui protège les données personnelles des utilisateurs." },
      { q: "Peut-on combiner biométrie et badge ?", a: "Oui. Pour les zones les plus sensibles, on peut exiger une double authentification (badge et empreinte), tout en gardant un contrôle plus simple sur les zones moins critiques." }
    ]
  },
  {
    category: "Contrôle d'accès",
    label: "Contrôle d'accès entreprise",
    pageTitle: "Contrôle d'Accès d'Entreprise à Abidjan : Sécurité et Gestion des Droits",
    href: "/services/controle-acces-entreprise",
    icon: Building2,
    desc: "Solutions de contrôle d'accès complètes pour bureaux, commerces et sites industriels.",
    image: IMG_ACCES,
    alt: "controle d'acces entreprise abidjan",
    seoTitle: "Contrôle d'Accès Entreprise à Abidjan | Entreprise informatique",
    seoDesc: "Contrôle d'accès d'entreprise à Abidjan, Côte d'Ivoire : gestion des droits par service, horaires et zones, journal des accès. Sécurité professionnelle.",
    longDesc: "Une entreprise a souvent besoin de différencier les droits d'accès selon les services, les horaires et les zones sensibles. Spécialiste du contrôle d'accès d'entreprise à Angré Star 14, Abidjan, Entreprise informatique conçoit des solutions complètes et évolutives.",
    contentIntro: "Nous configurons des droits d'accès différenciés par collaborateur, service, zone et horaire, avec un journal complet des passages pour une sécurité maîtrisée et traçable.",
    features: [
      "Droits différenciés — accès paramétrés par collaborateur, service et plage horaire.",
      "Zones sensibles protégées — niveau de sécurité renforcé sur les espaces critiques (data room, caisse, stock).",
      "Journal des accès — historique complet et exploitable des passages, utile en cas d'incident.",
      "Évolutivité — ajout de portes, de zones ou d'utilisateurs sans tout reconfigurer."
    ],
    faq: [
      { q: "Peut-on donner des droits différents selon les collaborateurs ?", a: "Oui. Chaque utilisateur peut avoir des droits d'accès propres : zones autorisées, horaires de passage et niveau d'authentification requis, ajustables à tout moment." },
      { q: "Comment protéger une zone particulièrement sensible ?", a: "On peut y exiger une authentification renforcée (biométrie, double facteur) et restreindre l'accès à un nombre limité de personnes, avec une journalisation systématique des passages." },
      { q: "Le journal des accès est-il consultable facilement ?", a: "Oui. Le logiciel de gestion permet de consulter l'historique des passages par utilisateur, par porte ou par période, utile pour la sécurité et les audits internes." },
      { q: "Le système s'adapte-t-il à une entreprise en croissance ?", a: "Oui. L'ajout de nouvelles portes, zones ou utilisateurs se fait sans remplacer l'installation existante, ce qui accompagne la croissance de l'entreprise." }
    ]
  },
  {
    category: "Contrôle d'accès",
    label: "Système de contrôle d'accès",
    pageTitle: "Système de Contrôle d'Accès Complet pour Entreprises à Abidjan",
    href: "/services/systeme-controle-acces",
    icon: DoorClosed,
    desc: "Conception de systèmes de contrôle d'accès complets, du lecteur au logiciel de gestion.",
    image: IMG_ACCES,
    alt: "systeme de controle d'acces abidjan",
    seoTitle: "Système de Contrôle d'Accès à Abidjan | Entreprise informatique",
    seoDesc: "Système de contrôle d'accès complet à Abidjan, Côte d'Ivoire : lecteurs, serrures, logiciel de gestion et intégration vidéosurveillance. Demander un audit.",
    longDesc: "Un système de contrôle d'accès efficace est un ensemble cohérent : lecteurs, serrures, logiciel de gestion et, souvent, intégration à la vidéosurveillance. Spécialiste des systèmes de contrôle d'accès à Angré Star 14, Abidjan, Entreprise informatique conçoit des solutions complètes et fiables.",
    contentIntro: "Nous concevons votre système de A à Z, en dimensionnant chaque élément (lecteurs, serrures, logiciel, alimentation de secours) pour une sécurité cohérente et une administration simple.",
    features: [
      "Architecture complète — lecteurs, serrures, contrôleurs et logiciel pensés ensemble.",
      "Intégration vidéosurveillance — vérification visuelle des accès couplée au contrôle.",
      "Alimentation de secours — fonctionnement maintenu en cas de coupure électrique.",
      "Évolutivité — système prêt à accueillir de nouvelles portes sans tout remplacer."
    ],
    faq: [
      { q: "De quoi se compose un système de contrôle d'accès ?", a: "Il se compose de lecteurs (badge, biométrie, code), de serrures ou gâches électriques, d'un ou plusieurs contrôleurs, et d'un logiciel de gestion centralisant les droits et l'historique des accès." },
      { q: "Peut-on coupler le contrôle d'accès à la vidéosurveillance ?", a: "Oui. L'intégration permet d'associer chaque passage à une image vidéo, pour vérifier visuellement les accès et renforcer la sécurité globale de vos locaux." },
      { q: "Le système fonctionne-t-il sans électricité ?", a: "Un onduleur ou une batterie de secours maintient le contrôle d'accès en cas de coupure, le temps nécessaire, tout en garantissant la sécurité des personnes (ouverture d'urgence)." },
      { q: "Peut-on superviser le système à distance ?", a: "Oui. La plupart des logiciels de gestion permettent de consulter les accès et d'administrer les droits à distance, depuis un ordinateur ou une application dédiée." }
    ]
  },
  {
    category: "Contrôle d'accès",
    label: "Badgeuse",
    pageTitle: "Badgeuse pour Entreprises à Abidjan : Accès et Pointage",
    href: "/services/badgeuse",
    icon: CreditCard,
    desc: "Installation de badgeuses pour le contrôle d'accès et le pointage des collaborateurs.",
    image: IMG_ACCES,
    alt: "badgeuse entreprise abidjan",
    seoTitle: "Badgeuse pour Entreprise à Abidjan | Entreprise informatique",
    seoDesc: "Badgeuse à Abidjan, Côte d'Ivoire : contrôle d'accès par badge RFID, pointage des horaires et gestion des entrées. Installation professionnelle.",
    longDesc: "La badgeuse reste une solution simple et économique pour contrôler les accès et suivre la présence des collaborateurs. Spécialiste des badgeuses à Angré Star 14, Abidjan, Entreprise informatique installe des solutions fiables pour vos bureaux et sites de production.",
    contentIntro: "Nous installons des badgeuses pour sécuriser vos entrées et, si vous le souhaitez, suivre les horaires de présence de vos collaborateurs, avec une gestion centralisée des badges.",
    features: [
      "Badge RFID — identification rapide et fiable par carte ou porte-clés sans contact.",
      "Pointage des horaires — suivi des entrées et sorties pour la gestion du temps de travail.",
      "Gestion centralisée — attribution, blocage et suivi des badges depuis un logiciel unique.",
      "Export des données — rapports de présence exploitables pour la gestion RH."
    ],
    faq: [
      { q: "Qu'est-ce qu'une badgeuse ?", a: "Une badgeuse est un dispositif qui lit un badge (carte ou porte-clés RFID) pour identifier une personne, utilisée pour contrôler l'accès à un local ou pour enregistrer les horaires d'entrée et de sortie des collaborateurs." },
      { q: "La badgeuse peut-elle servir à la fois d'accès et de pointage ?", a: "Oui. Une même badgeuse peut gérer l'ouverture de la porte et l'enregistrement des horaires de présence, avec des rapports exploitables pour la gestion du temps de travail." },
      { q: "Que faire en cas de badge perdu ?", a: "Le badge perdu est immédiatement désactivé dans le logiciel de gestion, sans impact sur les autres utilisateurs, et un nouveau badge est attribué à la personne concernée." },
      { q: "Peut-on exporter les données de pointage vers la paie ?", a: "Oui. Les données de présence peuvent généralement être exportées dans un format exploitable par votre logiciel de paie ou de gestion RH, selon la solution choisie." }
    ]
  },
  {
    category: "Contrôle d'accès",
    label: "Lecteur biométrique",
    pageTitle: "Lecteur Biométrique pour Entreprises à Abidjan",
    href: "/services/lecteur-biometrique",
    icon: Fingerprint,
    desc: "Installation de lecteurs biométriques (empreinte, visage) pour vos accès sensibles.",
    image: IMG_ACCES,
    alt: "lecteur biometrique abidjan",
    seoTitle: "Lecteur Biométrique à Abidjan | Entreprise informatique",
    seoDesc: "Lecteur biométrique à Abidjan, Côte d'Ivoire : empreinte digitale et reconnaissance faciale pour sécuriser vos accès sensibles. Installation pro.",
    longDesc: "Le lecteur biométrique est le cœur du contrôle d'accès de haute sécurité, identifiant chaque personne de façon unique. Spécialiste des lecteurs biométriques à Angré Star 14, Abidjan, Entreprise informatique installe et configure des équipements fiables pour vos zones sensibles.",
    contentIntro: "Nous sélectionnons et installons le lecteur biométrique adapté à votre environnement (empreinte digitale, reconnaissance faciale) et à votre niveau d'exigence en matière de sécurité.",
    features: [
      "Lecteurs d'empreinte digitale — rapides, fiables, et éprouvés pour un usage quotidien intensif.",
      "Reconnaissance faciale — contrôle sans contact, adapté aux flux importants.",
      "Robustesse environnementale — équipements adaptés à la chaleur, à l'humidité et à la poussière.",
      "Configuration précise — réglage de la sensibilité et des droits pour limiter faux rejets et faux positifs."
    ],
    faq: [
      { q: "Quel lecteur biométrique choisir pour mon entreprise ?", a: "Le choix dépend du flux de personnes, de l'environnement (intérieur/extérieur) et du niveau de sécurité requis. Un lecteur d'empreinte convient à la plupart des usages ; la reconnaissance faciale est appréciée pour les accès sans contact à fort trafic." },
      { q: "Le lecteur biométrique fonctionne-t-il avec des mains sales ou abîmées ?", a: "Les lecteurs professionnels modernes sont conçus pour rester performants dans des conditions variées, mais en cas de doigts très abîmés ou mouillés, on peut prévoir un mode de secours (badge ou code) en complément." },
      { q: "Combien de personnes peut gérer un lecteur biométrique ?", a: "Cela dépend du modèle, de quelques dizaines à plusieurs milliers d'utilisateurs enregistrés. Nous dimensionnons le choix du lecteur selon l'effectif de votre entreprise." },
      { q: "Peut-on installer plusieurs lecteurs reliés entre eux ?", a: "Oui. Plusieurs lecteurs peuvent être reliés à un même logiciel de gestion, pour une administration centralisée des droits sur toutes les portes équipées." }
    ]
  },
  {
    category: "Contrôle d'accès",
    label: "Serrure électrique",
    pageTitle: "Serrure Électrique pour Entreprises à Abidjan",
    href: "/services/serrure-electrique",
    icon: KeyRound,
    desc: "Installation de serrures et gâches électriques pilotées par votre contrôle d'accès.",
    image: IMG_ACCES,
    alt: "serrure electrique entreprise abidjan",
    seoTitle: "Serrure Électrique à Abidjan | Entreprise informatique",
    seoDesc: "Serrure électrique à Abidjan, Côte d'Ivoire : gâches et serrures pilotées par badge, biométrie ou code, pour portes et portails. Installation pro.",
    longDesc: "La serrure électrique est l'élément mécanique qui exécute l'ouverture pilotée par votre système de contrôle d'accès. Spécialiste des serrures électriques à Angré Star 14, Abidjan, Entreprise informatique installe des serrures et gâches adaptées à vos portes et portails.",
    contentIntro: "Nous sélectionnons et posons la serrure électrique adaptée à chaque porte (bois, métal, vitrée) et l'intégrons à votre système de contrôle d'accès, avec une sécurité renforcée.",
    features: [
      "Gâches et serrures électriques — adaptées aux portes battantes, vitrées ou métalliques.",
      "Pilotage par badge, code ou biométrie — ouverture commandée par votre système de contrôle d'accès.",
      "Sécurité incendie — ouverture automatique en cas d'alarme pour garantir l'évacuation.",
      "Installation soignée — pose propre, sans fragiliser la porte ou son encadrement."
    ],
    faq: [
      { q: "Quelle est la différence entre une serrure et une gâche électrique ?", a: "La serrure électrique remplace le mécanisme de verrouillage classique de la porte. La gâche électrique, elle, remplace la pièce fixe où vient s'enclencher le pêne, permettant de libérer la porte sans actionner la poignée." },
      { q: "La serrure électrique s'ouvre-t-elle en cas de coupure de courant ?", a: "Cela dépend du modèle : certaines sont à sécurité positive (ouvertes sans courant, pour l'évacuation), d'autres à sécurité négative (verrouillées sans courant). Le choix se fait selon les contraintes de sécurité incendie et d'accès." },
      { q: "Peut-on installer une serrure électrique sur une porte vitrée ?", a: "Oui. Il existe des gâches et serrures spécifiquement conçues pour les portes vitrées, qui préservent l'esthétique tout en assurant un contrôle d'accès fiable." },
      { q: "Faut-il relier la serrure à un système de contrôle d'accès ?", a: "Pour un vrai contrôle (qui entre, quand), oui. Seule, une serrure électrique ne fait qu'ouvrir ou fermer ; associée à un lecteur de badge ou biométrique, elle devient un véritable système de contrôle d'accès." }
    ]
  },
  {
    category: "Contrôle d'accès",
    label: "Contrôle d'accès IP",
    pageTitle: "Contrôle d'Accès IP : Gestion Centralisée sur votre Réseau",
    href: "/services/controle-acces-ip",
    icon: Network,
    desc: "Systèmes de contrôle d'accès IP connectés à votre réseau d'entreprise.",
    image: IMG_RESEAU,
    alt: "controle d'acces ip abidjan",
    seoTitle: "Contrôle d'Accès IP à Abidjan | Entreprise informatique",
    seoDesc: "Contrôle d'accès IP à Abidjan, Côte d'Ivoire : lecteurs connectés au réseau, gestion centralisée, supervision à distance et intégration multi-sites.",
    longDesc: "Le contrôle d'accès IP connecte vos lecteurs directement à votre réseau informatique, pour une gestion centralisée et évolutive. Spécialiste du contrôle d'accès IP à Angré Star 14, Abidjan, Entreprise informatique déploie des solutions modernes intégrées à votre infrastructure réseau.",
    contentIntro: "Nous installons des contrôleurs et lecteurs IP raccordés à votre réseau, pour une administration centralisée, une supervision à distance et une intégration facilitée avec vos autres systèmes de sécurité.",
    features: [
      "Lecteurs connectés en réseau — communication IP plutôt que câblage propriétaire dédié.",
      "Administration centralisée — gestion de tous les lecteurs depuis une seule plateforme.",
      "Supervision à distance — suivi de l'état des portes et des accès depuis n'importe où.",
      "Intégration multi-sites — un même système pilote le contrôle d'accès de plusieurs locaux."
    ],
    faq: [
      { q: "Qu'est-ce que le contrôle d'accès IP ?", a: "C'est un système où les lecteurs et contrôleurs d'accès communiquent via le réseau informatique (Ethernet) plutôt que par un câblage propriétaire dédié, ce qui simplifie l'installation et facilite la supervision à distance." },
      { q: "Quel est l'avantage du contrôle d'accès IP par rapport à une solution autonome ?", a: "Il permet une gestion centralisée de plusieurs portes et sites depuis une seule plateforme, une supervision à distance en temps réel, et une intégration plus simple avec la vidéosurveillance et les autres systèmes de sécurité." },
      { q: "Le contrôle d'accès IP est-il plus vulnérable aux cyberattaques ?", a: "Comme tout équipement réseau, il doit être sécurisé (VLAN dédié, mots de passe forts, mises à jour). Correctement configuré, il n'est pas plus vulnérable qu'un autre équipement IP de votre infrastructure." },
      { q: "Peut-on superviser plusieurs sites avec un contrôle d'accès IP ?", a: "Oui. Le contrôle d'accès IP se prête particulièrement bien à la supervision multi-sites, avec une administration centralisée des droits et des accès sur l'ensemble de vos locaux." }
    ]
  },
  {
    category: "Alarme anti-intrusion",
    label: "Alarme anti-intrusion",
    pageTitle: "Alarme Anti-Intrusion à Abidjan : Détection et Alerte Immédiate",
    href: "/services/alarme-anti-intrusion-abidjan",
    icon: Siren,
    desc: "Installation d'alarmes anti-intrusion fiables, avec alerte immédiate en cas de détection.",
    image: IMG_ALARME,
    alt: "alarme anti-intrusion abidjan",
    seoTitle: "Alarme Anti-Intrusion à Abidjan | Entreprise informatique",
    seoDesc: "Alarme anti-intrusion à Abidjan, Côte d'Ivoire : détecteurs, sirène, alerte smartphone et télésurveillance pour protéger vos locaux. Installation pro.",
    longDesc: "Une alarme anti-intrusion bien conçue détecte toute présence anormale et vous alerte instantanément. Spécialiste de l'alarme anti-intrusion à Angré Star 14, Abidjan, Entreprise informatique installe des systèmes fiables, adaptés à vos locaux et à votre budget.",
    contentIntro: "Nous étudions vos locaux pour positionner les détecteurs aux points stratégiques, puis configurons des alertes immédiates sur votre téléphone en cas de déclenchement, de jour comme de nuit.",
    features: [
      "Détecteurs stratégiquement placés — couverture des accès et zones sensibles sans angle mort.",
      "Alerte immédiate — notification en temps réel sur smartphone dès qu'un détecteur se déclenche.",
      "Sirène dissuasive — signalement sonore puissant pour faire fuir l'intrus et alerter le voisinage.",
      "Option télésurveillance — transmission de l'alerte à une centrale pour une intervention rapide."
    ],
    faq: [
      { q: "Comment fonctionne une alarme anti-intrusion ?", a: "Des détecteurs (mouvement, ouverture, bris de vitre) surveillent vos locaux en permanence. Dès qu'une anomalie est détectée pendant que l'alarme est armée, la centrale déclenche la sirène et envoie une alerte sur votre téléphone." },
      { q: "L'alarme peut-elle être désactivée facilement par un intrus ?", a: "Les centrales professionnelles intègrent une détection de sabotage (ouverture du boîtier, coupure de câble) qui déclenche elle-même une alerte, rendant le système difficile à neutraliser discrètement." },
      { q: "Peut-on armer l'alarme à distance ?", a: "Oui. La plupart des systèmes modernes permettent d'armer et de désarmer l'alarme depuis une application mobile, en plus du clavier ou du badge sur site." },
      { q: "Quel est le délai d'installation d'une alarme ?", a: "Pour un local standard, l'installation se fait généralement en une journée. Les projets plus complexes (grandes surfaces, plusieurs bâtiments) sont planifiés par étapes après l'étude." }
    ]
  },
  {
    category: "Alarme anti-intrusion",
    label: "Système anti-intrusion",
    pageTitle: "Système Anti-Intrusion Complet pour Entreprises à Abidjan",
    href: "/services/systeme-anti-intrusion",
    icon: ShieldAlert,
    desc: "Conception de systèmes anti-intrusion complets, de la détection à l'alerte.",
    image: IMG_ALARME,
    alt: "systeme anti-intrusion abidjan",
    seoTitle: "Système Anti-Intrusion à Abidjan | Entreprise informatique",
    seoDesc: "Système anti-intrusion complet à Abidjan, Côte d'Ivoire : détecteurs, centrale, sirène et intégration à la vidéosurveillance. Solution clés en main.",
    longDesc: "Un système anti-intrusion efficace combine plusieurs technologies pour détecter et réagir à toute intrusion. Spécialiste des systèmes anti-intrusion à Angré Star 14, Abidjan, Entreprise informatique conçoit des solutions complètes et cohérentes pour vos locaux.",
    contentIntro: "Nous concevons votre système de A à Z : détecteurs, centrale d'alarme, sirène et intégration éventuelle avec la vidéosurveillance et le contrôle d'accès, pour une sécurité globale et cohérente.",
    features: [
      "Architecture complète — détecteurs, centrale, sirène et transmission pensés ensemble.",
      "Intégration à la vidéosurveillance — vérification visuelle automatique de chaque alerte.",
      "Batterie de secours — fonctionnement maintenu en cas de coupure électrique.",
      "Évolutivité — ajout de détecteurs ou de zones sans tout remplacer."
    ],
    faq: [
      { q: "De quoi se compose un système anti-intrusion ?", a: "Il se compose de détecteurs (mouvement, ouverture, bris de vitre), d'une centrale qui traite les informations, d'une sirène, et d'un moyen de transmission (réseau, GSM) pour alerter l'utilisateur ou une télésurveillance." },
      { q: "Peut-on coupler l'anti-intrusion à la vidéosurveillance ?", a: "Oui. L'intégration permet, lors d'une alerte, de vérifier automatiquement l'image de la caméra correspondante, pour confirmer visuellement l'intrusion avant d'intervenir." },
      { q: "Le système fonctionne-t-il sans électricité ?", a: "Oui, grâce à une batterie de secours intégrée à la centrale, qui maintient le système actif plusieurs heures en cas de coupure de courant." },
      { q: "Peut-on zoner le système pour désactiver certaines parties ?", a: "Oui. Le système peut être découpé en zones (bureaux, entrepôt, parking), permettant d'armer certaines parties tout en laissant d'autres zones accessibles selon l'activité." }
    ]
  },
  {
    category: "Alarme anti-intrusion",
    label: "Installation alarme",
    pageTitle: "Installation d'Alarme à Abidjan : Pose et Configuration Professionnelle",
    href: "/services/installation-alarme",
    icon: Wrench,
    desc: "Installation professionnelle de votre système d'alarme, de la pose à la mise en service.",
    image: IMG_SUPPORT,
    alt: "installation alarme abidjan",
    seoTitle: "Installation d'Alarme à Abidjan | Entreprise informatique",
    seoDesc: "Installation d'alarme à Abidjan, Côte d'Ivoire : pose des détecteurs, configuration de la centrale et formation à l'usage. Travail soigné. Demander un audit.",
    longDesc: "Une alarme mal installée ou mal réglée perd en fiabilité et en efficacité. Spécialiste de l'installation d'alarme à Angré Star 14, Abidjan, Entreprise informatique assure une pose soignée, une configuration précise et une formation à l'usage.",
    contentIntro: "De l'étude des zones à couvrir à la formation de vos équipes, nous installons votre système d'alarme clés en main, prêt à protéger vos locaux dès la première nuit.",
    features: [
      "Étude et positionnement — repérage des accès et zones sensibles à couvrir.",
      "Pose soignée — fixation discrète des détecteurs et câblage propre si nécessaire.",
      "Configuration de la centrale — zones, délais d'entrée/sortie et contacts d'alerte paramétrés.",
      "Formation à l'usage — prise en main de l'armement, du désarmement et de l'application mobile."
    ],
    faq: [
      { q: "Combien de temps dure l'installation d'une alarme ?", a: "Pour un local standard, l'installation se fait généralement en une journée. La durée dépend du nombre de détecteurs et de la complexité des zones à couvrir." },
      { q: "Faut-il percer des murs pour installer une alarme ?", a: "Avec une alarme sans fil, aucun câblage n'est nécessaire, ce qui limite les travaux. Une alarme filaire demande un passage de câbles, plus discret mais plus contraignant à poser." },
      { q: "L'installation inclut-elle le réglage des délais d'entrée et de sortie ?", a: "Oui. Nous configurons des délais adaptés pour vous laisser le temps d'entrer et de désarmer, ou de sortir après avoir armé, sans déclencher d'alerte par erreur." },
      { q: "Proposez-vous une formation après l'installation ?", a: "Oui. Nous formons vos équipes à l'armement, au désarmement et à l'usage de l'application mobile, afin que le système soit utilisé correctement au quotidien." }
    ]
  },
  {
    category: "Alarme anti-intrusion",
    label: "Alarme maison",
    pageTitle: "Alarme Maison à Abidjan : Protégez votre Domicile",
    href: "/services/alarme-maison",
    icon: Home,
    desc: "Installation d'alarmes résidentielles pour protéger votre domicile et votre famille.",
    image: IMG_ALARME,
    alt: "alarme maison abidjan",
    seoTitle: "Alarme Maison à Abidjan | Entreprise informatique",
    seoDesc: "Alarme maison à Abidjan, Côte d'Ivoire : détecteurs, sirène, alerte smartphone pour protéger votre domicile et votre famille. Installation professionnelle.",
    longDesc: "Protéger son domicile et sa famille en toute tranquillité, même en votre absence, est à la portée de tous. Spécialiste de l'alarme maison à Angré Star 14, Abidjan, Entreprise informatique installe des systèmes résidentiels fiables et simples à utiliser.",
    contentIntro: "Nous étudions votre domicile pour couvrir les points d'entrée et les zones sensibles, avec une alerte immédiate sur votre téléphone en cas de tentative d'intrusion, où que vous soyez.",
    features: [
      "Couverture des points d'entrée — portes, fenêtres et accès sensibles de votre domicile.",
      "Sirène dissuasive — signal sonore puissant pour faire fuir l'intrus immédiatement.",
      "Alerte à distance — notification sur votre smartphone, même en déplacement ou en voyage.",
      "Usage simple — armement et désarmement rapides, adaptés à toute la famille."
    ],
    faq: [
      { q: "L'alarme maison est-elle adaptée aux absences prolongées ?", a: "Oui. Vous recevez une alerte sur votre smartphone en cas de détection, où que vous soyez, et pouvez vérifier l'état de votre domicile même en voyage ou en déplacement prolongé." },
      { q: "Les enfants peuvent-ils utiliser facilement l'alarme ?", a: "Oui. Les systèmes résidentiels sont conçus pour être simples : un code, un badge ou une application mobile suffisent pour armer ou désarmer l'alarme au quotidien." },
      { q: "Peut-on ajouter une caméra à l'alarme maison ?", a: "Oui. Coupler l'alarme à une ou plusieurs caméras permet de vérifier visuellement une alerte depuis votre téléphone, pour plus de tranquillité d'esprit." },
      { q: "L'installation abîme-t-elle les murs ?", a: "Une alarme sans fil évite tout câblage important, avec des détecteurs fixés discrètement, sans gros travaux ni dégâts sur vos murs et encadrements." }
    ]
  },
  {
    category: "Alarme anti-intrusion",
    label: "Alarme entreprise",
    pageTitle: "Alarme Entreprise à Abidjan : Protégez Bureaux et Locaux Professionnels",
    href: "/services/alarme-entreprise",
    icon: Building2,
    desc: "Systèmes d'alarme adaptés aux entreprises, bureaux et sites professionnels.",
    image: IMG_ALARME,
    alt: "alarme entreprise abidjan",
    seoTitle: "Alarme Entreprise à Abidjan | Entreprise informatique",
    seoDesc: "Alarme entreprise à Abidjan, Côte d'Ivoire : détection d'intrusion, zones multiples, intégration vidéosurveillance et contrôle d'accès. Demander un audit.",
    longDesc: "Les locaux professionnels, souvent vides la nuit et le week-end, sont des cibles privilégiées sans protection adaptée. Spécialiste de l'alarme entreprise à Angré Star 14, Abidjan, Entreprise informatique conçoit des systèmes robustes pour bureaux, commerces et sites industriels.",
    contentIntro: "Nous dimensionnons votre système selon vos horaires d'activité, vos zones sensibles (bureaux, stocks, data room) et vos besoins d'intégration avec la vidéosurveillance et le contrôle d'accès.",
    features: [
      "Zones multiples — armement différencié selon les horaires et les espaces de votre entreprise.",
      "Protection des zones sensibles — bureaux, réserves, salle serveurs sous surveillance renforcée.",
      "Intégration globale — couplage possible avec vidéosurveillance et contrôle d'accès.",
      "Notification de l'équipe dirigeante — alerte envoyée aux personnes responsables de la sécurité."
    ],
    faq: [
      { q: "Pourquoi une entreprise a-t-elle besoin d'une alarme dédiée ?", a: "Les locaux professionnels sont souvent vides en dehors des heures de travail, ce qui en fait des cibles privilégiées. Une alarme détecte toute intrusion hors des heures d'activité et alerte immédiatement les responsables." },
      { q: "Peut-on armer seulement certaines zones de l'entreprise ?", a: "Oui. Le système peut être découpé en zones indépendantes, permettant par exemple d'armer l'entrepôt la nuit tout en laissant le bureau de garde accessible." },
      { q: "L'alarme peut-elle notifier plusieurs personnes ?", a: "Oui. Plusieurs contacts (dirigeant, responsable sécurité, société de télésurveillance) peuvent être notifiés simultanément en cas de déclenchement." },
      { q: "Peut-on intégrer l'alarme à notre contrôle d'accès existant ?", a: "Oui, dans la plupart des cas. Nous étudions votre installation existante pour l'intégrer ou la coupler avec le nouveau système d'alarme, afin d'unifier la sécurité de vos locaux." }
    ]
  },
  {
    category: "Alarme anti-intrusion",
    label: "Alarme professionnelle",
    pageTitle: "Alarme Professionnelle à Abidjan : Matériel et Service de Qualité",
    href: "/services/alarme-professionnelle",
    icon: ShieldCheck,
    desc: "Systèmes d'alarme professionnels, fiables et certifiés, pour une sécurité durable.",
    image: IMG_SECU,
    alt: "alarme professionnelle abidjan",
    seoTitle: "Alarme Professionnelle à Abidjan | Entreprise informatique",
    seoDesc: "Alarme professionnelle à Abidjan, Côte d'Ivoire : matériel certifié, installation experte et maintenance dans la durée pour une sécurité fiable.",
    longDesc: "Une alarme professionnelle se distingue par la qualité du matériel et la rigueur de l'installation. Spécialiste des alarmes professionnelles à Angré Star 14, Abidjan, Entreprise informatique sélectionne des équipements fiables et assure un service dans la durée.",
    contentIntro: "Nous travaillons avec du matériel professionnel reconnu, installé selon les règles de l'art, et accompagné d'un service de maintenance pour garantir la fiabilité de votre système dans le temps.",
    features: [
      "Matériel professionnel — équipements fiables, choisis pour leur robustesse et leur durabilité.",
      "Installation selon les règles de l'art — pose rigoureuse, conforme aux bonnes pratiques du métier.",
      "Service dans la durée — maintenance, mises à jour et support technique après l'installation.",
      "Conseil personnalisé — recommandation adaptée à votre activité, pas une solution générique."
    ],
    faq: [
      { q: "Qu'est-ce qui distingue une alarme professionnelle d'une alarme grand public ?", a: "Une alarme professionnelle utilise du matériel plus robuste, une installation réalisée selon les règles de l'art, et bénéficie d'un service de maintenance dans la durée, contrairement à une solution grand public installée soi-même." },
      { q: "Le matériel professionnel est-il plus coûteux ?", a: "L'investissement initial peut être légèrement supérieur, mais la fiabilité, la durabilité et le service associé en font souvent un choix plus rentable sur la durée, en particulier pour un usage professionnel." },
      { q: "Proposez-vous un accompagnement après l'installation ?", a: "Oui. Nous proposons des contrats de maintenance pour vérifier régulièrement le bon fonctionnement de votre alarme et intervenir rapidement en cas de besoin." },
      { q: "Le matériel est-il garanti ?", a: "Oui, le matériel installé bénéficie des garanties constructeur, et nous assurons un suivi technique pour toute question ou intervention après la mise en service." }
    ]
  },
  {
    category: "Alarme anti-intrusion",
    label: "Détection intrusion",
    pageTitle: "Détection d'Intrusion : Technologies et Solutions à Abidjan",
    href: "/services/detection-intrusion",
    icon: AlertTriangle,
    desc: "Solutions de détection d'intrusion adaptées à chaque zone de vos locaux.",
    image: IMG_ALARME,
    alt: "detection intrusion abidjan",
    seoTitle: "Détection d'Intrusion à Abidjan | Entreprise informatique",
    seoDesc: "Détection d'intrusion à Abidjan, Côte d'Ivoire : détecteurs de mouvement, d'ouverture et de bris de vitre adaptés à chaque zone. Installation pro.",
    longDesc: "Chaque zone de vos locaux appelle une technologie de détection adaptée, pour une couverture efficace sans faux positifs. Spécialiste de la détection d'intrusion à Angré Star 14, Abidjan, Entreprise informatique sélectionne et installe les bons détecteurs au bon endroit.",
    contentIntro: "Nous combinons différentes technologies de détection — mouvement, ouverture, bris de vitre — selon la configuration de vos locaux, pour une couverture fiable et adaptée à chaque zone.",
    features: [
      "Détecteurs de mouvement — couverture des pièces et zones de passage.",
      "Détecteurs d'ouverture — surveillance des portes et fenêtres sensibles.",
      "Détecteurs de bris de vitre — alerte dès qu'une vitre est brisée, avant même l'entrée.",
      "Combinaison adaptée — mix de technologies selon la configuration réelle de vos locaux."
    ],
    faq: [
      { q: "Quelles sont les principales technologies de détection d'intrusion ?", a: "Les détecteurs de mouvement (infrarouge), les détecteurs d'ouverture (contacts sur portes et fenêtres) et les détecteurs de bris de vitre sont les plus courants, souvent combinés selon les zones à protéger." },
      { q: "Comment éviter les fausses alertes ?", a: "En choisissant des détecteurs adaptés à l'environnement (évitant par exemple les animaux domestiques pour le mouvement) et en réglant correctement leur sensibilité lors de l'installation." },
      { q: "Faut-il un détecteur par pièce ?", a: "Pas nécessairement. Le nombre et le type de détecteurs dépendent de la configuration des lieux et des zones à couvrir en priorité (accès, zones sensibles), définis lors de l'étude." },
      { q: "Les détecteurs fonctionnent-ils la nuit comme le jour ?", a: "Oui. Les détecteurs de mouvement infrarouges et les détecteurs d'ouverture fonctionnent en continu, de jour comme de nuit, dès que le système est armé." }
    ]
  },
  {
    category: "Alarme anti-intrusion",
    label: "Détecteur de mouvement",
    pageTitle: "Détecteur de Mouvement pour Entreprises à Abidjan",
    href: "/services/detecteur-de-mouvement",
    icon: Scan,
    desc: "Installation de détecteurs de mouvement pour sécuriser vos espaces intérieurs et extérieurs.",
    image: IMG_ALARME,
    alt: "detecteur de mouvement abidjan",
    seoTitle: "Détecteur de Mouvement à Abidjan | Entreprise informatique",
    seoDesc: "Détecteur de mouvement à Abidjan, Côte d'Ivoire : infrarouge, extérieur, immunité animaux. Détection fiable pour vos locaux et espaces extérieurs.",
    longDesc: "Le détecteur de mouvement est l'un des composants les plus courants et les plus efficaces d'un système d'alarme. Spécialiste des détecteurs de mouvement à Angré Star 14, Abidjan, Entreprise informatique sélectionne et installe des modèles fiables, intérieurs comme extérieurs.",
    contentIntro: "Nous positionnons vos détecteurs de mouvement pour couvrir efficacement les zones de passage, sans multiplier les fausses alertes, avec des modèles adaptés à l'intérieur comme à l'extérieur.",
    features: [
      "Détecteurs infrarouges — détection fiable des mouvements dans la zone couverte.",
      "Modèles extérieurs — résistants aux intempéries, pour surveiller cours et parkings.",
      "Immunité animaux — réglages évitant les déclenchements intempestifs liés à de petits animaux.",
      "Portée et angle adaptés — choix du modèle selon la taille et la forme de la zone à couvrir."
    ],
    faq: [
      { q: "Comment fonctionne un détecteur de mouvement ?", a: "Un détecteur de mouvement infrarouge repère la chaleur et le déplacement d'un corps dans son champ de détection, et déclenche une alerte si l'alarme est armée au moment de la détection." },
      { q: "Peut-on installer un détecteur de mouvement en extérieur ?", a: "Oui. Il existe des modèles spécifiquement conçus pour résister aux intempéries et couvrir des espaces extérieurs comme une cour, un parking ou un jardin." },
      { q: "Le détecteur se déclenche-t-il au passage d'un animal ?", a: "Les détecteurs équipés d'une fonction d'immunité animaux sont réglés pour ignorer les petits animaux domestiques, limitant les fausses alertes tout en restant sensibles à une présence humaine." },
      { q: "Quelle portée couvre un détecteur de mouvement ?", a: "Cela dépend du modèle, généralement entre 10 et 15 mètres avec un angle de détection large. Le choix du modèle et son positionnement sont adaptés à la configuration de chaque pièce ou zone." }
    ]
  },
  {
    category: "Alarme anti-intrusion",
    label: "Alarme périmétrique",
    pageTitle: "Alarme Périmétrique à Abidjan : Détection avant l'Intrusion",
    href: "/services/alarme-perimetrique",
    icon: Antenna,
    desc: "Systèmes de détection périmétrique pour repérer une intrusion avant qu'elle n'entre.",
    image: IMG_ALARME,
    alt: "alarme perimetrique abidjan",
    seoTitle: "Alarme Périmétrique à Abidjan | Entreprise informatique",
    seoDesc: "Alarme périmétrique à Abidjan, Côte d'Ivoire : détection sur clôture et périmètre extérieur, avant toute entrée dans les locaux. Installation pro.",
    longDesc: "L'alarme périmétrique détecte une intrusion dès le franchissement de la clôture ou du périmètre, avant même l'entrée dans le bâtiment. Spécialiste de l'alarme périmétrique à Angré Star 14, Abidjan, Entreprise informatique protège les sites étendus (entrepôts, sites industriels, résidences).",
    contentIntro: "Nous installons une détection sur votre périmètre extérieur — clôture, barrière infrarouge ou détecteurs volumétriques — pour gagner un temps précieux avant qu'un intrus n'atteigne vos bâtiments.",
    features: [
      "Détection sur clôture — capteurs signalant toute tentative de franchissement ou d'escalade.",
      "Barrières infrarouges — faisceaux invisibles détectant tout passage dans le périmètre.",
      "Alerte précoce — temps de réaction gagné avant que l'intrus n'atteigne le bâtiment.",
      "Adapté aux grands sites — solution pensée pour entrepôts, sites industriels et grandes propriétés."
    ],
    faq: [
      { q: "Qu'est-ce qu'une alarme périmétrique ?", a: "C'est un système de détection installé en limite de propriété (clôture, barrière) qui signale toute tentative d'intrusion avant même que l'intrus n'atteigne le bâtiment, offrant un temps de réaction supplémentaire." },
      { q: "Pour quel type de site l'alarme périmétrique est-elle recommandée ?", a: "Elle est particulièrement adaptée aux sites étendus avec un périmètre extérieur à protéger : entrepôts, sites industriels, résidences avec terrain, ou tout site où un simple détecteur intérieur arrive trop tard." },
      { q: "Les conditions météo affectent-elles la détection périmétrique ?", a: "Le vent, la pluie ou de petits animaux peuvent, selon la technologie, générer de fausses alertes. Nous sélectionnons et réglons le matériel pour limiter ce risque selon votre environnement." },
      { q: "Peut-on coupler l'alarme périmétrique à des caméras ?", a: "Oui. Associer la détection périmétrique à des caméras orientées sur le point détecté permet de vérifier visuellement l'alerte avant d'intervenir." }
    ]
  },
  {
    category: "Alarme anti-intrusion",
    label: "Sécurité électronique",
    pageTitle: "Sécurité Électronique pour Entreprises à Abidjan",
    href: "/services/securite-electronique",
    icon: ShieldCheck,
    desc: "Solutions globales de sécurité électronique : alarme, vidéosurveillance et contrôle d'accès.",
    image: IMG_SECU,
    alt: "securite electronique entreprise abidjan",
    seoTitle: "Sécurité Électronique à Abidjan | Entreprise informatique",
    seoDesc: "Sécurité électronique à Abidjan, Côte d'Ivoire : alarme anti-intrusion, vidéosurveillance et contrôle d'accès intégrés en une seule solution. Demander un audit.",
    longDesc: "La sécurité électronique combine plusieurs technologies — alarme, vidéosurveillance, contrôle d'accès — pour une protection globale et cohérente. Spécialiste de la sécurité électronique à Angré Star 14, Abidjan, Entreprise informatique conçoit des solutions intégrées pour vos locaux.",
    contentIntro: "Nous concevons une architecture de sécurité électronique globale, où alarme, caméras et contrôle d'accès communiquent entre eux, pour une protection plus efficace et une gestion simplifiée.",
    features: [
      "Vision globale de la sécurité — alarme, vidéosurveillance et contrôle d'accès pensés ensemble.",
      "Interopérabilité des systèmes — une alerte sur l'un déclenche une action sur les autres.",
      "Supervision centralisée — une seule interface pour piloter l'ensemble de votre sécurité.",
      "Accompagnement global — un seul interlocuteur pour l'étude, l'installation et la maintenance."
    ],
    faq: [
      { q: "Qu'est-ce que la sécurité électronique ?", a: "C'est l'ensemble des technologies électroniques dédiées à la sécurité d'un site : alarme anti-intrusion, vidéosurveillance et contrôle d'accès, pouvant fonctionner de façon coordonnée pour une protection globale." },
      { q: "Pourquoi combiner alarme, caméras et contrôle d'accès ?", a: "Combinés, ces systèmes se renforcent mutuellement : une alarme déclenchée peut activer l'enregistrement d'une caméra, et le contrôle d'accès peut verrouiller certaines zones automatiquement, pour une réponse plus efficace." },
      { q: "Est-il possible de tout piloter depuis une seule application ?", a: "Oui. Lorsque les systèmes sont conçus pour s'interfacer, une interface unique permet de superviser alarme, caméras et accès, simplifiant la gestion quotidienne de la sécurité." },
      { q: "Un seul prestataire peut-il gérer tous ces systèmes ?", a: "Oui, c'est même recommandé : un interlocuteur unique garantit une cohérence technique entre les systèmes et une responsabilité claire en cas d'incident ou de panne." }
    ]
  },
  {
    category: "Sécurité incendie",
    label: "Sécurité incendie Côte d'Ivoire",
    pageTitle: "Sécurité Incendie en Côte d'Ivoire : Protégez vos Sites",
    href: "/services/securite-incendie-cote-divoire",
    icon: Globe,
    desc: "Installation de systèmes de sécurité incendie pour entreprises partout en Côte d'Ivoire.",
    image: IMG_INCENDIE,
    alt: "securite incendie cote d'ivoire",
    seoTitle: "Sécurité Incendie Côte d'Ivoire | Entreprise informatique",
    seoDesc: "Sécurité incendie en Abidjan, Côte d'Ivoire : détection, centrale et maintenance pour entreprises et sites multiples. Intervention nationale. Demander un audit.",
    longDesc: "Protéger ses locaux contre le risque incendie est une priorité pour toute entreprise de Côte d'Ivoire, quelle que soit sa localisation. Spécialiste de la sécurité incendie et basé à Angré Star 14, Abidjan, Entreprise informatique installe des systèmes fiables partout dans le pays, y compris pour les sites multiples.",
    contentIntro: "Que vos locaux soient à Abidjan ou à l'intérieur du pays, nous déployons des systèmes de détection incendie adaptés à chaque site, avec une supervision cohérente pour les entreprises multi-sites.",
    features: [
      "Déploiement national — installation de systèmes de détection incendie partout en Côte d'Ivoire.",
      "Supervision multi-sites — suivi de l'état des centrales incendie de tous vos sites.",
      "Matériel adapté au climat — équipements résistants à la chaleur et à la poussière.",
      "Support local — équipe basée à Abidjan pour l'installation et la maintenance."
    ],
    faq: [
      { q: "Installez-vous la sécurité incendie en dehors d'Abidjan ?", a: "Oui. Nous intervenons partout en Côte d'Ivoire pour installer et maintenir des systèmes de détection incendie, y compris pour des entreprises disposant de plusieurs sites à travers le pays." },
      { q: "Peut-on superviser plusieurs centrales incendie depuis un seul endroit ?", a: "Selon le matériel choisi, les centrales peuvent être supervisées à distance, permettant de suivre l'état de la détection incendie de plusieurs sites depuis une interface centralisée." },
      { q: "Le matériel résiste-t-il au climat local ?", a: "Nous sélectionnons des détecteurs et centrales adaptés à la chaleur et à l'humidité, avec les indices de protection nécessaires pour une installation durable en Côte d'Ivoire." },
      { q: "Proposez-vous un contrat de maintenance national ?", a: "Oui. Nous proposons des contrats de maintenance pour vérifier régulièrement vos installations de sécurité incendie, où que soient situés vos locaux en Côte d'Ivoire." }
    ]
  },
  {
    category: "Sécurité incendie",
    label: "Détection incendie Abidjan",
    pageTitle: "Détection Incendie à Abidjan : Systèmes Fiables et Réactifs",
    href: "/services/detection-incendie-abidjan",
    icon: MapPin,
    desc: "Installation de systèmes de détection incendie pour les entreprises d'Abidjan.",
    image: IMG_INCENDIE,
    alt: "detection incendie abidjan",
    seoTitle: "Détection Incendie à Abidjan | Entreprise informatique",
    seoDesc: "Détection incendie à Abidjan, Côte d'Ivoire : détecteurs de fumée, centrale et déclencheurs manuels pour bureaux, commerces et entrepôts. Demander un audit.",
    longDesc: "Bureaux, commerces et entrepôts d'Abidjan ont besoin d'une détection incendie fiable pour protéger équipes et biens. Spécialiste de la détection incendie à Angré Star 14, Abidjan, Entreprise informatique installe des systèmes professionnels adaptés à chaque local.",
    contentIntro: "Nous étudions vos locaux à Abidjan pour positionner les détecteurs aux endroits stratégiques, avec une centrale qui localise précisément toute alerte, pour une réaction rapide et efficace.",
    features: [
      "Intervention rapide à Abidjan — étude sur site et installation par nos techniciens locaux.",
      "Couverture des zones sensibles — bureaux, réserves, salles techniques et espaces de production.",
      "Centrale avec localisation — identification précise de la zone en alerte pour une intervention ciblée.",
      "Conformité réglementaire — dimensionnement adapté aux exigences applicables à votre activité."
    ],
    faq: [
      { q: "Combien de détecteurs faut-il pour mon local à Abidjan ?", a: "Le nombre dépend de la surface, de la configuration des pièces et de l'activité exercée. Une étude sur site permet de définir le positionnement optimal pour une couverture efficace." },
      { q: "Quel délai pour installer une détection incendie à Abidjan ?", a: "Pour un local standard, l'installation se fait généralement en une à deux journées après validation de l'étude. Les projets plus importants sont planifiés par étapes." },
      { q: "La détection incendie est-elle obligatoire pour mon activité ?", a: "Cela dépend du type d'établissement et de son activité. Nous vous conseillons sur le dimensionnement adapté aux exigences applicables à votre secteur." },
      { q: "Peut-on ajouter des détecteurs plus tard ?", a: "Oui. Une centrale bien dimensionnée permet d'ajouter des détecteurs supplémentaires au fur et à mesure de l'évolution de vos locaux." }
    ]
  },
  {
    category: "Sécurité incendie",
    label: "Système de détection incendie",
    pageTitle: "Système de Détection Incendie Complet pour Entreprises à Abidjan",
    href: "/services/systeme-detection-incendie",
    icon: ShieldAlert,
    desc: "Conception de systèmes de détection incendie complets, du détecteur à la centrale.",
    image: IMG_INCENDIE,
    alt: "systeme de detection incendie abidjan",
    seoTitle: "Système de Détection Incendie à Abidjan | Entreprise informatique",
    seoDesc: "Système de détection incendie complet à Abidjan, Côte d'Ivoire : détecteurs, centrale, déclencheurs et report d'alarme. Solution clés en main.",
    longDesc: "Un système de détection incendie efficace combine plusieurs technologies pour détecter rapidement un départ de feu et alerter sans délai. Spécialiste des systèmes de détection incendie à Angré Star 14, Abidjan, Entreprise informatique conçoit des solutions complètes et cohérentes.",
    contentIntro: "Nous concevons votre système de A à Z : détecteurs de fumée et thermiques, centrale incendie, déclencheurs manuels et report d'alarme, pour une protection cohérente de l'ensemble de vos locaux.",
    features: [
      "Architecture complète — détecteurs, centrale, déclencheurs et sirènes pensés ensemble.",
      "Report d'alarme — transmission de l'alerte vers un responsable ou un poste de sécurité.",
      "Zonage précis — localisation de l'alerte par zone pour une intervention ciblée.",
      "Évolutivité — système prêt à accueillir de nouveaux détecteurs sans tout remplacer."
    ],
    faq: [
      { q: "De quoi se compose un système de détection incendie ?", a: "Il se compose de détecteurs (fumée, thermiques), d'une centrale qui traite les informations et localise l'alerte, de déclencheurs manuels, et de sirènes ou dispositifs sonores et visuels pour avertir les occupants." },
      { q: "Peut-on recevoir une alerte à distance en cas de départ de feu ?", a: "Oui. Certaines centrales permettent un report d'alarme vers un téléphone ou un poste de sécurité, pour être informé même en dehors des heures de présence sur site." },
      { q: "Le système peut-il localiser précisément la zone en alerte ?", a: "Oui. Une centrale adressable identifie précisément quel détecteur s'est déclenché, ce qui permet une intervention rapide et ciblée sur la zone concernée." },
      { q: "Le système est-il compatible avec un grand bâtiment à plusieurs étages ?", a: "Oui. L'architecture peut être dimensionnée par zones et par étages, avec une centrale centralisant l'ensemble pour une vision claire du bâtiment entier." }
    ]
  },
  {
    category: "Sécurité incendie",
    label: "Installation détection incendie",
    pageTitle: "Installation de Détection Incendie à Abidjan : Pose Professionnelle",
    href: "/services/installation-detection-incendie",
    icon: Wrench,
    desc: "Installation professionnelle de votre système de détection incendie, du détecteur à la centrale.",
    image: IMG_SUPPORT,
    alt: "installation detection incendie abidjan",
    seoTitle: "Installation Détection Incendie à Abidjan | Entreprise informatique",
    seoDesc: "Installation de détection incendie à Abidjan, Côte d'Ivoire : pose des détecteurs, configuration de la centrale et formation à l'usage. Demander un audit.",
    longDesc: "Une détection incendie mal installée ou mal réglée perd en efficacité, parfois au pire moment. Spécialiste de l'installation de détection incendie à Angré Star 14, Abidjan, Entreprise informatique assure une pose soignée, une configuration rigoureuse et une formation à l'usage.",
    contentIntro: "De l'étude des zones à couvrir à la formation de vos équipes, nous installons votre système de détection incendie clés en main, testé et prêt à protéger vos locaux dès la mise en service.",
    features: [
      "Étude et positionnement — repérage des zones sensibles et dimensionnement du système.",
      "Pose soignée — fixation des détecteurs et câblage conforme aux bonnes pratiques.",
      "Configuration de la centrale — zones, seuils et contacts d'alerte paramétrés précisément.",
      "Formation et tests — mise en service vérifiée et prise en main par vos équipes."
    ],
    faq: [
      { q: "Combien de temps dure l'installation d'une détection incendie ?", a: "Pour un local standard, l'installation se fait généralement en une à deux journées. La durée dépend du nombre de détecteurs et de la complexité des zones à couvrir." },
      { q: "L'installation nécessite-t-elle des travaux importants ?", a: "Le câblage reste nécessaire pour un système fiable, mais nous organisons le passage des câbles pour limiter les travaux apparents et l'impact sur votre activité." },
      { q: "L'installation inclut-elle un test complet du système ?", a: "Oui. Chaque détecteur et déclencheur est testé individuellement, ainsi que la centrale et les dispositifs d'alerte, avant la mise en service officielle du système." },
      { q: "Proposez-vous une formation après l'installation ?", a: "Oui. Nous formons vos équipes à la lecture de la centrale, à la procédure en cas d'alerte et à l'usage des déclencheurs manuels." }
    ]
  },
  {
    category: "Sécurité incendie",
    label: "Centrale incendie",
    pageTitle: "Centrale Incendie pour Entreprises à Abidjan : Pilotage Centralisé",
    href: "/services/centrale-incendie",
    icon: Server,
    desc: "Installation et configuration de centrales de détection incendie adressables.",
    image: IMG_SERVEUR,
    alt: "centrale incendie abidjan",
    seoTitle: "Centrale Incendie à Abidjan | Entreprise informatique",
    seoDesc: "Centrale incendie à Abidjan, Côte d'Ivoire : pilotage centralisé des détecteurs, localisation de l'alerte et report vers un poste de sécurité.",
    longDesc: "La centrale incendie est le cœur de votre système de détection : elle reçoit, traite et localise chaque alerte. Spécialiste des centrales incendie à Angré Star 14, Abidjan, Entreprise informatique installe et configure des centrales fiables et adaptées à la taille de vos locaux.",
    contentIntro: "Nous installons votre centrale incendie, la relions à l'ensemble de vos détecteurs et déclencheurs, et configurons le report d'alarme pour une réaction rapide en cas de départ de feu.",
    features: [
      "Centrale adressable — localisation précise du détecteur à l'origine de l'alerte.",
      "Pilotage centralisé — tous les détecteurs et déclencheurs gérés depuis un seul équipement.",
      "Report d'alarme — transmission de l'alerte vers un poste de sécurité ou un responsable.",
      "Historique des événements — journal des alertes et tests, utile pour le suivi et les contrôles."
    ],
    faq: [
      { q: "Qu'est-ce qu'une centrale incendie ?", a: "La centrale incendie est l'équipement qui reçoit les informations de tous les détecteurs et déclencheurs manuels, déclenche l'alarme et localise la zone concernée, permettant une évacuation et une intervention rapides." },
      { q: "Quelle est la différence entre une centrale conventionnelle et une centrale adressable ?", a: "Une centrale conventionnelle indique la zone en alerte de façon globale. Une centrale adressable identifie précisément le détecteur concerné, ce qui facilite grandement la localisation de l'incident, notamment dans les grands bâtiments." },
      { q: "La centrale peut-elle être supervisée à distance ?", a: "Selon le modèle choisi, oui. Certaines centrales permettent une supervision et un report d'alarme à distance, utiles en dehors des heures de présence sur site." },
      { q: "Combien de détecteurs une centrale peut-elle gérer ?", a: "Cela dépend du modèle, de quelques dizaines à plusieurs centaines de points. Nous dimensionnons la centrale selon la taille actuelle et future de vos locaux." }
    ]
  },
  {
    category: "Sécurité incendie",
    label: "Détecteur de fumée",
    pageTitle: "Détecteur de Fumée pour Entreprises à Abidjan",
    href: "/services/detecteur-de-fumee",
    icon: AlertCircle,
    desc: "Installation de détecteurs de fumée professionnels pour une détection précoce.",
    image: IMG_INCENDIE,
    alt: "detecteur de fumee abidjan",
    seoTitle: "Détecteur de Fumée à Abidjan | Entreprise informatique",
    seoDesc: "Détecteur de fumée à Abidjan, Côte d'Ivoire : détection précoce des départs de feu, raccordé à votre centrale incendie. Installation professionnelle.",
    longDesc: "Le détecteur de fumée permet souvent de repérer un départ de feu avant même l'apparition de flammes visibles. Spécialiste des détecteurs de fumée à Angré Star 14, Abidjan, Entreprise informatique sélectionne et installe des modèles professionnels fiables, raccordés à votre centrale.",
    contentIntro: "Nous positionnons vos détecteurs de fumée aux endroits stratégiques (couloirs, bureaux, salles techniques) pour une détection précoce, raccordée à une centrale qui déclenche l'alarme sans délai.",
    features: [
      "Détection optique de fumée — repérage fiable des particules de combustion dans l'air.",
      "Positionnement stratégique — couverture des zones de passage et des espaces sensibles.",
      "Raccordement à la centrale — intégration complète à votre système de détection incendie.",
      "Faible taux de fausses alertes — modèles professionnels limitant les déclenchements intempestifs."
    ],
    faq: [
      { q: "Comment fonctionne un détecteur de fumée ?", a: "Un détecteur de fumée optique repère les particules de combustion présentes dans l'air dès les premiers instants d'un départ de feu, souvent avant l'apparition de flammes visibles, et transmet l'information à la centrale." },
      { q: "Où faut-il installer les détecteurs de fumée ?", a: "On privilégie les couloirs, les zones de passage, les bureaux et les espaces où un départ de feu serait particulièrement dangereux ou coûteux, en évitant les zones à fumée ou vapeur normale (cuisines, par exemple)." },
      { q: "Les détecteurs de fumée professionnels sont-ils différents des modèles domestiques ?", a: "Oui. Les détecteurs professionnels sont raccordés à une centrale incendie, offrent une meilleure fiabilité et sont conçus pour une surveillance continue et une maintenance régulière, contrairement aux détecteurs autonomes grand public." },
      { q: "Faut-il entretenir les détecteurs de fumée ?", a: "Oui. Un entretien régulier (nettoyage, test de fonctionnement) garantit que les détecteurs restent sensibles et fiables, sans faux déclenchements ni défaut de détection." }
    ]
  },
  {
    category: "Sécurité incendie",
    label: "Détecteur thermique",
    pageTitle: "Détecteur Thermique pour Entreprises à Abidjan",
    href: "/services/detecteur-thermique",
    icon: Thermometer,
    desc: "Installation de détecteurs thermiques, adaptés aux environnements à forte chaleur ou vapeur.",
    image: IMG_INCENDIE,
    alt: "detecteur thermique abidjan",
    seoTitle: "Détecteur Thermique à Abidjan | Entreprise informatique",
    seoDesc: "Détecteur thermique à Abidjan, Côte d'Ivoire : adapté aux cuisines, ateliers et environnements à forte chaleur ou vapeur. Installation professionnelle.",
    longDesc: "Dans certains environnements, le détecteur de fumée n'est pas adapté : le détecteur thermique prend le relais. Spécialiste des détecteurs thermiques à Angré Star 14, Abidjan, Entreprise informatique installe des solutions adaptées aux cuisines, ateliers et espaces techniques.",
    contentIntro: "Nous sélectionnons et positionnons vos détecteurs thermiques dans les zones où fumée et vapeur sont présentes en usage normal, pour une détection fiable sans fausses alertes.",
    features: [
      "Détection par élévation de température — repérage d'un échauffement anormal ou d'un départ de feu.",
      "Adapté aux environnements difficiles — cuisines, ateliers, garages et locaux techniques.",
      "Résistance à la poussière et à la vapeur — fonctionnement fiable là où un détecteur de fumée se déclencherait à tort.",
      "Raccordement à la centrale — intégration complète à votre système de détection incendie."
    ],
    faq: [
      { q: "Quand utiliser un détecteur thermique plutôt qu'un détecteur de fumée ?", a: "Dans les zones où de la fumée, de la vapeur ou de la poussière sont présentes en fonctionnement normal (cuisines, ateliers, garages), un détecteur de fumée générerait trop de fausses alertes. Le détecteur thermique, insensible à ces éléments, est alors préférable." },
      { q: "Le détecteur thermique est-il moins rapide que le détecteur de fumée ?", a: "Il réagit généralement un peu plus tard, car il attend une élévation significative de température plutôt que la présence de fumée. C'est un compromis nécessaire dans les environnements où le détecteur de fumée n'est pas utilisable." },
      { q: "Peut-on combiner détecteurs thermiques et détecteurs de fumée ?", a: "Oui, et c'est même recommandé : on installe des détecteurs de fumée dans les zones de bureaux et de passage, et des détecteurs thermiques dans les zones techniques, cuisines ou ateliers." },
      { q: "Le détecteur thermique nécessite-t-il un entretien particulier ?", a: "Un entretien régulier (nettoyage, test) garantit sa fiabilité dans la durée, en particulier dans les environnements poussiéreux ou gras où il est le plus souvent installé." }
    ]
  },
  {
    category: "Sécurité incendie",
    label: "Déclencheur manuel",
    pageTitle: "Déclencheur Manuel Incendie pour Entreprises à Abidjan",
    href: "/services/declencheur-manuel-incendie",
    icon: Hand,
    desc: "Installation de déclencheurs manuels d'alarme incendie, accessibles et bien positionnés.",
    image: IMG_SUPPORT,
    alt: "declencheur manuel incendie abidjan",
    seoTitle: "Déclencheur Manuel Incendie à Abidjan | Entreprise informatique",
    seoDesc: "Déclencheur manuel incendie à Abidjan, Côte d'Ivoire : boîtiers bris de glace positionnés aux points stratégiques, raccordés à votre centrale.",
    longDesc: "Le déclencheur manuel permet à toute personne constatant un départ de feu d'alerter immédiatement, sans attendre la détection automatique. Spécialiste des déclencheurs manuels à Angré Star 14, Abidjan, Entreprise informatique positionne ces dispositifs aux endroits clés de vos locaux.",
    contentIntro: "Nous installons vos déclencheurs manuels aux points de passage stratégiques (sorties, couloirs, paliers), raccordés à la centrale incendie, pour une alerte immédiate en cas de constat direct d'un départ de feu.",
    features: [
      "Positionnement stratégique — sorties, couloirs et paliers, accessibles en toute circonstance.",
      "Déclenchement immédiat — alerte instantanée sans attendre la détection automatique.",
      "Boîtiers normés — dispositifs à bris de glace, visibles et reconnaissables par tous.",
      "Raccordement à la centrale — intégration complète au système de détection incendie existant."
    ],
    faq: [
      { q: "Où doit-on positionner les déclencheurs manuels ?", a: "Les déclencheurs manuels sont généralement installés près des sorties, dans les couloirs et sur les paliers d'escalier, à une hauteur accessible, pour que chaque occupant puisse en actionner un rapidement en cas de besoin." },
      { q: "Le déclencheur manuel remplace-t-il les détecteurs automatiques ?", a: "Non. Il les complète : les détecteurs automatiques couvrent la surveillance continue, tandis que le déclencheur manuel permet une alerte immédiate dès qu'une personne constate directement un départ de feu." },
      { q: "Combien de déclencheurs manuels faut-il installer ?", a: "Le nombre dépend de la taille des locaux et du nombre de sorties et de niveaux. La réglementation et les bonnes pratiques définissent une distance maximale à parcourir pour atteindre un déclencheur." },
      { q: "Les déclencheurs manuels doivent-ils être testés régulièrement ?", a: "Oui. Un test périodique garantit qu'ils restent fonctionnels et correctement raccordés à la centrale, dans le cadre de la maintenance globale du système de détection incendie." }
    ]
  },
  {
    category: "Sécurité incendie",
    label: "Alarme incendie",
    pageTitle: "Alarme Incendie pour Entreprises à Abidjan : Alerte et Évacuation",
    href: "/services/alarme-incendie",
    icon: BellRing,
    desc: "Installation d'alarmes incendie sonores et visuelles pour une évacuation rapide.",
    image: IMG_INCENDIE,
    alt: "alarme incendie abidjan",
    seoTitle: "Alarme Incendie à Abidjan | Entreprise informatique",
    seoDesc: "Alarme incendie à Abidjan, Côte d'Ivoire : sirènes sonores et visuelles, évacuation rapide et raccordement à votre centrale incendie. Demander un audit.",
    longDesc: "Une alarme incendie efficace prévient instantanément tous les occupants d'un bâtiment pour permettre une évacuation rapide et ordonnée. Spécialiste de l'alarme incendie à Angré Star 14, Abidjan, Entreprise informatique installe des dispositifs sonores et visuels audibles et visibles dans tout l'établissement.",
    contentIntro: "Nous dimensionnons votre alarme incendie pour qu'elle soit audible et visible dans l'ensemble de vos locaux, avec des dispositifs adaptés aux environnements bruyants et aux personnes malentendantes.",
    features: [
      "Sirènes sonores puissantes — signal audible dans l'ensemble du bâtiment, y compris les environnements bruyants.",
      "Flashs lumineux — dispositifs visuels pour les environnements bruyants ou les personnes malentendantes.",
      "Couverture complète — dimensionnement garantissant l'audibilité dans chaque zone des locaux.",
      "Raccordement à la centrale — déclenchement automatique via détecteurs ou déclencheurs manuels."
    ],
    faq: [
      { q: "L'alarme incendie doit-elle être audible partout dans le bâtiment ?", a: "Oui. Le dimensionnement et le positionnement des sirènes garantissent que l'alarme soit audible dans toutes les zones occupées, y compris les espaces les plus bruyants ou les plus éloignés de la centrale." },
      { q: "Faut-il des dispositifs visuels en plus du son ?", a: "C'est recommandé, notamment dans les environnements très bruyants (ateliers) ou pour les personnes malentendantes, afin que l'alerte soit perçue par tous les occupants du bâtiment." },
      { q: "L'alarme incendie peut-elle être testée sans déranger toute l'entreprise ?", a: "Oui. Les tests peuvent être planifiés sur des créneaux adaptés, et certains systèmes permettent un mode test limitant la portée du signal pour vérifier le fonctionnement sans provoquer d'évacuation complète." },
      { q: "L'alarme incendie fonctionne-t-elle en cas de coupure électrique ?", a: "Oui. La centrale et les dispositifs d'alarme sont alimentés par une batterie de secours, garantissant leur fonctionnement même en cas de coupure de courant." }
    ]
  },
  {
    category: "Sécurité incendie",
    label: "Maintenance système incendie",
    pageTitle: "Maintenance de Système Incendie à Abidjan : Fiabilité Garantie",
    href: "/services/maintenance-systeme-incendie",
    icon: Wrench,
    desc: "Maintenance préventive et curative de vos systèmes de détection incendie.",
    image: IMG_MAINTENANCE,
    alt: "maintenance systeme incendie abidjan",
    seoTitle: "Maintenance Système Incendie à Abidjan | Entreprise informatique",
    seoDesc: "Maintenance de système incendie à Abidjan, Côte d'Ivoire : vérification des détecteurs, de la centrale et des déclencheurs, dépannage rapide. Demander un audit.",
    longDesc: "Un système de détection incendie n'a de valeur que s'il fonctionne réellement le jour où il est sollicité. Spécialiste de la maintenance de systèmes incendie à Angré Star 14, Abidjan, Entreprise informatique maintient vos détecteurs et centrales en parfait état de marche.",
    contentIntro: "Nous vérifions régulièrement vos détecteurs, votre centrale et vos déclencheurs manuels, testons le fonctionnement de l'ensemble du système et intervenons rapidement en cas d'anomalie.",
    features: [
      "Vérification des détecteurs — contrôle de la sensibilité et du bon fonctionnement de chaque point.",
      "Test de la centrale — vérification du traitement des alertes et du report éventuel.",
      "Contrôle des déclencheurs manuels — s'assurer qu'ils restent accessibles et fonctionnels.",
      "Dépannage réactif — intervention rapide en cas de détecteur défectueux ou de panne de centrale."
    ],
    faq: [
      { q: "Pourquoi entretenir un système de détection incendie ?", a: "Avec le temps, les détecteurs peuvent s'encrasser ou se dérégler, et la centrale doit être vérifiée régulièrement. Une maintenance garantit que le système fonctionnera réellement en cas de départ de feu réel." },
      { q: "À quelle fréquence faut-il une maintenance incendie ?", a: "Une vérification périodique (généralement annuelle, parfois semestrielle selon l'environnement) est recommandée. Un contrat de maintenance définit un calendrier adapté à votre installation et à votre activité." },
      { q: "Que faire si un détecteur se déclenche à tort fréquemment ?", a: "Nous diagnostiquons la cause (encrassement, mauvais emplacement, environnement inadapté) et procédons à un nettoyage, un réglage ou un remplacement du détecteur concerné." },
      { q: "Intervenez-vous sur un système installé par un autre prestataire ?", a: "Oui. Après un état des lieux de l'installation existante, nous pouvons en assurer la maintenance et proposer, si besoin, des mises à niveau pour la mettre en conformité." }
    ]
  },
  {
    category: "Serveurs & systèmes",
    label: "Serveur informatique",
    pageTitle: "Serveur Informatique pour Entreprises à Abidjan",
    href: "/services/serveur-informatique",
    icon: Server,
    desc: "Fourniture et installation de serveurs informatiques adaptés à votre activité.",
    image: IMG_SYSTEMES,
    alt: "serveur informatique entreprise abidjan",
    seoTitle: "Serveur Informatique à Abidjan | Entreprise informatique",
    seoDesc: "Serveur informatique à Abidjan, Côte d'Ivoire : choix, fourniture et installation adaptés à votre activité, physique ou virtualisé. Demander un audit.",
    longDesc: "Choisir le bon serveur, c'est poser les fondations de tout votre système d'information. Spécialiste des serveurs informatiques à Angré Star 14, Abidjan, Entreprise informatique conseille et installe des serveurs dimensionnés pour votre activité, aujourd'hui et demain.",
    contentIntro: "Nous analysons vos besoins réels (nombre d'utilisateurs, applications, croissance prévue) pour recommander et installer un serveur adapté, physique ou virtualisé, sans surdimensionnement inutile.",
    features: [
      "Audit des besoins — dimensionnement du serveur selon vos applications et votre nombre d'utilisateurs.",
      "Fourniture et installation — matériel sélectionné parmi les meilleurs constructeurs, configuré sur place.",
      "Serveur physique ou virtualisé — choix adapté à votre budget et à vos contraintes d'évolutivité.",
      "Sécurisation dès l'installation — mises à jour, antivirus et sauvegarde configurés dès la mise en service."
    ],
    faq: [
      { q: "Quel type de serveur choisir pour une PME ?", a: "Cela dépend du nombre d'utilisateurs, des applications utilisées et du budget. Un audit permet de recommander un serveur physique dédié ou une solution virtualisée, dimensionnée pour vos besoins actuels et futurs." },
      { q: "Faut-il un serveur même pour une petite entreprise ?", a: "Dès que plusieurs collaborateurs partagent des fichiers, des applications métiers ou nécessitent une sauvegarde centralisée, un serveur apporte fiabilité et sécurité, même pour une petite structure." },
      { q: "Combien de temps dure la mise en service d'un serveur ?", a: "Pour un serveur standard, l'installation et la configuration se font généralement en quelques jours après validation du dimensionnement, selon la complexité des applications à migrer." },
      { q: "Le serveur est-il évolutif si mon entreprise grandit ?", a: "Oui. Un dimensionnement avec marge et, le cas échéant, une architecture virtualisée permettent d'ajouter des ressources ou des services sans tout remplacer." }
    ]
  },
  {
    category: "Serveurs & systèmes",
    label: "Installation serveur",
    pageTitle: "Installation de Serveur à Abidjan : Mise en Service Professionnelle",
    href: "/services/installation-serveur",
    icon: Wrench,
    desc: "Installation professionnelle de votre serveur, de la configuration à la mise en service.",
    image: IMG_SUPPORT,
    alt: "installation serveur abidjan",
    seoTitle: "Installation de Serveur à Abidjan | Entreprise informatique",
    seoDesc: "Installation de serveur à Abidjan, Côte d'Ivoire : configuration système, migration des données et sécurisation. Mise en service sans interruption.",
    longDesc: "Une installation de serveur rigoureuse évite bien des incidents futurs. Spécialiste de l'installation de serveurs à Angré Star 14, Abidjan, Entreprise informatique configure et met en service votre serveur selon les bonnes pratiques, avec un impact minimal sur votre activité.",
    contentIntro: "Nous prenons en charge l'installation complète : système d'exploitation, rôles et services, migration des données existantes et tests, pour une bascule maîtrisée vers votre nouveau serveur.",
    features: [
      "Installation du système — configuration de base sécurisée et optimisée pour votre usage.",
      "Migration des données — transfert de vos fichiers et applications depuis l'ancien environnement.",
      "Tests et validation — vérification du bon fonctionnement avant la mise en production.",
      "Documentation remise — schéma de l'installation et accès pour une administration future facilitée."
    ],
    faq: [
      { q: "L'installation d'un serveur interrompt-elle l'activité ?", a: "Nous planifions la bascule (souvent hors heures ouvrées) et testons l'environnement avant la mise en production, afin de limiter au maximum l'impact sur votre activité." },
      { q: "Peut-on migrer les données de l'ancien serveur ?", a: "Oui. Nous migrons vos fichiers, applications et configurations vers le nouveau serveur, en vérifiant l'intégrité des données avant de basculer définitivement." },
      { q: "L'installation inclut-elle la sécurisation du serveur ?", a: "Oui. Mises à jour, pare-feu, antivirus et sauvegarde sont configurés dès l'installation, pour un serveur protégé dès sa mise en service." },
      { q: "Combien de temps dure l'installation d'un serveur ?", a: "Cela dépend de la complexité de l'environnement et du volume de données à migrer. Un cadrage préalable permet d'établir un planning précis." }
    ]
  },
  {
    category: "Serveurs & systèmes",
    label: "Administration serveur",
    pageTitle: "Administration de Serveur à Abidjan : Suivi et Optimisation",
    href: "/services/administration-serveur",
    icon: Settings,
    desc: "Administration proactive de vos serveurs : supervision, mises à jour et optimisation.",
    image: IMG_SERVEUR,
    alt: "administration serveur abidjan",
    seoTitle: "Administration de Serveur à Abidjan | Entreprise informatique",
    seoDesc: "Administration de serveur à Abidjan, Côte d'Ivoire : supervision continue, mises à jour, optimisation des performances et gestion des droits. Demander un audit.",
    longDesc: "Un serveur bien administré reste performant, sécurisé et fiable dans la durée. Spécialiste de l'administration de serveurs à Angré Star 14, Abidjan, Entreprise informatique assure le suivi quotidien de vos serveurs, pour qu'ils restent à la hauteur de vos besoins.",
    contentIntro: "Nous supervisons vos serveurs en continu, appliquons les correctifs nécessaires, optimisons les performances et gérons les droits d'accès, afin que votre infrastructure reste fiable sans mobiliser vos équipes.",
    features: [
      "Supervision continue — surveillance des ressources, des espaces disques et des services critiques.",
      "Mises à jour et correctifs — application régulière des patchs de sécurité et de performance.",
      "Gestion des droits d'accès — attribution et révision des permissions utilisateurs sur le serveur.",
      "Optimisation des performances — ajustements réguliers pour éviter ralentissements et saturations."
    ],
    faq: [
      { q: "Qu'inclut l'administration d'un serveur ?", a: "Elle inclut la supervision, les mises à jour, la gestion des sauvegardes, des droits d'accès, l'optimisation des performances et le dépannage en cas d'incident, pour maintenir le serveur fiable et sécurisé." },
      { q: "Faut-il une administration continue ou ponctuelle ?", a: "Une administration continue (contrat de supervision régulier) permet de prévenir les incidents avant qu'ils n'impactent l'activité, contrairement à une intervention ponctuelle uniquement en cas de panne." },
      { q: "Pouvez-vous administrer un serveur que nous n'avons pas installé ?", a: "Oui. Après un audit de l'installation existante, nous assurons l'administration de serveurs déjà en place, quel que soit le prestataire initial." },
      { q: "Comment savoir si mon serveur est bien administré ?", a: "Des signes d'alerte existent : lenteurs récurrentes, absence de mises à jour, sauvegardes non vérifiées ou droits d'accès mal maîtrisés. Un audit objective l'état réel de votre administration actuelle." }
    ]
  },
  {
    category: "Serveurs & systèmes",
    label: "Serveur Windows",
    pageTitle: "Serveur Windows pour Entreprises à Abidjan",
    href: "/services/serveur-windows",
    icon: Monitor,
    desc: "Installation et administration de serveurs Windows Server et Active Directory.",
    image: IMG_SYSTEMES,
    alt: "serveur windows entreprise abidjan",
    seoTitle: "Serveur Windows à Abidjan | Entreprise informatique",
    seoDesc: "Serveur Windows à Abidjan, Côte d'Ivoire : installation, Active Directory, GPO et intégration Microsoft 365. Administration professionnelle. Demander un audit.",
    longDesc: "Windows Server s'impose naturellement pour les entreprises déjà équipées en environnement Microsoft. Spécialiste des serveurs Windows à Angré Star 14, Abidjan, Entreprise informatique installe et administre des environnements Windows Server robustes et bien intégrés.",
    contentIntro: "Nous installons et configurons votre serveur Windows, avec Active Directory pour la gestion centralisée des comptes et des droits, en cohérence avec votre environnement Microsoft 365 existant.",
    features: [
      "Installation Windows Server — configuration selon les rôles nécessaires (fichiers, impression, applications).",
      "Active Directory — annuaire centralisé pour la gestion des comptes, groupes et droits d'accès.",
      "Stratégies de groupe (GPO) — application automatisée de règles de sécurité et de configuration.",
      "Intégration Microsoft 365 — cohérence entre votre serveur local et vos outils cloud Microsoft."
    ],
    faq: [
      { q: "Pourquoi choisir un serveur Windows plutôt que Linux ?", a: "Windows Server s'intègre naturellement avec les environnements Microsoft 365 et les applications métiers conçues pour Windows, et offre une administration via Active Directory bien connue des équipes IT." },
      { q: "Qu'est-ce qu'Active Directory ?", a: "Active Directory est l'annuaire centralisé de Windows Server qui gère les comptes utilisateurs, les groupes et les droits d'accès à l'ensemble des ressources du réseau, depuis un point unique." },
      { q: "Qu'est-ce qu'une GPO (stratégie de groupe) ?", a: "Une GPO est une règle appliquée automatiquement à des utilisateurs ou des postes via Active Directory, par exemple pour imposer une politique de mot de passe, restreindre certains accès ou déployer une configuration standard." },
      { q: "Un serveur Windows fonctionne-t-il bien avec Microsoft 365 ?", a: "Oui. Windows Server et Microsoft 365 s'intègrent naturellement, notamment via la synchronisation des comptes Active Directory, pour une gestion cohérente entre votre infrastructure locale et le cloud." }
    ]
  },
  {
    category: "Serveurs & systèmes",
    label: "Serveur Linux",
    pageTitle: "Serveur Linux pour Entreprises à Abidjan",
    href: "/services/serveur-linux",
    icon: Terminal,
    desc: "Installation et administration de serveurs Linux pour applications et hébergement.",
    image: IMG_SYSTEMES,
    alt: "serveur linux entreprise abidjan",
    seoTitle: "Serveur Linux à Abidjan | Entreprise informatique",
    seoDesc: "Serveur Linux à Abidjan, Côte d'Ivoire : installation, administration et sécurisation pour applications, bases de données et hébergement web. Demander un audit.",
    longDesc: "Linux reste une référence pour l'hébergement web, les bases de données et de nombreuses applications métiers, pour sa stabilité et sa robustesse. Spécialiste des serveurs Linux à Angré Star 14, Abidjan, Entreprise informatique installe et administre des environnements Linux fiables.",
    contentIntro: "Nous installons et configurons votre serveur Linux selon vos besoins (applications, bases de données, hébergement web), avec une sécurisation rigoureuse et une administration à distance efficace.",
    features: [
      "Choix de la distribution — sélection adaptée à votre usage (Ubuntu, Debian, Rocky Linux, etc.).",
      "Configuration des services — serveur web, base de données ou applications métiers installés et optimisés.",
      "Sécurisation en profondeur — durcissement du système, pare-feu et accès SSH sécurisé.",
      "Administration à distance — suivi et maintenance efficaces en ligne de commande."
    ],
    faq: [
      { q: "Pourquoi choisir Linux pour un serveur d'entreprise ?", a: "Linux est réputé pour sa stabilité, sa sécurité et sa légèreté en ressources, ce qui en fait un excellent choix pour l'hébergement web, les bases de données et de nombreuses applications métiers." },
      { q: "Quelle distribution Linux choisir ?", a: "Le choix dépend de l'usage et des applications à héberger. Nous recommandons la distribution la plus adaptée (Ubuntu Server, Debian, Rocky Linux, etc.) selon vos besoins de support et de compatibilité." },
      { q: "Un serveur Linux est-il plus sécurisé qu'un serveur Windows ?", a: "Aucun système n'est intrinsèquement invulnérable ; la sécurité dépend surtout de la configuration et de la maintenance. Linux présente néanmoins une surface d'attaque souvent plus réduite pour certains usages, notamment l'hébergement de services." },
      { q: "Peut-on administrer un serveur Linux à distance en toute sécurité ?", a: "Oui. L'administration se fait généralement via SSH, avec authentification par clé et restrictions d'accès, permettant une gestion à distance sécurisée et efficace." }
    ]
  },
  {
    category: "Serveurs & systèmes",
    label: "Virtualisation serveur",
    pageTitle: "Virtualisation de Serveur à Abidjan : Optimisez vos Ressources",
    href: "/services/virtualisation-serveur",
    icon: Layers,
    desc: "Virtualisation de vos serveurs pour optimiser les ressources et simplifier la reprise d'activité.",
    image: IMG_TECH,
    alt: "virtualisation serveur abidjan",
    seoTitle: "Virtualisation de Serveur à Abidjan | Entreprise informatique",
    seoDesc: "Virtualisation de serveur à Abidjan, Côte d'Ivoire : plusieurs serveurs virtuels sur une machine physique, snapshots et reprise rapide. Demander un audit.",
    longDesc: "La virtualisation permet de faire tourner plusieurs serveurs virtuels sur une seule machine physique, pour optimiser vos ressources et simplifier la continuité d'activité. Spécialiste de la virtualisation à Angré Star 14, Abidjan, Entreprise informatique déploie des infrastructures virtualisées performantes.",
    contentIntro: "Nous concevons votre infrastructure virtualisée (VMware, Hyper-V ou Proxmox) pour héberger plusieurs serveurs sur un matériel optimisé, avec des sauvegardes par snapshot et une reprise d'activité facilitée.",
    features: [
      "Consolidation des serveurs — plusieurs machines virtuelles sur un seul serveur physique performant.",
      "Snapshots et sauvegardes rapides — restauration d'un serveur virtuel en quelques minutes.",
      "Isolation des environnements — chaque serveur virtuel fonctionne indépendamment des autres.",
      "Reprise d'activité facilitée — migration et restauration des machines virtuelles simplifiées."
    ],
    faq: [
      { q: "Qu'est-ce que la virtualisation de serveur ?", a: "La virtualisation permet de faire fonctionner plusieurs serveurs virtuels indépendants sur une seule machine physique, chacun avec son propre système d'exploitation, optimisant ainsi les ressources matérielles disponibles." },
      { q: "Quels sont les avantages de la virtualisation ?", a: "Elle réduit le nombre de machines physiques nécessaires, facilite les sauvegardes (via snapshots), simplifie la reprise après incident et permet d'allouer les ressources plus efficacement selon les besoins réels." },
      { q: "Quelle solution de virtualisation recommandez-vous ?", a: "Le choix dépend de votre budget et de votre environnement (VMware, Microsoft Hyper-V, Proxmox). Nous recommandons la solution la plus adaptée selon vos contraintes techniques et financières." },
      { q: "La virtualisation est-elle accessible aux PME ?", a: "Oui. Même avec un serveur unique, la virtualisation apporte des bénéfices concrets (isolation des services, snapshots, flexibilité) accessibles à des budgets de PME." }
    ]
  },
  {
    category: "Serveurs & systèmes",
    label: "NAS entreprise",
    pageTitle: "NAS pour Entreprises à Abidjan : Stockage Centralisé et Sécurisé",
    href: "/services/nas-entreprise",
    icon: HardDrive,
    desc: "Installation de solutions NAS pour centraliser et sécuriser le stockage de vos fichiers.",
    image: IMG_HARDWARE,
    alt: "nas entreprise abidjan",
    seoTitle: "NAS Entreprise à Abidjan | Entreprise informatique",
    seoDesc: "NAS entreprise à Abidjan, Côte d'Ivoire : stockage centralisé, RAID, sauvegarde et accès à distance sécurisé. Installation professionnelle. Demander un audit.",
    longDesc: "Un NAS (stockage en réseau) centralise vos fichiers dans un espace partagé, sécurisé et accessible à toute l'équipe. Spécialiste des solutions NAS à Angré Star 14, Abidjan, Entreprise informatique installe et configure des systèmes de stockage fiables et évolutifs.",
    contentIntro: "Nous dimensionnons et installons votre NAS avec une configuration RAID pour la tolérance aux pannes, des droits d'accès par dossier et, si besoin, un accès sécurisé à distance pour vos équipes mobiles.",
    features: [
      "Stockage centralisé — un seul espace partagé pour tous les fichiers de l'entreprise.",
      "Protection RAID — tolérance aux pannes de disque, sans perte de données.",
      "Droits d'accès par dossier — chaque collaborateur accède uniquement aux ressources qui le concernent.",
      "Accès distant sécurisé — consultation de vos fichiers depuis l'extérieur, en toute sécurité."
    ],
    faq: [
      { q: "Qu'est-ce qu'un NAS ?", a: "Un NAS (Network Attached Storage) est un serveur de stockage dédié, connecté au réseau, qui centralise les fichiers de l'entreprise dans un espace partagé accessible à tous les collaborateurs autorisés." },
      { q: "Qu'est-ce que le RAID et pourquoi est-il important ?", a: "Le RAID répartit les données sur plusieurs disques durs pour se protéger contre la panne de l'un d'entre eux. En cas de défaillance d'un disque, les données restent accessibles, le temps de le remplacer." },
      { q: "Le NAS remplace-t-il un serveur classique ?", a: "Pour le stockage de fichiers et certaines applications légères, un NAS peut suffire. Pour des applications métiers complexes ou Active Directory, un serveur dédié reste généralement préférable." },
      { q: "Peut-on accéder au NAS depuis l'extérieur de l'entreprise ?", a: "Oui, avec une configuration sécurisée (VPN ou accès chiffré dédié), vos collaborateurs peuvent consulter leurs fichiers à distance en toute sécurité." }
    ]
  },
  {
    category: "Serveurs & systèmes",
    label: "Sauvegarde informatique",
    pageTitle: "Sauvegarde Informatique pour Entreprises à Abidjan",
    href: "/services/sauvegarde-informatique",
    icon: Save,
    desc: "Sauvegarde automatisée de vos données informatiques, locale et externalisée.",
    image: IMG_SERVEUR,
    alt: "sauvegarde informatique entreprise abidjan",
    seoTitle: "Sauvegarde Informatique à Abidjan | Entreprise informatique",
    seoDesc: "Sauvegarde informatique à Abidjan, Côte d'Ivoire : sauvegardes automatisées, locales et externalisées, tests de restauration réguliers. Demander un audit.",
    longDesc: "Perdre ses données à cause d'une panne, d'un vol ou d'un ransomware peut coûter très cher à une entreprise. Spécialiste de la sauvegarde informatique à Angré Star 14, Abidjan, Entreprise informatique met en place des stratégies de sauvegarde fiables et automatisées.",
    contentIntro: "Nous automatisons la sauvegarde de vos postes, serveurs et applications critiques, avec une copie locale pour une restauration rapide et une copie externalisée pour la résilience face aux sinistres majeurs.",
    features: [
      "Sauvegardes automatisées — planification quotidienne sans intervention manuelle de vos équipes.",
      "Double copie (locale et externalisée) — restauration rapide et protection contre les sinistres majeurs.",
      "Tests de restauration réguliers — vérification que les sauvegardes sont réellement exploitables.",
      "Rétention adaptée — conservation de plusieurs versions pour revenir en arrière si nécessaire."
    ],
    faq: [
      { q: "Quelle est la différence entre une sauvegarde locale et externalisée ?", a: "La sauvegarde locale permet une restauration rapide en cas d'incident mineur, mais reste vulnérable aux sinistres physiques du site. La sauvegarde externalisée (cloud ou site distant) protège contre les sinistres majeurs (incendie, vol, ransomware)." },
      { q: "À quelle fréquence sauvegarder ses données ?", a: "Pour la plupart des entreprises, une sauvegarde quotidienne automatisée offre un bon équilibre. Les données les plus critiques peuvent justifier une fréquence plus élevée." },
      { q: "Comment savoir si mes sauvegardes fonctionnent réellement ?", a: "Seul un test de restauration régulier le garantit. Une sauvegarde jamais testée peut s'avérer incomplète ou corrompue le jour où elle est nécessaire." },
      { q: "La sauvegarde protège-t-elle contre les ransomwares ?", a: "Une sauvegarde correctement isolée et, idéalement, immuable (non modifiable pendant une période définie) constitue l'une des meilleures protections contre les ransomwares, qui ciblent souvent les sauvegardes en priorité." }
    ]
  },
  {
    category: "Serveurs & systèmes",
    label: "Solution de sauvegarde",
    pageTitle: "Solution de Sauvegarde pour Entreprises à Abidjan",
    href: "/services/solution-de-sauvegarde",
    icon: Database,
    desc: "Conception de solutions de sauvegarde sur mesure, adaptées à la criticité de vos données.",
    image: IMG_SERVEUR,
    alt: "solution de sauvegarde abidjan",
    seoTitle: "Solution de Sauvegarde à Abidjan | Entreprise informatique",
    seoDesc: "Solution de sauvegarde à Abidjan, Côte d'Ivoire : RTO/RPO définis, sauvegardes immuables et plan de reprise d'activité sur mesure. Demander un audit.",
    longDesc: "Chaque entreprise a des besoins de sauvegarde différents selon la criticité de ses données et de ses applications. Spécialiste des solutions de sauvegarde à Angré Star 14, Abidjan, Entreprise informatique conçoit une stratégie sur mesure, alignée sur vos contraintes réelles.",
    contentIntro: "Nous définissons avec vous des objectifs de délai et de perte de données acceptables (RTO/RPO), puis concevons une solution de sauvegarde — locale, cloud ou hybride — dimensionnée pour les atteindre.",
    features: [
      "Définition des RTO/RPO — objectifs de délai et de perte de données maximale adaptés à chaque système.",
      "Sauvegardes immuables — protection renforcée contre la suppression ou la modification malveillante.",
      "Solution hybride — combinaison locale et cloud selon la criticité de chaque donnée.",
      "Plan de reprise associé — procédure claire pour restaurer rapidement vos systèmes après incident."
    ],
    faq: [
      { q: "Que signifient RTO et RPO ?", a: "Le RTO (Recovery Time Objective) est le délai maximal acceptable pour remettre un système en service après un incident. Le RPO (Recovery Point Objective) est la quantité maximale de données que l'entreprise accepte de perdre, mesurée en temps depuis la dernière sauvegarde." },
      { q: "Toutes les données méritent-elles le même niveau de sauvegarde ?", a: "Non. Les données et applications critiques justifient une sauvegarde plus fréquente et des RTO/RPO plus stricts, tandis que des données moins sensibles peuvent se contenter d'une sauvegarde classique, pour maîtriser les coûts." },
      { q: "Qu'est-ce qu'une sauvegarde immuable ?", a: "Une sauvegarde immuable ne peut être ni modifiée ni supprimée pendant une période définie, même par un administrateur ou un logiciel malveillant, ce qui la protège efficacement contre les ransomwares." },
      { q: "Une solution de sauvegarde hybride est-elle plus coûteuse ?", a: "Elle demande un investissement initial, mais permet souvent d'optimiser les coûts en réservant le cloud aux données réellement critiques, tout en gardant une restauration rapide en local pour les incidents courants." }
    ]
  },
  {
    category: "Serveurs & systèmes",
    label: "Cybersécurité entreprise",
    pageTitle: "Cybersécurité d'Entreprise à Abidjan : Protection Globale",
    href: "/services/cybersecurite-entreprise",
    icon: ShieldCheck,
    desc: "Stratégies de cybersécurité complètes pour protéger vos systèmes et vos données.",
    image: IMG_SECU,
    alt: "cybersecurite entreprise abidjan",
    seoTitle: "Cybersécurité d'Entreprise à Abidjan | Entreprise informatique",
    seoDesc: "Cybersécurité d'entreprise à Abidjan, Côte d'Ivoire : pare-feu, EDR, sauvegarde et sensibilisation des équipes. Protection globale. Demander un audit.",
    longDesc: "La cybersécurité d'entreprise combine plusieurs couches de protection pour réduire les risques face aux menaces actuelles. Spécialiste de la cybersécurité à Angré Star 14, Abidjan, Entreprise informatique protège vos systèmes, vos données et vos collaborateurs.",
    contentIntro: "Nous combinons pare-feu, protection des postes, sauvegarde et sensibilisation des équipes pour réduire votre surface d'attaque et limiter l'impact d'un incident, s'il devait survenir malgré tout.",
    features: [
      "Protection périmétrique — pare-feu nouvelle génération filtrant le trafic entrant et sortant.",
      "Protection des postes et serveurs — solutions EDR détectant les comportements malveillants en temps réel.",
      "Sauvegarde et plan de reprise — garantie de pouvoir repartir rapidement en cas d'incident.",
      "Sensibilisation des collaborateurs — réduction du risque humain, première cause de compromission."
    ],
    faq: [
      { q: "Par où commencer une démarche de cybersécurité en entreprise ?", a: "Un audit de sécurité permet d'identifier vos vulnérabilités prioritaires (postes, serveurs, sauvegardes, pratiques des utilisateurs) et de bâtir un plan d'action réaliste, adapté à votre budget." },
      { q: "Un pare-feu suffit-il à protéger mon entreprise ?", a: "Non. Le pare-feu est une brique essentielle mais doit être complété par la protection des postes (EDR), des sauvegardes fiables et la sensibilisation des collaborateurs, pour une protection réellement efficace." },
      { q: "Quel est le coût d'une stratégie de cybersécurité pour une PME ?", a: "Le coût dépend du périmètre couvert et du niveau de protection souhaité. Un audit permet d'établir un plan priorisé, pour investir d'abord sur les protections les plus critiques selon votre budget." },
      { q: "La cybersécurité concerne-t-elle aussi les petites entreprises ?", a: "Oui, et c'est même crucial : les PME sont des cibles fréquentes car elles disposent souvent de moins de protections que les grands groupes, ce qui en fait des cibles privilégiées pour les cybercriminels." }
    ]
  },
  {
    category: "Serveurs & systèmes",
    label: "Firewall entreprise",
    pageTitle: "Firewall (Pare-feu) pour Entreprises à Abidjan",
    href: "/services/firewall-entreprise",
    icon: ShieldAlert,
    desc: "Installation et configuration de pare-feu nouvelle génération pour sécuriser votre réseau.",
    image: IMG_SECU,
    alt: "firewall entreprise abidjan",
    seoTitle: "Firewall Entreprise à Abidjan | Entreprise informatique",
    seoDesc: "Firewall entreprise à Abidjan, Côte d'Ivoire : pare-feu nouvelle génération (NGFW), filtrage, VPN intégré et supervision. Installation pro. Demander un audit.",
    longDesc: "Le pare-feu est la première ligne de défense de votre réseau contre les menaces venues d'Internet. Spécialiste des firewalls d'entreprise à Angré Star 14, Abidjan, Entreprise informatique installe et configure des pare-feu nouvelle génération adaptés à votre trafic.",
    contentIntro: "Nous dimensionnons, installons et configurons votre pare-feu selon votre trafic et vos besoins (filtrage, VPN, segmentation), avec une supervision pour détecter toute anomalie.",
    features: [
      "Pare-feu nouvelle génération (NGFW) — filtrage avancé du trafic entrant et sortant.",
      "VPN intégré — accès distant sécurisé pour le télétravail et l'interconnexion de sites.",
      "Segmentation du réseau — règles appliquées par zone pour limiter la propagation d'un incident.",
      "Supervision et journalisation — suivi du trafic et alertes en cas d'activité suspecte."
    ],
    faq: [
      { q: "Qu'est-ce qu'un pare-feu nouvelle génération (NGFW) ?", a: "Un NGFW va au-delà du filtrage classique par ports et adresses IP : il analyse le contenu du trafic, détecte les menaces applicatives et intègre souvent des fonctions VPN et de prévention d'intrusion." },
      { q: "Mon entreprise a-t-elle besoin d'un pare-feu professionnel ?", a: "Oui, dès que votre réseau héberge des données sensibles ou des applications critiques. Un pare-feu professionnel offre une protection bien supérieure à celle d'un routeur grand public." },
      { q: "Le pare-feu peut-il gérer les accès VPN ?", a: "Oui. La plupart des pare-feu d'entreprise intègrent une fonction VPN, permettant de sécuriser les accès distants et l'interconnexion entre sites depuis le même équipement." },
      { q: "Comment savoir si mon pare-feu actuel est suffisant ?", a: "Un audit de sécurité évalue la configuration et les capacités de votre pare-feu actuel face aux menaces actuelles, et recommande une mise à niveau si nécessaire." }
    ]
  },
  {
    category: "Serveurs & systèmes",
    label: "VPN entreprise",
    pageTitle: "VPN Entreprise à Abidjan : Accès Distant Sécurisé",
    href: "/services/vpn-entreprise",
    icon: Lock,
    desc: "Mise en place de VPN d'entreprise pour sécuriser les accès distants de vos collaborateurs.",
    image: IMG_CLOUD,
    alt: "vpn entreprise abidjan",
    seoTitle: "VPN Entreprise à Abidjan | Entreprise informatique",
    seoDesc: "VPN entreprise à Abidjan, Côte d'Ivoire : accès distant sécurisé pour le télétravail, authentification forte et chiffrement. Demander un audit.",
    longDesc: "Le VPN d'entreprise permet à vos collaborateurs d'accéder en toute sécurité aux ressources de l'entreprise, où qu'ils soient. Spécialiste du VPN d'entreprise à Angré Star 14, Abidjan, Entreprise informatique configure des accès distants chiffrés et fiables pour le télétravail et la mobilité.",
    contentIntro: "Nous configurons un VPN d'entreprise permettant à vos collaborateurs en télétravail ou en déplacement d'accéder en toute sécurité aux fichiers et applications internes, avec une authentification renforcée.",
    features: [
      "Accès distant chiffré — connexion sécurisée au réseau de l'entreprise depuis n'importe où.",
      "Authentification renforcée — MFA pour limiter les risques en cas d'identifiants compromis.",
      "Compatible tous appareils — ordinateurs, smartphones et tablettes des collaborateurs nomades.",
      "Gestion centralisée des accès — attribution et révocation simples des droits de connexion."
    ],
    faq: [
      { q: "Qu'est-ce qu'un VPN d'entreprise ?", a: "Un VPN d'entreprise (VPN nomade ou client) permet à un collaborateur isolé, en télétravail ou en déplacement, de se connecter de façon chiffrée au réseau de l'entreprise, comme s'il était physiquement sur place." },
      { q: "Le VPN d'entreprise est-il différent du VPN site à site ?", a: "Oui. Le VPN d'entreprise relie un utilisateur isolé au réseau de l'entreprise, tandis que le VPN site à site relie en permanence les réseaux de deux sites entre eux." },
      { q: "Faut-il une authentification supplémentaire pour se connecter au VPN ?", a: "C'est fortement recommandé. L'authentification multifacteur (MFA) réduit considérablement le risque qu'un mot de passe compromis suffise à accéder au réseau de l'entreprise." },
      { q: "Le VPN ralentit-il la connexion des collaborateurs ?", a: "Un VPN correctement dimensionné a un impact minime sur la navigation quotidienne. Les performances dépendent surtout de la qualité de la connexion Internet de l'utilisateur et du dimensionnement de l'équipement VPN." }
    ]
  },
  {
    category: "Serveurs & systèmes",
    label: "Infrastructure IT",
    pageTitle: "Infrastructure IT pour Entreprises à Abidjan",
    href: "/services/infrastructure-it",
    icon: Boxes,
    desc: "Conception globale de votre infrastructure IT : serveurs, réseau, sécurité et sauvegarde.",
    image: IMG_SYSTEMES,
    alt: "infrastructure it entreprise abidjan",
    seoTitle: "Infrastructure IT à Abidjan | Entreprise informatique",
    seoDesc: "Infrastructure IT à Abidjan, Côte d'Ivoire : serveurs, réseau, sécurité et sauvegarde conçus comme un système cohérent. Audit et accompagnement.",
    longDesc: "Une infrastructure IT solide repose sur la cohérence entre serveurs, réseau, sécurité et sauvegarde, pensés ensemble plutôt qu'empilés au fil du temps. Spécialiste de l'infrastructure IT à Angré Star 14, Abidjan, Entreprise informatique conçoit des architectures globales et évolutives pour les entreprises de Côte d'Ivoire.",
    contentIntro: "Nous réalisons un audit complet de votre système d'information, puis concevons ou faisons évoluer votre infrastructure IT de façon cohérente, en tenant compte de votre budget et de votre croissance future.",
    features: [
      "Audit global de l'existant — évaluation des serveurs, du réseau, de la sécurité et des sauvegardes actuels.",
      "Architecture cohérente — chaque brique (serveurs, réseau, sécurité) conçue en cohérence avec les autres.",
      "Accompagnement dans la durée — infogérance et support pour faire vivre votre infrastructure.",
      "Évolutivité maîtrisée — une infrastructure conçue pour accompagner la croissance de votre entreprise."
    ],
    faq: [
      { q: "Qu'est-ce que l'infrastructure IT d'une entreprise ?", a: "C'est l'ensemble cohérent des serveurs, du réseau, des postes de travail, de la sécurité et des sauvegardes qui font fonctionner le système d'information de l'entreprise au quotidien." },
      { q: "Pourquoi faire auditer son infrastructure IT existante ?", a: "Un audit objective l'état réel de votre infrastructure (vétusté, failles de sécurité, goulots d'étranglement) et permet de prioriser les investissements plutôt que d'agir au coup par coup." },
      { q: "Faut-il tout refaire ou peut-on faire évoluer l'existant ?", a: "Dans la plupart des cas, l'infrastructure existante peut évoluer par étapes plutôt qu'être entièrement reconstruite, en priorisant les éléments les plus critiques ou les plus vulnérables." },
      { q: "Proposez-vous un accompagnement après la mise en place ?", a: "Oui. Nous proposons des contrats d'infogérance et de supervision pour faire vivre votre infrastructure IT dans la durée, au-delà de sa seule conception initiale." }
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
    icon: Server,
    items: extraServices.filter((s) => s.category === "Infrastructure & réseaux"),
  },
  {
    name: "Téléphonie",
    pillarHref: "/services/telephonie-ip",
    icon: PhoneCall,
    items: extraServices.filter((s) => s.category === "Téléphonie"),
  },
  {
    name: "Vidéosurveillance",
    pillarHref: "/services/videosurveillance",
    icon: Camera,
    items: extraServices.filter((s) => s.category === "Vidéosurveillance"),
  },
  {
    name: "Interconnexion de sites",
    pillarHref: "/services/interconnexion-sites",
    icon: Waypoints,
    items: extraServices.filter((s) => s.category === "Interconnexion de sites"),
  },
  {
    name: "Contrôle d'accès",
    pillarHref: "/services/controle-acces",
    icon: Fingerprint,
    items: extraServices.filter((s) => s.category === "Contrôle d'accès"),
  },
  {
    name: "Alarme anti-intrusion",
    pillarHref: "/services/alarme-anti-intrusion",
    icon: Siren,
    items: extraServices.filter((s) => s.category === "Alarme anti-intrusion"),
  },
  {
    name: "Sécurité incendie",
    pillarHref: "/services/securite-incendie",
    icon: Flame,
    items: extraServices.filter((s) => s.category === "Sécurité incendie"),
  },
  {
    name: "Serveurs & systèmes",
    pillarHref: "/services/serveurs-systemes",
    icon: Cpu,
    items: extraServices.filter((s) => s.category === "Serveurs & systèmes"),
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
