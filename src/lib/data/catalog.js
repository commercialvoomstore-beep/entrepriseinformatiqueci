// Catalogue des services principaux, articles et navigation du site.
// Données extraites telles quelles depuis l'ancien SiteApp.jsx (TanStack).
import {
  Menu, X, ChevronRight, CheckCircle2, Shield, Monitor,
  Server, Cloud, Wrench, Phone, ArrowRight, Mail, MapPin,
  MessageCircle, Video, PhoneCall, Code, Brain, RefreshCw,
  Database, HardDrive, Briefcase, Star, Zap, ShieldCheck,
  Activity, Search, Award, Users, Check, Target, Camera, Waypoints,
  Fingerprint, Siren, Flame, Cpu, SatelliteDish, Laptop, Package, Tag,
  Snowflake
} from 'lucide-react';

export const services = [
  { 
    label: "Infogérance", 
    pageTitle: "Infogérance & Sécurité Informatique à Angré Star 14, Abidjan",
    href: "/services/infogerance", 
    icon: Monitor, 
    desc: "Supervision proactive et gestion complète de votre parc informatique.", 
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80", 
    alt: "infogerance abidjan",
    seoTitle: "Infogérance Informatique Abidjan | Supervision 24/7 PME",
    seoDesc: "Infogérance pour PME à Abidjan : supervision 24/7, mises à jour, sécurité et support de tout votre parc informatique, depuis Angré. Audit gratuit !",
    longDesc: "En tant qu'expert en infogérance et sécurité informatique à Angré Star 14, Abidjan, Entreprise informatique accompagne les PME, PMI et grands comptes de Côte d'Ivoire dans la gestion, la sécurisation et l'optimisation de leurs systèmes d'information. Notre mission : vous permettre de vous concentrer sur votre activité pendant que nous protégeons et faisons fonctionner votre infrastructure IT au quotidien.",
    contentIntro: "Dans le tissu économique ultra-dynamique d'Abidjan, les PME font face à un double défi : accélérer leur transformation digitale tout en protégeant leurs données de manière proactive face à une cybercriminalité en hausse constante. Sans supervision continue ni expertise dédiée, chaque panne, chaque faille de sécurité ou chaque perte de données peut coûter cher — en temps, en argent et en réputation. C'est précisément pour répondre à cet enjeu que nous proposons des solutions d'infogérance sur mesure, adaptées à la taille, au budget et aux contraintes de chaque entreprise ivoirienne.",
    features: [
      "Supervision proactive 24/7 — monitoring continu de vos serveurs, postes et réseaux pour détecter et résoudre les incidents avant qu'ils n'impactent votre activité.",
      "Cybersécurité de niveau entreprise — pare-feu nouvelle génération (firewalls) et solutions EDR (Endpoint Detection & Response) pour une protection avancée contre les cybermenaces.",
      "Sauvegardes automatisées et inviolables — réplication de vos données vers un cloud externalisé sécurisé, avec tests de restauration réguliers.",
      "Engagements de niveau de service (SLA) rigoureux — délais d'intervention garantis contractuellement, pour une tranquillité d'esprit totale."
    ],
    faq: [
      {
        q: "Qu'est-ce que l'infogérance informatique ?",
        a: "L'infogérance consiste à confier la gestion, la maintenance et la sécurisation de tout ou partie de son système informatique à un prestataire externe spécialisé, plutôt que de gérer ces tâches en interne."
      },
      {
        q: "Quelle est la différence entre infogérance totale et infogérance partielle ?",
        a: "L'infogérance totale confie l'intégralité du système d'information au prestataire (serveurs, réseau, postes, sécurité, support utilisateurs). L'infogérance partielle ne couvre que certains périmètres définis (par exemple uniquement la supervision serveurs ou uniquement la cybersécurité), en complément d'une équipe IT interne."
      },
      {
        q: "Combien coûte l'infogérance pour une PME à Abidjan ?",
        a: "Le tarif dépend du nombre de postes et serveurs à superviser, du périmètre couvert (supervision, sécurité, sauvegarde, support) et du niveau de SLA souhaité. Entreprise informatique propose de demander un audit permettant d'établir un devis personnalisé selon votre situation réelle."
      },
      {
        q: "Quel est le délai d'intervention en cas d'incident ?",
        a: "Nos contrats d'infogérance incluent des engagements de niveau de service (SLA) définissant des délais d'intervention garantis, ajustés selon la criticité de l'incident et le niveau de contrat souscrit."
      },
      {
        q: "Pourquoi une PME à Abidjan a-t-elle besoin de cybersécurité renforcée ?",
        a: "Les PME sont des cibles fréquentes de cyberattaques (rançongiciels, phishing, intrusions) car elles disposent souvent de moins de protections que les grands groupes. Une supervision 24/7, un pare-feu nouvelle génération et une solution EDR réduisent fortement ce risque."
      }
    ]
  },
  { 
    label: "Support & Helpdesk", 
    pageTitle: "Support & Helpdesk Informatique à Angré Star 14, Abidjan",
    href: "/services/support-informatique", 
    icon: Phone, 
    desc: "Assistance technique réactive pour vos collaborateurs au quotidien.", 
    image: "https://images.unsplash.com/photo-1534536281715-e28d76689b4d?auto=format&fit=crop&w=800&q=80", 
    alt: "support informatique abidjan",
    seoTitle: "Dépannage Informatique Abidjan | Sur Site ou à Distance",
    seoDesc: "Panne ou PC lent à Abidjan ? Nos techniciens interviennent vite sur site (Cocody, Plateau, Marcory, Yopougon) ou à distance. Appelez le 05 01 66 71 71 !",
    longDesc: "Dans un environnement professionnel connecté, la moindre panne informatique bloque vos collaborateurs et ralentit votre activité. Spécialiste du support technique et helpdesk basé à Angré Star 14, Abidjan, Entreprise informatique assure une assistance réactive et sur-mesure pour les PME, PMI et grands comptes en Côte d'Ivoire.",
    contentIntro: "Notre centre de services informatique (Helpdesk externalisé) s'appuie sur des outils de ticketing certifiés ITIL et des techniciens hautement qualifiés pour résoudre vos incidents le plus rapidement possible — que vos équipes soient au bureau, en télétravail ou sur plusieurs sites.",
    features: [
      "Guichet unique d'assistance (SPOC) — un point de contact centralisé pour signaler tout incident, sans avoir à identifier vous-même le bon interlocuteur technique.",
      "Télémaintenance sécurisée — prise en main à distance pour résoudre rapidement les incidents logiciels, sans déplacement ni perte de temps.",
      "Support sur site (On-site support) — intervention rapide de nos techniciens directement dans vos locaux pour les incidents matériels ou complexes.",
      "Organisation structurée en niveaux (N1, N2, N3) — chaque incident est traité par le niveau d'expertise adapté à sa complexité, du diagnostic initial jusqu'à la résolution des cas les plus techniques."
    ],
    faq: [
      {
        q: "Qu'est-ce qu'un helpdesk informatique ?",
        a: "Un helpdesk (ou centre de support informatique) est un service dédié à la réception, au suivi et à la résolution des incidents et demandes techniques des utilisateurs, via un point de contact unique et des outils de ticketing structurés."
      },
      {
        q: "Quelle est la différence entre support N1, N2 et N3 ?",
        a: "Le support N1 assure le premier accueil et le diagnostic initial des incidents courants. Le support N2 traite les problèmes plus techniques nécessitant une expertise approfondie. Le support N3 intervient sur les cas les plus complexes, souvent liés à l'infrastructure ou aux systèmes critiques."
      },
      {
        q: "Le support est-il disponible à distance et sur site ?",
        a: "Oui. La majorité des incidents logiciels sont résolus par télémaintenance sécurisée. Pour les incidents matériels ou les situations plus complexes, nos techniciens interviennent directement sur site à Abidjan."
      },
      {
        q: "Qu'est-ce que le SPOC (Single Point of Contact) ?",
        a: "Le SPOC est un guichet unique d'assistance : vos collaborateurs contactent toujours le même point d'entrée pour signaler un incident, sans avoir à identifier eux-mêmes le bon service technique."
      },
      {
        q: "Quel est le délai de prise en charge d'un incident ?",
        a: "Le délai de prise en charge dépend du niveau de criticité de l'incident et du contrat souscrit. Entreprise informatique définit des engagements de niveau de service (SLA) clairs pour chaque client."
      }
    ]
  },
  { 
    label: "Maintenance & Dépannage", 
    pageTitle: "Maintenance Informatique à Angré Star 14, Abidjan : Entretien Préventif",
    href: "/services/maintenance-informatique", 
    icon: Wrench, 
    desc: "Entretien préventif et dépannage matériel sur site.", 
    image: "https://images.unsplash.com/photo-1588508065123-287b28e013da?auto=format&fit=crop&w=800&q=80", 
    alt: "maintenance informatique abidjan",
    seoTitle: "Maintenance Informatique Abidjan | Entreprises & PME",
    seoDesc: "Maintenance informatique préventive et curative pour entreprises à Abidjan : PC, serveurs, réseau. Évitez la panne avant qu'elle n'arrive. Devis gratuit !",
    longDesc: "Dans un environnement professionnel exigeant, la défaillance d'un serveur ou la panne d'un ordinateur peut paralyser l'ensemble de votre activité en quelques minutes. Spécialiste de la maintenance informatique basé à Angré Star 14, Abidjan, Entreprise informatique assure la pérennité et la disponibilité de vos équipements.",
    contentIntro: "Nos techniciens mobiles interviennent directement dans vos locaux à Abidjan et partout en Côte d'Ivoire pour entretenir votre parc matériel et résoudre vos urgences techniques, avant qu'une simple usure ne se transforme en panne critique.",
    features: [
      "Maintenance préventive — dépoussiérage, vérification de l'état des disques et des composants, pour anticiper l'usure avant qu'elle ne cause une panne.",
      "Maintenance curative — remplacement rapide des composants défectueux, pour limiter au maximum le temps d'immobilisation de vos équipements.",
      "Mises à jour critiques (Patch Management) — application régulière des correctifs de sécurité et de performance, ainsi que contrôle de l'état de vos onduleurs.",
      "Matériel de prêt — mise à disposition d'équipements de remplacement en cas d'immobilisation, pour que vos équipes restent opérationnelles pendant la réparation."
    ],
    faq: [
      {
        q: "Qu'est-ce que la maintenance préventive informatique ?",
        a: "La maintenance préventive regroupe l'ensemble des opérations réalisées régulièrement — dépoussiérage, vérification des disques, contrôle des composants — pour anticiper l'usure du matériel avant qu'elle ne provoque une panne."
      },
      {
        q: "Quelle est la différence entre maintenance préventive et maintenance curative ?",
        a: "La maintenance préventive vise à éviter les pannes par un entretien régulier. La maintenance curative intervient après coup, pour diagnostiquer et réparer un équipement déjà défaillant, en remplaçant les composants concernés."
      },
      {
        q: "Qu'est-ce que le Patch Management ?",
        a: "Le Patch Management est l'application régulière et contrôlée des mises à jour de sécurité et de performance sur vos systèmes, afin de corriger les vulnérabilités connues avant qu'elles ne soient exploitées."
      },
      {
        q: "Que se passe-t-il si mon matériel doit être immobilisé pour réparation ?",
        a: "Entreprise informatique met à disposition du matériel de prêt le temps de l'immobilisation, afin que vos collaborateurs puissent continuer à travailler sans interruption."
      },
      {
        q: "À quelle fréquence faut-il entretenir son parc informatique ?",
        a: "La fréquence recommandée dépend de l'intensité d'utilisation et de l'environnement (poussière, climatisation, âge du matériel). Un contrat de maintenance préventive permet de définir un calendrier d'interventions adapté à votre parc."
      }
    ]
  },
  { 
    label: "Réseaux & Infrastructure",
    pageTitle: "Réseaux & Infrastructure Informatique à Angré Star 14, Abidjan",
    href: "/services/reseaux-infrastructure", 
    icon: Server, 
    desc: "Déploiement et sécurisation de votre architecture réseau.", 
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80", 
    alt: "installation reseau entreprise cote d'ivoire",
    seoTitle: "Réseau Informatique Entreprise Abidjan : Câblage & Wi-Fi",
    seoDesc: "Réseau informatique d'entreprise à Abidjan : câblage, Wi-Fi pro, switches et sécurité réseau. Une architecture fiable et évolutive. Devis gratuit !",
    longDesc: "La solidité et la rapidité de vos connexions sont les fondations mêmes de la transformation digitale de votre entreprise. Spécialiste des réseaux et infrastructures informatiques basé à Angré Star 14, Abidjan, Entreprise informatique conçoit, déploie et administre des architectures technologiques agiles, évolutives et sécurisées.",
    contentIntro: "Nous concevons, câblons et sécurisons vos installations réseau (fibre optique, RJ45) depuis la baie de brassage jusqu'aux postes de travail, en garantissant des performances optimales et une infrastructure prête à évoluer avec vos besoins.",
    features: [
      "Ingénierie & déploiement de câblage structuré — installation en catégorie 6A (cuivre) ou fibre optique, pour des débits stables et durables.",
      "Configuration d'équipements actifs — paramétrage de switches et routeurs professionnels (Cisco, Fortinet) pour un réseau performant et administrable.",
      "Wi-Fi professionnel haute densité — couverture fiable même en environnement à forte affluence, avec réseaux invités séparés du réseau interne pour plus de sécurité.",
      "Sécurité périmétrique et VPN — protection des accès à votre réseau et interconnexion sécurisée de vos différents sites par VPN."
    ],
    faq: [
      {
        q: "Qu'est-ce que le câblage structuré en entreprise ?",
        a: "Le câblage structuré est une installation réseau standardisée (baie de brassage, chemins de câbles, prises RJ45 ou fibre) permettant de connecter durablement tous les postes, imprimantes et équipements d'un bâtiment à l'infrastructure réseau, avec une organisation claire et évolutive."
      },
      {
        q: "Quelle est la différence entre le câblage catégorie 6A et la fibre optique ?",
        a: "Le câblage cuivre catégorie 6A convient à la majorité des usages bureautiques, avec de bons débits sur des distances courtes à moyennes. La fibre optique offre des débits plus élevés, une meilleure résistance aux interférences et convient mieux aux longues distances ou aux besoins de bande passante importants (data centers, interconnexion de bâtiments)."
      },
      {
        q: "Pourquoi séparer le réseau Wi-Fi invité du réseau professionnel ?",
        a: "Séparer les réseaux Wi-Fi invité et interne évite qu'un visiteur ou un appareil non maîtrisé n'accède aux ressources sensibles de l'entreprise (serveurs, postes, documents), réduisant considérablement les risques de sécurité."
      },
      {
        q: "Qu'est-ce qu'un VPN site-à-site et à quoi sert-il ?",
        a: "Un VPN site-à-site crée un tunnel chiffré entre plusieurs sites d'une même entreprise, permettant à leurs réseaux de communiquer comme s'ils étaient physiquement connectés, tout en garantissant la confidentialité des échanges."
      },
      {
        q: "Comment sécuriser le réseau d'une entreprise contre les intrusions ?",
        a: "La sécurisation d'un réseau d'entreprise repose sur plusieurs couches : pare-feu périmétrique, segmentation des réseaux (invité/interne), VPN pour les accès distants, mises à jour régulières des équipements actifs, et supervision continue des flux."
      }
    ]
  },
  { 
    label: "Cybersécurité", 
    pageTitle: "Cybersécurité à Angré Star 14, Abidjan | Protection Ransomware",
    href: "/services/cybersecurite", 
    icon: Shield, 
    desc: "Protection avancée contre les ransomwares et fuites de données.", 
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80", 
    alt: "cybersecurite pme abidjan",
    seoTitle: "Cybersécurité Abidjan | Audit de Sécurité Gratuit PME",
    seoDesc: "Protégez votre entreprise à Abidjan des ransomwares et du piratage : pare-feu, EDR, pentest et conformité ARTCI. Demandez votre audit de sécurité gratuit !",
    longDesc: "À l'ère de la numérisation accélérée en Côte d'Ivoire, les cybermenaces sont une réalité quotidienne. Spécialiste de la cybersécurité basé à Angré Star 14, Abidjan, Entreprise informatique déploie des stratégies de défense proactives pour protéger les PME contre le piratage informatique, les ransomwares et le vol d'informations.",
    contentIntro: "Nous combinons pare-feu de nouvelle génération, antivirus EDR et mise en conformité avec les exigences de l'ARTCI pour sécuriser l'ensemble de votre écosystème informatique face aux menaces les plus avancées, y compris les attaques par ransomware.",
    features: [
      "Audit de sécurité et tests d'intrusion (Pentest) — identification concrète de vos vulnérabilités avant qu'un attaquant ne les exploite.",
      "Protection active contre les ransomwares (EDR / XDR) — détection et blocage des comportements malveillants sur vos postes et serveurs, en temps réel.",
      "Pare-feu de nouvelle génération (NGFW) — filtrage avancé du trafic entrant et sortant pour bloquer les menaces avant qu'elles n'atteignent votre réseau.",
      "Sensibilisation des collaborateurs — formation de vos équipes à la détection du phishing et aux bonnes pratiques, pour réduire le risque humain, première cause de compromission."
    ],
    faq: [
      {
        q: "Qu'est-ce qu'un ransomware et comment s'en protéger ?",
        a: "Un ransomware est un logiciel malveillant qui chiffre les données d'une entreprise et exige une rançon pour les débloquer. On s'en protège par une combinaison de pare-feu, d'EDR, de sauvegardes régulières externalisées et de sensibilisation des collaborateurs, qui restent la première porte d'entrée des attaques."
      },
      {
        q: "Qu'est-ce qu'un test d'intrusion (pentest) ?",
        a: "Un pentest est un audit offensif au cours duquel des experts en sécurité simulent une véritable cyberattaque contre votre système d'information, afin d'identifier les failles exploitables avant qu'un attaquant réel ne le fasse."
      },
      {
        q: "Quelle est la différence entre EDR et XDR ?",
        a: "L'EDR (Endpoint Detection & Response) surveille et protège les postes et serveurs individuellement. Le XDR (Extended Detection & Response) élargit cette surveillance à l'ensemble de l'écosystème — réseau, cloud, messagerie — pour une détection plus globale des menaces."
      },
      {
        q: "Qu'est-ce que la mise en conformité ARTCI ?",
        a: "L'ARTCI (Autorité de Régulation des Télécommunications/TIC de Côte d'Ivoire) encadre notamment la protection des données personnelles et la cybersécurité en Côte d'Ivoire. Se mettre en conformité implique d'adapter ses pratiques de sécurité et de gestion des données aux exigences réglementaires en vigueur."
      },
      {
        q: "Pourquoi sensibiliser ses collaborateurs à la cybersécurité ?",
        a: "La majorité des cyberattaques réussies commencent par une erreur humaine (clic sur un lien de phishing, mot de passe faible). Former régulièrement les collaborateurs réduit considérablement la surface d'attaque de l'entreprise."
      }
    ]
  },
  { 
    label: "Cloud & Microsoft 365", 
    pageTitle: "Cloud & Microsoft 365 à Angré Star 14, Abidjan : Migration",
    href: "/services/cloud-microsoft-365", 
    icon: Cloud, 
    desc: "Migration fluide et gestion de vos environnements cloud.", 
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80", 
    alt: "migration cloud entreprise abidjan",
    seoTitle: "Microsoft 365 Abidjan : Licences Office, Migration Cloud",
    seoDesc: "Licences Microsoft 365 (ex-Office 365) et migration cloud pour entreprises à Abidjan : Exchange, Teams, SharePoint. Demandez votre devis immédiat !",
    longDesc: "À l'ère du travail hybride et de la mobilité, la flexibilité et l'accessibilité de vos outils de travail sont des facteurs clés de succès. Spécialiste de la migration Cloud et Microsoft 365 basé à Angré Star 14, Abidjan, Entreprise informatique simplifie et sécurise votre transition numérique.",
    contentIntro: "Boostez la productivité et la mobilité de vos équipes. Nous gérons de bout en bout la migration de votre messagerie vers Exchange Online, la configuration de Teams et de SharePoint, ainsi que la sécurisation des accès de vos collaborateurs, où qu'ils travaillent.",
    features: [
      "Migration fluide vers Exchange Online et Microsoft 365 — bascule de votre messagerie et de vos données sans interruption d'activité pour vos équipes.",
      "Collaboration unifiée — déploiement et configuration de Teams, SharePoint et OneDrive pour un travail d'équipe fluide, centralisé et accessible partout.",
      "Sécurisation avancée avec l'authentification forte (MFA) — protection de vos comptes contre les tentatives de piratage, même en cas de mot de passe compromis.",
      "Hébergement de serveurs dans le Cloud (Microsoft Azure) — infrastructure évolutive, sans investissement matériel lourd, avec une disponibilité optimale."
    ],
    faq: [
      {
        q: "Qu'est-ce que la migration vers Microsoft 365 / Exchange Online ?",
        a: "La migration vers Microsoft 365 consiste à transférer votre messagerie, vos documents et vos outils collaboratifs vers l'environnement cloud de Microsoft, permettant à vos équipes d'y accéder de façon sécurisée depuis n'importe quel appareil connecté."
      },
      {
        q: "Quelle est la différence entre Teams, SharePoint et OneDrive ?",
        a: "Teams centralise la communication (chat, visioconférence, collaboration d'équipe). SharePoint sert à structurer et partager des documents au niveau de l'organisation ou d'un service. OneDrive est l'espace de stockage cloud individuel de chaque utilisateur pour ses fichiers personnels professionnels."
      },
      {
        q: "Qu'est-ce que l'authentification multifacteur (MFA) et pourquoi l'activer ?",
        a: "Le MFA exige une seconde preuve d'identité (code envoyé sur mobile, application d'authentification) en plus du mot de passe pour se connecter. Il réduit drastiquement le risque de piratage de compte, même si le mot de passe est compromis."
      },
      {
        q: "Qu'est-ce que Microsoft Azure et à quoi sert l'hébergement cloud ?",
        a: "Microsoft Azure est la plateforme cloud de Microsoft permettant d'héberger des serveurs, applications et données sans infrastructure physique à gérer en interne, avec une capacité qui s'ajuste selon vos besoins réels."
      },
      {
        q: "Combien de temps dure une migration vers Microsoft 365 ?",
        a: "La durée dépend du volume de données, du nombre d'utilisateurs et de la complexité de l'environnement existant. Un audit préalable permet d'établir un calendrier de migration précis, généralement planifié pour minimiser l'impact sur l'activité."
      }
    ]
  },
  {
    label: "Téléphonie IP (VoIP)",
    pageTitle: "Téléphonie IP (VoIP) à Angré Star 14, Abidjan : Communication Unifiée",
    href: "/services/telephonie-ip",
    icon: PhoneCall,
    desc: "Solutions de communication unifiée et standards téléphoniques virtuels.",
    image: "https://images.unsplash.com/photo-1596526131083-e8c633c948d2?auto=format&fit=crop&w=800&q=80",
    alt: "telephonie ip voip abidjan",
    seoTitle: "Téléphonie IP Abidjan | Standard VoIP, Devis Gratuit 24h",
    seoDesc: "Téléphonie IP pour entreprises à Abidjan : standard VoIP, postes IP et mobilité pour réduire vos factures télécoms. Installation rapide. Devis 24h !",
    longDesc: "Modernisez les communications de votre entreprise avec nos solutions de téléphonie IP (VoIP) à Abidjan. Entreprise informatique, basée à Angré Star 14, vous aide à réduire drastiquement vos coûts de communication tout en bénéficiant de fonctionnalités avancées.",
    contentIntro: "Des communications modernes, évolutives et économiques. Nous déployons des standards téléphoniques virtuels (IPBX / Cloud PBX) pour simplifier les communications de vos équipes, qu'elles travaillent en présentiel, en télétravail ou sur plusieurs sites.",
    features: [
      "Standard téléphonique virtuel (IPBX / Cloud PBX) — un système téléphonique moderne, hébergé et administrable sans investissement matériel lourd.",
      "Réduction drastique des coûts de communication — fin des lignes fixes coûteuses, appels inter-sites gratuits et tarifs optimisés sur les communications sortantes.",
      "Intégration avec vos outils métiers (CRM, ERP) — couplage téléphonie-informatique pour identifier vos appelants et centraliser l'historique des échanges.",
      "Mobilité accrue — vos collaborateurs restent joignables sur leur poste professionnel où qu'ils soient, grâce au télétravail et aux renvois d'appels intelligents."
    ],
    faq: [
      {
        q: "Qu'est-ce que la téléphonie IP (VoIP) ?",
        a: "La téléphonie IP (Voice over IP) permet de passer des appels téléphoniques en utilisant le réseau internet plutôt que les lignes téléphoniques traditionnelles, réduisant les coûts et ajoutant des fonctionnalités avancées (renvois intelligents, messagerie unifiée, intégration logicielle)."
      },
      {
        q: "Quelle est la différence entre IPBX et Cloud PBX ?",
        a: "Un IPBX est un standard téléphonique virtuel qui peut être hébergé sur un serveur local ou dans le cloud. Le Cloud PBX désigne spécifiquement un standard entièrement hébergé chez un fournisseur cloud, sans matériel à gérer en interne, avec une maintenance et des mises à jour prises en charge à distance."
      },
      {
        q: "La téléphonie IP fonctionne-t-elle en cas de coupure internet ?",
        a: "La téléphonie IP dépend de la connexion internet. C'est pourquoi une connexion de secours (4G/5G ou double opérateur) est recommandée pour les entreprises qui ne peuvent tolérer aucune interruption de leurs communications."
      },
      {
        q: "Combien peut-on économiser en passant à la VoIP ?",
        a: "Les économies varient selon le volume d'appels et l'infrastructure existante, mais elles proviennent principalement de la suppression des lignes fixes traditionnelles, des appels gratuits entre sites et de tarifs sortants optimisés. Un audit permet d'estimer précisément le gain pour votre entreprise."
      },
      {
        q: "Peut-on intégrer la téléphonie IP avec un CRM ou un ERP ?",
        a: "Oui. La téléphonie IP peut être couplée à vos outils métiers pour afficher automatiquement la fiche client lors d'un appel entrant, enregistrer l'historique des échanges et déclencher des actions automatisées dans votre CRM ou ERP."
      }
    ]
  },
  {
    label: "Développement Web & Logiciel",
    pageTitle: "Développement Logiciel et Web sur-mesure à Angré Star 14, Abidjan",
    href: "/services/developpement-logiciel-web",
    icon: Code,
    desc: "Création d'applications sur-mesure et sites web performants.",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
    alt: "developpement web logiciel abidjan",
    seoTitle: "Création Site Web & Logiciel Sur-Mesure Abidjan | Devis",
    seoDesc: "Création de sites web, d'applications et de logiciels sur-mesure pour entreprises à Abidjan. De l'idée au lancement, on s'occupe de tout. Devis gratuit !",
    longDesc: "Nous concevons et développons des solutions logicielles et des applications web sur-mesure à Abidjan pour digitaliser vos processus métiers, avec des technologies performantes et hautement sécurisées, adaptées à votre réalité opérationnelle.",
    contentIntro: "De l'idée à l'outil métier parfaitement adapté. De la création de sites web vitrines au développement d'applications métiers complexes, notre équipe de développeurs conçoit des solutions robustes, parfaitement alignées avec votre cahier des charges et vos objectifs business.",
    features: [
      "Développement d'applications web et mobiles (iOS/Android) — des solutions accessibles à vos équipes et à vos clients, sur ordinateur comme sur smartphone.",
      "Création de sites vitrines et portails e-commerce — une présence en ligne professionnelle, rapide et optimisée pour convertir vos visiteurs en clients.",
      "Conception d'outils métiers et tableaux de bord sur-mesure — des interfaces pensées pour vos processus réels, pas pour un usage générique.",
      "Maintenance applicative (TMA) évolutive et corrective — un suivi dans la durée pour faire évoluer votre outil et corriger rapidement tout incident."
    ],
    faq: [
      {
        q: "Qu'est-ce qu'un développement logiciel sur-mesure et pourquoi le choisir plutôt qu'une solution standard ?",
        a: "Un développement sur-mesure conçoit un outil entièrement adapté à vos processus métiers spécifiques, contrairement à un logiciel standard qui impose ses propres règles de fonctionnement. Il est recommandé lorsque vos besoins ne peuvent pas être correctement couverts par une solution existante sur le marché."
      },
      {
        q: "Quelle est la différence entre un site vitrine et une application web métier ?",
        a: "Un site vitrine présente votre entreprise et vos services à des visiteurs externes. Une application web métier est un outil interne ou orienté client permettant de gérer des processus (commandes, stocks, suivi client) avec des fonctionnalités interactives et souvent des accès sécurisés par utilisateur."
      },
      {
        q: "Qu'est-ce que la TMA (Tierce Maintenance Applicative) ?",
        a: "La TMA est un contrat de suivi dans la durée d'une application déjà développée : correction des bugs, mises à jour de sécurité, et évolutions fonctionnelles à mesure que vos besoins changent."
      },
      {
        q: "Combien de temps faut-il pour développer une application web ou mobile sur-mesure ?",
        a: "La durée dépend de la complexité fonctionnelle du projet, du nombre d'intégrations nécessaires (paiement, CRM, ERP) et du périmètre défini au cahier des charges. Un cadrage initial permet d'établir un calendrier de développement précis."
      },
      {
        q: "Quelles technologies utilisez-vous pour le développement web et mobile ?",
        a: "Le choix technologique dépend des besoins du projet (performance, évolutivité, budget). Entreprise informatique sélectionne les technologies les plus adaptées à chaque projet plutôt qu'une solution unique appliquée systématiquement."
      }
    ]
  },
  {
    label: "IA et Data",
    pageTitle: "Intelligence Artificielle (IA) et Data Analytics à Angré Star 14, Abidjan",
    href: "/services/ia-et-data",
    icon: Brain,
    desc: "Exploitation de vos données et intégration de l'Intelligence Artificielle.",
    image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=800&q=80",
    alt: "intelligence artificielle data abidjan",
    seoTitle: "IA pour Entreprise Abidjan : Chatbot, Automatisation, BI",
    seoDesc: "Intelligence artificielle et data pour entreprises à Abidjan : chatbots, automatisation et Business Intelligence. Gagnez du temps. Audit gratuit !",
    longDesc: "Transformez vos données en un véritable levier de croissance stratégique. Spécialiste de l'intelligence artificielle et du data analytics basé à Angré Star 14, Abidjan, Entreprise informatique accompagne les entreprises ivoiriennes dans l'intégration de solutions d'IA et l'analyse de données.",
    contentIntro: "Démarquez-vous de la concurrence en exploitant réellement le potentiel de vos informations. Nous intégrons des algorithmes d'IA et des tableaux de bord interactifs pour automatiser vos tâches les plus chronophages et libérer du temps pour vos équipes.",
    features: [
      "Création de tableaux de bord interactifs (Business Intelligence) — visualisez vos indicateurs clés en temps réel pour piloter votre activité avec des données fiables, pas des impressions.",
      "Automatisation des processus métiers par l'IA — réduction du temps passé sur des tâches répétitives (saisie, tri, classification) grâce à des algorithmes adaptés à votre activité.",
      "Analyse prédictive et modélisation de données (Data Science) — anticipez les tendances de votre activité (ventes, stocks, comportement client) plutôt que de simplement constater le passé.",
      "Intégration d'assistants virtuels intelligents (Chatbots, NLP) — automatisez une partie de votre relation client ou de votre support interne avec des assistants capables de comprendre le langage naturel."
    ],
    faq: [
      {
        q: "Qu'est-ce que la Business Intelligence (BI) et à quoi sert-elle ?",
        a: "La Business Intelligence regroupe les outils et méthodes permettant de collecter, structurer et visualiser les données d'une entreprise sous forme de tableaux de bord, pour faciliter le suivi de la performance et la prise de décision."
      },
      {
        q: "Quelle est la différence entre analyse descriptive et analyse prédictive ?",
        a: "L'analyse descriptive explique ce qui s'est passé (ventes du mois dernier, taux de rétention). L'analyse prédictive utilise ces données historiques pour anticiper des tendances futures (prévision de la demande, risque de churn client) grâce à des modèles statistiques ou de machine learning."
      },
      {
        q: "Qu'est-ce qu'un chatbot basé sur le NLP et comment peut-il aider mon entreprise ?",
        a: "Un chatbot NLP (Natural Language Processing) comprend et répond au langage naturel écrit par un utilisateur. Il peut automatiser une partie du support client, qualifier des demandes entrantes ou répondre aux questions fréquentes, 24h/24, sans intervention humaine systématique."
      },
      {
        q: "Quelles données sont nécessaires pour démarrer un projet d'IA ?",
        a: "La nature des données dépend de l'objectif visé (ventes, RH, production, relation client). Un premier audit permet d'évaluer la qualité et la disponibilité des données existantes, et d'identifier si une collecte complémentaire est nécessaire avant de lancer un projet d'IA fiable."
      },
      {
        q: "L'intelligence artificielle est-elle accessible aux PME en Côte d'Ivoire ?",
        a: "Oui. Les solutions d'IA et de Business Intelligence sont aujourd'hui modulables et peuvent être déployées progressivement, à l'échelle d'une PME, sans nécessiter les budgets ou les équipes data d'un grand groupe."
      }
    ]
  },
  {
    label: "DevSecOps & Automatisation",
    pageTitle: "DevSecOps & Automatisation de vos Infrastructures à Angré Star 14, Abidjan",
    href: "/services/devsecops-automatisation",
    icon: RefreshCw,
    desc: "Accélération de vos déploiements logiciels avec sécurité intégrée.",
    image: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?auto=format&fit=crop&w=800&q=80",
    alt: "devsecops automatisation cote d'ivoire",
    seoTitle: "DevOps & DevSecOps Abidjan : CI/CD, Docker, Kubernetes",
    seoDesc: "Pipelines CI/CD, Docker et Kubernetes sécurisés pour les équipes tech à Abidjan, Côte d'Ivoire. Déployez vite et sans risque. Demandez votre devis !",
    longDesc: "Intégrez la sécurité au cœur même de vos cycles de développement. Spécialiste du DevSecOps et de l'automatisation d'infrastructures à Abidjan, Entreprise informatique automatise le déploiement de vos infrastructures et applications tout en garantissant des standards de cybersécurité stricts.",
    contentIntro: "Nos ingénieurs DevSecOps mettent en place des pipelines d'intégration et de déploiement continus (CI/CD) sécurisés, pour accélérer grandement votre Time-to-Market tout en réduisant les risques liés à des déploiements manuels.",
    features: [
      "Mise en place de pipelines CI/CD sécurisés — automatisation des tests, de la construction et du déploiement de vos applications, avec des contrôles de sécurité intégrés à chaque étape.",
      "Infrastructure as Code (IaC) avec Terraform / Ansible — vos infrastructures sont décrites, versionnées et reproductibles, réduisant les erreurs de configuration manuelle.",
      "Tests de sécurité et de vulnérabilités automatisés — détection des failles avant la mise en production, plutôt qu'après un incident.",
      "Conteneurisation et orchestration (Docker, Kubernetes) — des applications packagées et déployées de façon cohérente sur tous vos environnements, avec une meilleure résilience et une meilleure scalabilité."
    ],
    faq: [
      {
        q: "Qu'est-ce que le DevSecOps et en quoi diffère-t-il du DevOps classique ?",
        a: "Le DevOps vise à automatiser et fluidifier le cycle de développement et de déploiement logiciel. Le DevSecOps intègre en plus la sécurité comme une étape à part entière du processus, dès la conception, plutôt que de la traiter uniquement en fin de chaîne."
      },
      {
        q: "Qu'est-ce qu'un pipeline CI/CD et pourquoi le sécuriser ?",
        a: "Un pipeline CI/CD (intégration continue / déploiement continu) automatise les étapes de test, de construction et de mise en production d'une application. Le sécuriser permet de détecter des vulnérabilités ou du code à risque avant qu'ils n'atteignent l'environnement de production."
      },
      {
        q: "Qu'est-ce que l'Infrastructure as Code (IaC) ?",
        a: "L'Infrastructure as Code consiste à décrire son infrastructure informatique (serveurs, réseaux, configurations) sous forme de fichiers de code versionnés, plutôt que de la configurer manuellement. Cela rend l'infrastructure reproductible, traçable et moins sujette aux erreurs humaines."
      },
      {
        q: "Quelle est la différence entre Docker et Kubernetes ?",
        a: "Docker permet de packager une application avec toutes ses dépendances dans un conteneur portable. Kubernetes orchestre ces conteneurs à grande échelle — démarrage, mise à l'échelle automatique, résilience en cas de panne — sur un ensemble de serveurs."
      },
      {
        q: "Le DevSecOps est-il pertinent pour une PME ou seulement pour les grandes entreprises ?",
        a: "Le DevSecOps peut être adopté progressivement, même par une petite équipe technique. Les gains en fiabilité et en rapidité de déploiement sont souvent proportionnellement plus importantes pour une PME disposant de ressources techniques limitées."
      }
    ]
  },
  {
    label: "Sauvegarde & Plan de Secours",
    pageTitle: "Sauvegarde de Données et Plan de Continuité d'Activité (PCA) à Angré Star 14, Abidjan",
    href: "/services/sauvegarde-plan-secours",
    icon: Database,
    desc: "Protection de vos données critiques et continuité d'activité.",
    image: "https://images.unsplash.com/photo-1600267175161-cfaa711b4a81?auto=format&fit=crop&w=800&q=80",
    alt: "sauvegarde plan de reprise activite abidjan",
    seoTitle: "Plan de Reprise d'Activité (PRA/PCA) Abidjan | Audit Gratuit",
    seoDesc: "Sauvegardes externalisées et plan de reprise d'activité (PRA/PCA) pour PME à Abidjan. Ne perdez plus jamais une donnée. Audit gratuit !",
    longDesc: "Anticipez les sinistres physiques et les cyberattaques (ransomwares) en mettant en place une stratégie de sauvegarde de données à Abidjan robuste. Entreprise informatique conçoit des Plans de Reprise d'Activité (PRA) et de Continuité d'Activité (PCA) fiables.",
    contentIntro: "Un incendie, un vol, une panne matérielle ou un ransomware peuvent détruire en quelques minutes des années de travail. Nous implémentons des solutions de sauvegarde externalisées, immuables et résilientes pour garantir la survie de votre patrimoine informationnel.",
    features: [
      "Sauvegardes externalisées et immuables (Local/Cloud) — vos données sont dupliquées hors de vos locaux et protégées contre toute modification ou suppression, même en cas de ransomware.",
      "Conception de Plan de Reprise d'Activité (PRA) sur-mesure — une feuille de route claire pour remettre vos systèmes en service rapidement après un sinistre.",
      "Tests de restauration réguliers et documentés — une sauvegarde n'a de valeur que si elle est réellement restaurable : nous le vérifions régulièrement, pas seulement en théorie.",
      "RTO/RPO optimisés — des objectifs de délai et de perte de données maximale définis et tenus, adaptés à la criticité réelle de chacun de vos systèmes."
    ],
    faq: [
      {
        q: "Quelle est la différence entre PRA et PCA ?",
        a: "Le PRA (Plan de Reprise d'Activité) définit comment restaurer vos systèmes informatiques après un sinistre. Le PCA (Plan de Continuité d'Activité) est plus large : il couvre l'ensemble de l'organisation, pas seulement l'informatique, pour maintenir l'activité de l'entreprise pendant et après une crise."
      },
      {
        q: "Qu'est-ce qu'une sauvegarde immuable et pourquoi est-elle importante contre les ransomwares ?",
        a: "Une sauvegarde immuable ne peut être ni modifiée ni supprimée pendant une période définie, même par un administrateur ou un logiciel malveillant. C'est une protection essentielle contre les ransomwares, qui ciblent souvent en priorité les sauvegardes pour empêcher toute restauration."
      },
      {
        q: "Que signifient RTO et RPO ?",
        a: "Le RTO (Recovery Time Objective) est le délai maximal acceptable pour remettre un système en service après un incident. Le RPO (Recovery Point Objective) est la quantité maximale de données que l'entreprise accepte de perdre, mesurée en temps depuis la dernière sauvegarde valide."
      },
      {
        q: "À quelle fréquence faut-il tester la restauration de ses sauvegardes ?",
        a: "Une sauvegarde jamais testée présente un risque réel : elle peut s'avérer incomplète ou corrompue le jour où elle est nécessaire. Un test de restauration régulier, documenté, permet de garantir que la sauvegarde fonctionnera réellement en situation de crise."
      },
      {
        q: "Une sauvegarde locale suffit-elle, ou faut-il une sauvegarde externalisée ?",
        a: "Une sauvegarde uniquement locale reste vulnérable aux sinistres physiques (incendie, vol, dégât des eaux) touchant le site lui-même. Une stratégie robuste combine généralement une copie locale pour une restauration rapide et une copie externalisée (cloud ou site distant) pour la résilience face aux sinistres majeurs."
      }
    ]
  },
  {
    label: "Matériel Informatique",
    pageTitle: "Installation et Renouvellement de Matériel Informatique à Angré Star 14, Abidjan",
    href: "/services/materiel-informatique",
    icon: HardDrive,
    desc: "Fourniture, installation et renouvellement de votre parc informatique.",
    image: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=800&q=80",
    alt: "materiel informatique installation abidjan",
    seoTitle: "Matériel Informatique Abidjan : PC, Serveurs | Meilleur Prix",
    seoDesc: "Vente d'ordinateurs, serveurs et onduleurs pour entreprises à Abidjan au meilleur prix. Leasing possible. Demandez votre devis gratuit dès maintenant !",
    longDesc: "De l'achat à l'installation, nous gérons le cycle de vie complet de votre matériel informatique à Abidjan. Entreprise informatique conseille les entreprises dans le choix d'équipements performants, adaptés à leurs besoins réels et à leur croissance future.",
    contentIntro: "Un parc informatique obsolète ralentit la productivité de vos équipes, multiplie les pannes et complique la sécurité. Nous fournissons, configurons et installons tout type d'équipements informatiques issus des meilleurs constructeurs.",
    features: [
      "Fourniture de postes de travail, serveurs et onduleurs — des équipements sélectionnés selon vos usages réels, pas du matériel générique surdimensionné ou sous-dimensionné.",
      "Installation, configuration système et brassage sur site — vos équipements sont livrés prêts à l'emploi, correctement raccordés et configurés dès le premier jour.",
      "Gestion complète du cycle de vie et recyclage sécurisé — de l'acquisition jusqu'au retrait, avec un effacement sécurisé des données avant recyclage du matériel remplacé.",
      "Solutions d'optimisation financière (leasing et location évolutive) — étalez votre investissement et faites évoluer votre parc sans immobiliser votre trésorerie."
    ],
    faq: [
      {
        q: "Comment savoir si mon parc informatique doit être renouvelé ?",
        a: "Plusieurs signaux indiquent qu'un renouvellement devient nécessaire : pannes de plus en plus fréquentes, lenteurs qui ralentissent les équipes, incompatibilité avec des logiciels récents, ou fin de support des mises à jour de sécurité. Un audit du parc permet d'objectiver ces critères plutôt que de se fier à une impression."
      },
      {
        q: "Quelle est la différence entre l'achat et le leasing de matériel informatique ?",
        a: "L'achat implique un investissement initial plus lourd mais rend l'entreprise propriétaire immédiatement. Le leasing répartit le coût sur la durée, préserve la trésorerie, et facilite le renouvellement régulier du parc sans effort financier ponctuel important."
      },
      {
        q: "Que devient le matériel informatique remplacé ?",
        a: "Le matériel remplacé fait l'objet d'un effacement sécurisé des données avant recyclage ou reconditionnement, afin d'éviter tout risque de fuite d'informations liée à un ancien équipement."
      },
      {
        q: "Quels types d'équipements pouvez-vous fournir et installer ?",
        a: "Postes de travail, serveurs de calcul, onduleurs, équipements réseau et périphériques professionnels, sélectionnés parmi les meilleurs constructeurs selon les besoins réels de chaque poste ou service."
      },
      {
        q: "Pourquoi passer par un prestataire plutôt que d'acheter directement son matériel ?",
        a: "Un prestataire apporte un conseil neutre sur le dimensionnement réel des besoins, garantit une installation et une configuration correctes dès le départ, et assure la cohérence du matériel avec le reste de l'infrastructure existante (réseau, sécurité, sauvegarde)."
      }
    ]
  },
  {
    label: "Logiciels de gestion (ERP/CRM)",
    pageTitle: "Intégration ERP & CRM (Odoo, Dynamics) à Angré Star 14, Abidjan",
    href: "/services/integration-erp-crm-abidjan",
    icon: Briefcase,
    desc: "Intégration d'outils de gestion pour centraliser vos opérations.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    alt: "integration crm erp abidjan",
    seoTitle: "Intégrateur ERP Odoo CRM Abidjan | Formation Incluse",
    seoDesc: "Déploiement d'Odoo et de Microsoft Dynamics pour entreprises à Abidjan : ventes, stocks, comptabilité, CRM. Formation incluse. Devis sous 24h !",
    longDesc: "Structurez et professionnalisez l'organisation de votre entreprise avec des logiciels de gestion complètement intégrés. Spécialiste de l'intégration ERP et CRM basé à Angré Star 14, Abidjan, Entreprise informatique vous accompagne stratégiquement dans le choix, le paramétrage et le déploiement de votre solution.",
    contentIntro: "Centralisez vos informations et optimisez vos processus internes. Nous vous accompagnons de A à Z dans l'intégration de solutions logicielles adaptées à la réalité et aux spécificités de votre secteur d'activité — pas une solution générique plaquée sur vos processus.",
    features: [
      "Audit approfondi de vos processus métiers et cahier des charges — comprendre précisément votre fonctionnement avant de choisir ou paramétrer un outil, pour éviter les déploiements inadaptés.",
      "Intégration et paramétrage d'ERP et CRM (Odoo, Microsoft Dynamics...) — configuration de la solution la plus pertinente selon votre taille, votre secteur et votre budget.",
      "Formation personnalisée et conduite du changement — un outil n'apporte de valeur que s'il est réellement adopté par vos équipes ; nous accompagnons cette transition.",
      "Maintenance applicative, hébergement et support technique dédié — un accompagnement dans la durée, pas seulement au moment du déploiement."
    ],
    faq: [
      {
        q: "Quelle est la différence entre un CRM et un ERP ?",
        a: "Un CRM (Customer Relationship Management) centralise la gestion de la relation client : prospects, ventes, suivi commercial. Un ERP (Enterprise Resource Planning) couvre plus largement l'ensemble des processus de l'entreprise (comptabilité, stocks, achats, production, RH). Les deux peuvent être intégrés ensemble ou déployés séparément selon les besoins."
      },
      {
        q: "Comment choisir entre Odoo, Microsoft Dynamics et d'autres solutions ERP/CRM ?",
        a: "Le choix dépend de la taille de l'entreprise, du secteur d'activité, du budget et des intégrations déjà en place (notamment avec Microsoft 365). Un audit préalable des processus permet d'orienter vers la solution la mieux adaptée plutôt que vers la plus connue."
      },
      {
        q: "Qu'est-ce que la conduite du changement et pourquoi est-elle essentielle lors d'un déploiement ERP/CRM ?",
        a: "La conduite du changement regroupe les actions de formation, de communication et d'accompagnement des équipes pour favoriser l'adoption réelle d'un nouvel outil. C'est souvent le facteur qui détermine la réussite ou l'échec d'un projet ERP/CRM, davantage que l'outil lui-même."
      },
      {
        q: "Combien de temps dure un projet d'intégration ERP ou CRM ?",
        a: "La durée dépend de la complexité des processus à couvrir, du nombre de modules à paramétrer et du volume de données à migrer. Un cadrage initial via l'audit des processus métiers permet d'établir un calendrier de déploiement réaliste."
      },
      {
        q: "Un ERP ou un CRM peut-il s'adapter à un secteur d'activité spécifique ?",
        a: "Oui. La plupart des solutions ERP/CRM modernes, comme Odoo ou Microsoft Dynamics, disposent de modules et de paramétrages adaptables à des secteurs spécifiques (distribution, services, industrie), en complément d'éventuels développements sur-mesure si nécessaire."
      }
    ]
  },
  {
    label: "Consultant Marketing",
    pageTitle: "Consultant SEO, SEA & Référencement Local à Angré Star 14, Abidjan",
    href: "/services/consultant-seo-sea-referencement-local-abidjan",
    icon: Activity,
    desc: "Améliorez votre visibilité et votre positionnement sur les moteurs de recherche.",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
    alt: "consultant marketing seo sea geo abidjan",
    seoTitle: "Consultant SEO Abidjan : Référencement Google & Google Ads",
    seoDesc: "Soyez trouvé sur Google à Abidjan : référencement naturel, Google Ads et fiche Google Business pour PME ivoiriennes. Audit de visibilité gratuit !",
    longDesc: "En tant que consultant marketing et expert en acquisition digitale basé à Angré Star 14, Abidjan, Entreprise informatique aide les entreprises en Côte d'Ivoire à optimiser leur présence en ligne, attirer un trafic qualifié et générer plus de clients grâce au référencement SEO, SEA et Géo.",
    contentIntro: "Être présent sur Internet ne suffit plus ; il faut y être visible au bon moment, face aux bonnes recherches. Nous mettons en place des stratégies sur-mesure pour propulser votre site en haut des résultats de recherche et transformer cette visibilité en clients réels.",
    features: [
      "Optimisation SEO (référencement naturel sur Google) — un travail de fond sur votre contenu, votre technique et votre structure de site pour gagner en visibilité durablement, sans dépendre uniquement de la publicité.",
      "Campagnes publicitaires payantes ciblées (Google Ads / SEA) — une visibilité immédiate et mesurable auprès des personnes qui recherchent activement vos produits ou services.",
      "Référencement local et géo-localisé (Google Business Profile) — pour apparaître dans les recherches et sur la carte lorsque des clients potentiels cherchent vos services près d'eux à Abidjan.",
      "Analyse de trafic et conversion des visiteurs en clients — un site visible ne sert à rien s'il ne convertit pas ; nous analysons le comportement des visiteurs pour optimiser chaque étape du parcours."
    ],
    faq: [
      {
        q: "Quelle est la différence entre le SEO et le SEA ?",
        a: "Le SEO (référencement naturel) vise à améliorer durablement votre position dans les résultats de recherche organiques, sans payer Google directly, mais avec des résultats qui prennent du temps à se construire. Le SEA (référencement payant, Google Ads) permet d'apparaître immédiatement en tête des résultats, en payant pour chaque clic, avec des résultats qui s'arrêtent dès que le budget publicitaire s'arrête."
      },
      {
        q: "Qu'est-ce que le référencement local (Géo) et pourquoi est-il important pour une entreprise à Abidjan ?",
        a: "Le référencement local optimise votre visibilité pour les recherches géolocalisées (« près de moi », nom de quartier ou de ville), notamment via votre fiche Google Business Profile. Pour une entreprise qui reçoit des clients ou intervient sur un secteur géographique précis à Abidjan, c'est souvent le levier le plus rentable, car il cible des internautes déjà proches de la décision d'achat."
      },
      {
        q: "Combien de temps faut-il pour voir des résultats en SEO ?",
        a: "Le SEO produit généralement des résultats visibles après plusieurs mois de travail régulier (contenu, technique, netlinking), car Google doit progressivement réévaluer la pertinence et la fiabilité de votre site. C'est un investissement dans la durée, contrairement au SEA qui produit un effet immédiat mais temporaire."
      },
      {
        q: "Google Ads (SEA) est-il rentable pour une PME en Côte d'Ivoire ?",
        a: "La rentabilité dépend du secteur, de la concurrence sur les mots-clés visés et de la qualité du tunnel de conversion (site web, offre, suivi commercial). Bien ciblée, une campagne Google Ads permet de générer des prospects qualifiés rapidement, avec un budget ajustable selon les résultats observés."
      },
      {
        q: "Qu'est-z-est le GEO (référencement pour les assistants IA) ?",
        a: "Le GEO (Generative Engine Optimization) est une pratique récente visant à optimiser un contenu pour qu'il soit repris et cité par les assistants IA génératifs (ChatGPT, Gemini, Perplexity, Google AI Overviews), en complément du référencement classique sur Google. À ne pas confondre avec le référencement « Géo » local évoqué plus haut — les deux termes se prononcent de la même façon mais désignent des leviers différents."
      }
    ]
  },
  {
    label: "Starlink V4 & Mini",
    pageTitle: "Votre Connexion Internet par Starlink à Abidjan et Partout en Côte d'Ivoire",
    href: "/services/vente-installation-starlink-abidjan",
    icon: Zap,
    desc: "Vente, livraison et installation de kits Starlink Standard V4 et Mini.",
    image: "https://i.pinimg.com/236x/91/34/82/9134825319112d571cf420ab945d6735.jpg",
    alt: "vente et installation kit starlink abidjan cote d'ivoire",
    seoTitle: "Kit Starlink Abidjan : Vente & Installation | En Stock",
    seoDesc: "Kits Starlink V4 et Mini en stock à Abidjan. Installation pro (fixation, câblage, réglage) et mise en service rapide partout en Côte d'Ivoire. Commandez !",
    longDesc: "Vente, livraison et installation professionnelle de kits Starlink Standard V4 et Mini. Besoin d'un internet ultra-rapide, stable et sans coupures à Abidjan ou à l'intérieur du pays ? Entreprise informatique vous propose des solutions clés en main pour passer à la vitesse supérieure grâce au réseau de satellites SpaceX.",
    contentIntro: "Une mauvaise orientation ou un obstacle (arbre, mur, toit voisin) peut fortement dégrader votre connexion. Nos experts s'occupent de tout pour garantir un débit maximal, de l'étude d'obstruction jusqu'aux tests de performance.",
    features: [
      "Étude d'obstruction précise via les outils professionnels Starlink.",
      "Fixation robuste sur mât, toit ou façade avec étanchéité garantie.",
      "Câblage propre et sécurisé de l'extérieur vers l'intérieur.",
      "Configuration du Wi-Fi et tests de performance immédiats."
    ],
    sections: [
      {
        h2: "Nos Modèles Starlink Disponibles",
        bullets: [
          "Kit Starlink Standard V4 : la solution parfaite pour les maisons familiales, les bureaux et les commerces. Équipé du Wi-Fi 6 pour connecter des dizaines d'appareils simultanément.",
          "Kit Starlink Mini : l'internet ultra-portable qui tient dans un sac à dos. Idéal pour les professionnels en déplacement, les chantiers, les voyages et le camping."
        ]
      }
    ],
    faq: [
      {
        q: "Quel est le prix du matériel et de l'abonnement en Côte d'Ivoire ?",
        a: "Le prix officiel du matériel varie selon le modèle choisi (le kit Mini étant généralement plus accessible que le Standard V4). À cela s'ajoute l'abonnement mensuel résidentiel ou nomade de SpaceX. Passer par un prestataire local comme nous vous garantit d'obtenir un matériel disponible immédiatement à Abidjan, configuré et prêt à l'emploi."
      },
      {
        q: "Peut-on installer Starlink soi-même ?",
        a: "Oui, le kit est conçu pour être simple. Cependant, pour éviter les micro-coupures lors des appels vidéos ou du streaming, l'antenne ne doit avoir aucune obstruction vers le ciel. Une installation sur un mât surélevé ou sur le toit par un professionnel est fortement recommandée pour sécuriser le matériel contre les intempéries et le vent."
      },
      {
        q: "Est-ce que Starlink fonctionne pendant la saison des pluies ?",
        a: "Oui. Les technologies de SpaceX traversent les nuages épais. En cas de très forte tornade ou d'orage violent, une légère baisse de débit peut survenir durant quelques minutes, mais le signal ne se coupe pas comme avec les technologies hertziennes classiques."
      },
      {
        q: "Quel est le délai de livraison et d'installation avec votre service ?",
        a: "Nous disposons de stocks de kits Standard V4 et Mini directement à Abidjan. Nos techniciens peuvent intervenir chez vous ou dans vos locaux sous 24 à 48 heures après la validation de votre commande."
      },
      {
        q: "Comment se passe le paiement de l'abonnement mensuel ?",
        a: "L'abonnement se paie directement en ligne sur l'application Starlink liée à votre compte. Vous pouvez utiliser une carte bancaire internationale (Visa / Mastercard) ou les solutions de cartes virtuelles disponibles en Côte d'Ivoire."
      }
    ]
  },
  {
    label: "Vidéosurveillance",
    pageTitle: "Vidéosurveillance pour Entreprises à Angré Star 14, Abidjan",
    href: "/services/videosurveillance",
    icon: Camera,
    desc: "Installation et maintenance de systèmes de vidéosurveillance professionnels.",
    image: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=800&q=80",
    alt: "videosurveillance entreprise abidjan cote d'ivoire",
    seoTitle: "Vidéosurveillance Entreprise Abidjan | Caméras IP & CCTV",
    seoDesc: "Caméras IP, CCTV et NVR pour sécuriser bureaux, boutiques et entrepôts à Abidjan. Pose, visionnage sur smartphone et maintenance inclus. Devis gratuit !",
    longDesc: "La vidéosurveillance protège vos locaux, vos biens et vos collaborateurs tout en vous donnant une visibilité à distance sur votre activité. Spécialiste de la vidéosurveillance à Angré Star 14, Abidjan, Entreprise informatique conçoit, installe et maintient des systèmes de caméras professionnels partout en Côte d'Ivoire.",
    contentIntro: "De l'étude des angles de vue au visionnage à distance sur smartphone, nous déployons des systèmes de vidéosurveillance fiables : caméras IP haute définition, enregistreurs NVR sécurisés et accès distant protégé, adaptés à vos locaux et à votre budget.",
    features: [
      "Étude et conception — repérage des zones à couvrir et choix des caméras adaptées (intérieur, extérieur, vision nocturne).",
      "Caméras IP haute définition — images nettes de jour comme de nuit, avec stockage sur enregistreur NVR sécurisé.",
      "Surveillance à distance — visionnage en direct et des enregistrements depuis smartphone ou ordinateur, où que vous soyez.",
      "Maintenance et support — vérification régulière, nettoyage des optiques et dépannage pour un système toujours opérationnel."
    ],
    faq: [
      {
        q: "Quelle est la différence entre une caméra IP et une caméra analogique ?",
        a: "Une caméra IP transmet des images numériques haute définition via le réseau informatique et offre des fonctions avancées (détection, accès distant). Une caméra analogique, plus ancienne, envoie un signal vidéo classique vers un enregistreur dédié, avec une qualité et des fonctionnalités généralement plus limitées."
      },
      {
        q: "Qu'est-ce qu'un NVR dans un système de vidéosurveillance ?",
        a: "Le NVR (Network Video Recorder) est l'enregistreur qui centralise, stocke et gère les flux des caméras IP. Il permet de visionner le direct et les enregistrements, et de paramétrer la durée de conservation des images."
      },
      {
        q: "Peut-on consulter ses caméras à distance ?",
        a: "Oui. Avec une configuration sécurisée, vous pouvez visionner en direct et revoir les enregistrements depuis un smartphone ou un ordinateur, où que vous soyez, via une application dédiée."
      },
      {
        q: "La vidéosurveillance est-elle encadrée en Côte d'Ivoire ?",
        a: "L'installation de caméras doit respecter la réglementation en vigueur, notamment en matière de protection des données personnelles et d'information des personnes filmées. Nous vous conseillons sur le positionnement des caméras et les bonnes pratiques de conformité."
      },
      {
        q: "Combien de temps les enregistrements sont-ils conservés ?",
        a: "La durée de conservation dépend de la capacité de stockage du NVR, du nombre de caméras et de la qualité d'enregistrement. Elle se définit lors de l'étude, en fonction de vos besoins et des contraintes réglementaires."
      }
    ]
  },
  {
    label: "Interconnexion de sites",
    pageTitle: "Interconnexion de Sites pour Entreprises à Angré Star 14, Abidjan",
    href: "/services/interconnexion-sites",
    icon: Waypoints,
    desc: "Reliez vos agences et sites distants en un réseau unique, sécurisé et performant.",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80",
    alt: "interconnexion de sites entreprise cote d'ivoire",
    seoTitle: "Interconnexion de Sites Abidjan : VPN, Radio, Starlink",
    seoDesc: "Reliez siège et agences à Abidjan et partout en Côte d'Ivoire : VPN, liaison radio, fibre ou Starlink. Un réseau unifié et sécurisé. Devis gratuit !",
    longDesc: "Relier plusieurs sites en un seul réseau cohérent est essentiel pour les entreprises multi-agences. Spécialiste de l'interconnexion de sites à Angré Star 14, Abidjan, Entreprise informatique conçoit des liaisons sécurisées et performantes entre vos locaux, partout en Côte d'Ivoire.",
    contentIntro: "Qu'il s'agisse de relier deux bureaux dans Abidjan ou des agences réparties dans le pays, nous choisissons la meilleure technologie — VPN site à site, liaison radio Point-to-Point ou Starlink — pour un réseau multi-sites fluide et fiable.",
    features: [
      "VPN site à site — interconnexion chiffrée de vos sites via Internet, pour partager ressources et applications en toute sécurité.",
      "Liaisons radio Point-to-Point — pont sans fil haut débit entre bâtiments proches, sans travaux de génie civil.",
      "Connectivité Starlink — liaison satellite pour relier des sites isolés ou mal desservis par les opérateurs terrestres.",
      "Réseau multi-sites unifié — plan d'adressage, routage et sécurité centralisés pour une gestion simple de l'ensemble."
    ],
    faq: [
      {
        q: "Qu'est-ce que l'interconnexion de sites ?",
        a: "L'interconnexion de sites consiste à relier plusieurs locaux d'une même entreprise (siège, agences, entrepôts) en un réseau unique, afin que leurs utilisateurs partagent les mêmes ressources, applications et services comme s'ils étaient au même endroit."
      },
      {
        q: "Quelles technologies permettent de relier des sites distants ?",
        a: "Selon la distance et l'environnement : le VPN site à site (via Internet), les liaisons radio Point-to-Point (pont sans fil entre bâtiments), la fibre dédiée, ou encore le satellite (Starlink) pour les sites isolés. Le choix dépend du débit, de la distance et du budget."
      },
      {
        q: "Qu'est-ce qu'un VPN site à site ?",
        a: "Un VPN site à site crée un tunnel chiffré entre les réseaux de plusieurs sites via Internet, leur permettant de communiquer de façon sécurisée comme s'ils formaient un seul réseau local."
      },
      {
        q: "Peut-on relier un site isolé sans réseau opérateur ?",
        a: "Oui. Lorsqu'aucune liaison terrestre fiable n'est disponible, une connexion satellite comme Starlink permet de raccorder un site isolé au reste du réseau de l'entreprise, avec un bon débit."
      },
      {
        q: "Intervenez-vous partout en Côte d'Ivoire ?",
        a: "Oui. Basés à Angré Star 14, Abidjan, nous concevons et déployons des interconnexions de sites pour des entreprises situées partout en Côte d'Ivoire, y compris entre Abidjan et l'intérieur du pays."
      }
    ]
  },
  {
    label: "Contrôle d'accès",
    pageTitle: "Contrôle d'Accès pour Entreprises à Angré Star 14, Abidjan",
    href: "/services/controle-acces",
    icon: Fingerprint,
    desc: "Systèmes de contrôle d'accès biométriques et par badge pour sécuriser vos locaux.",
    image: "https://images.unsplash.com/photo-1601933470928-c5c53f08b4f8?auto=format&fit=crop&w=800&q=80",
    alt: "controle d'acces entreprise cote d'ivoire",
    seoTitle: "Contrôle d'Accès Abidjan : Badge, Biométrie, Pointeuse",
    seoDesc: "Contrôle d'accès pour entreprises à Abidjan : badgeuse, pointeuse biométrique, serrure électrique et gestion des droits. Pose rapide. Devis gratuit !",
    longDesc: "Maîtriser qui entre dans vos locaux, et quand, est une brique essentielle de la sécurité de l'entreprise. Spécialiste du contrôle d'accès à Angré Star 14, Abidjan, Entreprise informatique installe des systèmes de contrôle d'accès biométriques, par badge ou par code, partout en Côte d'Ivoire.",
    contentIntro: "De la simple badgeuse d'entrée au système biométrique multi-portes, nous concevons un contrôle d'accès adapté à la taille de vos locaux et au niveau de sécurité souhaité, avec une gestion centralisée des droits.",
    features: [
      "Lecteurs biométriques et badges — identification par empreinte digitale, badge RFID ou code, selon le niveau de sécurité requis.",
      "Serrures électriques et gâches — contrôle de l'ouverture des portes, portails et tourniquets, piloté électroniquement.",
      "Gestion centralisée des droits — attribution et révocation des accès par utilisateur, par porte et par horaire, depuis un logiciel unique.",
      "Journal des accès et traçabilité — historique complet de qui est entré, où et quand, utile pour la sécurité et les audits."
    ],
    faq: [
      {
        q: "Qu'est-ce qu'un système de contrôle d'accès ?",
        a: "Un système de contrôle d'accès gère et restreint l'entrée dans un bâtiment ou une zone, via badge, code, empreinte biométrique ou reconnaissance faciale, en pilotant l'ouverture des portes et en enregistrant les passages."
      },
      {
        q: "Quelle est la différence entre un contrôle d'accès par badge et biométrique ?",
        a: "Le contrôle par badge identifie un objet (la carte RFID), qui peut être prêté ou perdu. Le contrôle biométrique identifie la personne elle-même (empreinte, visage), offrant un niveau de sécurité supérieur puisqu'il ne peut être transmis à quelqu'un d'autre."
      },
      {
        q: "Peut-on gérer les accès de plusieurs portes et bâtiments ?",
        a: "Oui. Un logiciel de gestion centralisé permet d'administrer les droits d'accès de chaque utilisateur sur plusieurs portes, bâtiments ou sites, avec des horaires différenciés selon les profils."
      },
      {
        q: "Le contrôle d'accès peut-il être intégré à la vidéosurveillance ?",
        a: "Oui. Associer contrôle d'accès et vidéosurveillance permet de vérifier visuellement chaque passage et de renforcer la sécurité globale de vos locaux."
      },
      {
        q: "Que se passe-t-il en cas de coupure électrique ?",
        a: "Les installations sont dimensionnées avec des solutions de secours (batteries, mode dégradé) pour garantir la sécurité des personnes (ouverture en cas d'urgence) tout en maintenant le contrôle des accès dès le retour du courant."
      }
    ]
  },
  {
    label: "Alarme anti-intrusion",
    pageTitle: "Alarme Anti-Intrusion pour Entreprises à Angré Star 14, Abidjan",
    href: "/services/alarme-anti-intrusion",
    icon: Siren,
    desc: "Installation de systèmes d'alarme anti-intrusion pour protéger vos locaux.",
    image: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=800&q=80",
    alt: "alarme anti-intrusion entreprise cote d'ivoire",
    seoTitle: "Alarme Anti-Intrusion Abidjan : Pose & Télésurveillance",
    seoDesc: "Alarme anti-intrusion pour bureaux, commerces et villas à Abidjan : détecteurs, sirène, alerte smartphone et télésurveillance. Pose rapide. Devis gratuit !",
    longDesc: "Dissuader et détecter toute intrusion dans vos locaux, de jour comme de nuit, est essentiel pour protéger vos biens et vos équipes. Spécialiste de l'alarme anti-intrusion à Angré Star 14, Abidjan, Entreprise informatique installe des systèmes de détection fiables pour les entreprises et les particuliers de Côte d'Ivoire.",
    contentIntro: "Du simple détecteur de mouvement à l'alarme périmétrique complète, nous concevons un système adapté à vos locaux, avec alerte immédiate sur votre téléphone en cas de déclenchement, de jour comme de nuit.",
    features: [
      "Détecteurs de mouvement et d'ouverture — couverture des pièces, portes et fenêtres sensibles de vos locaux.",
      "Sirène intérieure et extérieure — dissuasion immédiate et signalement sonore en cas d'intrusion détectée.",
      "Alerte à distance — notification instantanée sur votre smartphone, avec possibilité de télésurveillance.",
      "Mise en service centralisée — armement et désarmement simples, par clavier, badge ou application mobile."
    ],
    faq: [
      {
        q: "Qu'est-ce qu'un système d'alarme anti-intrusion ?",
        a: "Un système d'alarme anti-intrusion détecte une présence non autorisée dans un local (par mouvement, ouverture de porte ou bris de vitre) et déclenche une réponse — sirène, alerte sur smartphone, voire transmission à une société de télésurveillance."
      },
      {
        q: "Quelle est la différence entre une alarme filaire et une alarme sans fil ?",
        a: "Une alarme filaire relie chaque détecteur par câble à la centrale, ce qui est très fiable mais demande des travaux. Une alarme sans fil communique par radio, ce qui simplifie fortement l'installation, notamment dans les bâtiments existants."
      },
      {
        q: "Puis-je recevoir une alerte sur mon téléphone en cas d'intrusion ?",
        a: "Oui. Les systèmes modernes envoient une notification immédiate sur votre smartphone dès qu'un détecteur se déclenche, avec la possibilité de visualiser vos caméras si le système est couplé à la vidéosurveillance."
      },
      {
        q: "L'alarme peut-elle être couplée à la vidéosurveillance ?",
        a: "Oui. Associer l'alarme anti-intrusion à des caméras permet de vérifier visuellement une alerte en temps réel et de conserver une preuve en cas d'intrusion avérée."
      },
      {
        q: "Que se passe-t-il en cas de coupure de courant ou de coupure de ligne ?",
        a: "Les centrales d'alarme intègrent une batterie de secours qui maintient le système actif plusieurs heures en cas de coupure électrique, et certains systèmes utilisent une double transmission (réseau et GSM) pour rester joignables même en cas de coupure de ligne."
      }
    ]
  },
  {
    label: "Sécurité incendie",
    pageTitle: "Sécurité Incendie pour Entreprises à Angré Star 14, Abidjan",
    href: "/services/securite-incendie",
    icon: Flame,
    desc: "Installation de systèmes de détection incendie pour protéger vos locaux et vos équipes.",
    image: "https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=800&q=80",
    alt: "securite incendie entreprise cote d'ivoire",
    seoTitle: "Sécurité Incendie Abidjan : Détection, Alarme, Maintenance",
    seoDesc: "Détecteurs de fumée, centrale et alarme incendie pour bureaux, commerces et entrepôts à Abidjan. Installation conforme et maintenance. Devis gratuit !",
    longDesc: "Détecter un départ de feu dans les premières secondes peut sauver des vies et préserver vos locaux. Spécialiste de la sécurité incendie à Angré Star 14, Abidjan, Entreprise informatique conçoit et installe des systèmes de détection incendie fiables pour les entreprises de Côte d'Ivoire.",
    contentIntro: "Du détecteur de fumée isolé à la centrale incendie complète couvrant plusieurs zones, nous déployons un système de détection adapté à la configuration de vos locaux, avec une alerte immédiate en cas de départ de feu.",
    features: [
      "Détecteurs de fumée et thermiques — surveillance continue des zones sensibles contre tout départ de feu.",
      "Centrale incendie — pilotage centralisé de tous les détecteurs, avec localisation précise de l'alerte.",
      "Déclencheurs manuels — points d'alerte accessibles pour signaler immédiatement un incident constaté.",
      "Maintenance et conformité — vérifications régulières pour garantir un système toujours opérationnel."
    ],
    faq: [
      {
        q: "Qu'est-ce qu'un système de sécurité incendie ?",
        a: "Un système de sécurité incendie détecte un départ de feu (fumée, chaleur) via des détecteurs reliés à une centrale, qui déclenche une alarme sonore et localise la zone concernée, permettant une évacuation rapide et une intervention ciblée."
      },
      {
        q: "Quelle est la différence entre un détecteur de fumée et un détecteur thermique ?",
        a: "Le détecteur de fumée réagit aux particules de combustion dans l'air, détectant un départ de feu souvent avant l'apparition de flammes visibles. Le détecteur thermique réagit à une élévation de température, utile dans les environnements où la fumée est présente en conditions normales (cuisines, ateliers)."
      },
      {
        q: "Qu'est-ce qu'un déclencheur manuel incendie ?",
        a: "Le déclencheur manuel (souvent un boîtier rouge à bris de glace) permet à toute personne constatant un départ de feu de déclencher immédiatement l'alarme incendie, sans attendre la détection automatique."
      },
      {
        q: "La sécurité incendie est-elle obligatoire pour les entreprises en Côte d'Ivoire ?",
        a: "Les établissements recevant du public et les locaux professionnels sont soumis à des exigences de sécurité incendie. Nous vous conseillons sur le dimensionnement adapté à votre type d'activité et à la réglementation en vigueur."
      },
      {
        q: "À quelle fréquence faut-il entretenir un système de détection incendie ?",
        a: "Une vérification périodique (généralement annuelle, parfois plus fréquente selon l'environnement) est recommandée pour garantir que détecteurs, centrale et déclencheurs fonctionnent correctement le jour où ils sont nécessaires."
      }
    ]
  },
  {
    label: "Serveurs & systèmes",
    pageTitle: "Serveurs & Systèmes pour Entreprises à Angré Star 14, Abidjan",
    href: "/services/serveurs-systemes",
    icon: Cpu,
    desc: "Installation, administration et sécurisation de vos serveurs et systèmes d'entreprise.",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
    alt: "serveurs et systemes entreprise cote d'ivoire",
    seoTitle: "Serveurs Entreprise Abidjan : Installation & Virtualisation",
    seoDesc: "Serveurs Windows et Linux, virtualisation, NAS et sauvegarde pour une infrastructure IT fiable à Abidjan. Installation rapide. Devis gratuit !",
    longDesc: "Vos serveurs et systèmes hébergent vos applications, vos données et vos échanges critiques : leur fiabilité conditionne toute votre activité. Spécialiste des serveurs et systèmes à Angré Star 14, Abidjan, Entreprise informatique installe, administre et sécurise votre infrastructure pour les entreprises de Côte d'Ivoire.",
    contentIntro: "Du choix du serveur à sa virtualisation, de la sauvegarde quotidienne à la protection par pare-feu, nous bâtissons une infrastructure de serveurs et systèmes robuste, administrée dans la durée et adaptée à votre budget.",
    features: [
      "Installation et administration de serveurs — Windows, Linux ou environnements virtualisés, configurés selon vos besoins.",
      "Virtualisation et stockage NAS — optimisation des ressources et centralisation sécurisée de vos fichiers.",
      "Sauvegarde et plan de continuité — protection de vos données contre la perte, la panne ou le ransomware.",
      "Sécurité périmétrique — pare-feu, VPN et bonnes pratiques pour protéger votre infrastructure IT."
    ],
    faq: [
      {
        q: "Pourquoi une entreprise a-t-elle besoin d'un serveur dédié ?",
        a: "Un serveur centralise les fichiers, les applications et les sauvegardes de l'entreprise, offrant une gestion des droits d'accès, une meilleure sécurité et de meilleures performances qu'un partage sur des postes individuels."
      },
      {
        q: "Faut-il choisir un serveur Windows ou Linux ?",
        a: "Le choix dépend de vos applications métiers et de votre environnement existant. Windows Server s'intègre naturellement avec Microsoft 365 et Active Directory, tandis que Linux est souvent préféré pour l'hébergement web, les bases de données et certaines applications spécifiques."
      },
      {
        q: "Qu'est-ce que la virtualisation de serveur ?",
        a: "La virtualisation permet de faire fonctionner plusieurs serveurs virtuels sur une seule machine physique, optimisant les ressources matérielles, facilitant les sauvegardes et simplifiant la reprise après incident."
      },
      {
        q: "Comment protéger ses serveurs contre les cyberattaques ?",
        a: "La protection combine plusieurs couches : pare-feu, mises à jour régulières, sauvegardes externalisées, antivirus professionnel et surveillance continue, pour réduire les risques et limiter l'impact d'un incident."
      },
      {
        q: "À quelle fréquence faut-il sauvegarder ses serveurs ?",
        a: "La fréquence dépend de la criticité de vos données. Pour la plupart des entreprises, une sauvegarde quotidienne automatisée, avec tests de restauration réguliers, offre un bon équilibre entre sécurité et coût."
      }
    ]
  },
  {
    label: "Internet par Satellite",
    pageTitle: "Internet par Satellite à Angré Star 14, Abidjan : Connexion Haut Débit",
    href: "/services/internet-par-satellite",
    icon: SatelliteDish,
    desc: "Accès internet haut débit par satellite pour les zones mal couvertes par la fibre ou la 4G.",
    image: "https://i.pinimg.com/236x/91/34/82/9134825319112d571cf420ab945d6735.jpg",
    alt: "internet par satellite abidjan cote d'ivoire",
    seoTitle: "Internet par Satellite Côte d'Ivoire | Zones Non Couvertes",
    seoDesc: "Internet haut débit par satellite pour sites isolés et chantiers : Bouaké, San-Pédro, Korhogo et toute la Côte d'Ivoire. Installation rapide. Devis 24h !",
    longDesc: "Quand la fibre optique ou la 4G n'atteignent pas encore votre site, l'internet par satellite offre une connexion haut débit fiable, installée en quelques jours. Spécialiste de l'internet par satellite à Angré Star 14, Abidjan, Entreprise informatique étudie votre besoin et déploie la solution la mieux adaptée partout en Côte d'Ivoire.",
    contentIntro: "De nombreuses zones d'Abidjan et de l'intérieur du pays restent mal couvertes par les réseaux terrestres : immeubles éloignés d'un central fibre, zones industrielles récentes, sites isolés, chantiers temporaires. L'internet par satellite contourne ce problème en se connectant directement à une constellation de satellites en orbite basse, sans dépendre d'une infrastructure câblée locale. Nous vous accompagnons de l'étude de faisabilité jusqu'à la mise en service, pour une connexion stable au quotidien comme en solution de secours.",
    features: [
      "Déploiement rapide — une connexion internet opérationnelle en quelques jours, sans attendre un raccordement fibre ou une extension de réseau.",
      "Débit élevé et faible latence — technologies satellitaires modernes (orbite basse) offrant des performances proches d'une connexion filaire, y compris pour la visioconférence.",
      "Couverture nationale — une solution exploitable partout en Côte d'Ivoire, y compris dans les zones rurales ou les sites isolés sans réseau terrestre fiable.",
      "Solution de secours — bascule automatique sur le satellite en cas de coupure de votre connexion principale, pour ne jamais rester hors ligne."
    ],
    sections: [
      {
        h2: "Internet par satellite ou connexion terrestre : comment choisir ?",
        bullets: [
          "Fibre optique et ADSL restent les solutions les plus économiques là où elles sont disponibles, mais leur déploiement prend du temps et ne couvre pas encore tout le territoire ivoirien.",
          "La 4G/5G mobile dépend de la qualité du signal opérateur sur site et peut saturer aux heures de pointe dans les zones denses.",
          "L'internet par satellite s'installe indépendamment de toute infrastructure locale : c'est souvent la solution la plus rapide à mettre en œuvre pour un site neuf, isolé ou temporaire.",
          "Pour les activités critiques, combiner une connexion terrestre et une connexion satellite en secours élimine presque tout risque de coupure totale."
        ]
      },
      {
        h2: "Nos solutions d'internet par satellite",
        bullets: [
          "Kits grand public et professionnels (Starlink Standard V4 et Mini) pour une connexion individuelle ou de petite entreprise, avec installation complète par nos techniciens.",
          "Déploiement pour sites isolés et entreprises — connexion satellite intégrée à votre réseau existant, avec configuration Wi-Fi et sécurisation des accès.",
          "Solution de secours professionnelle — bascule automatique en cas de coupure de votre lien principal, pour les activités qui ne tolèrent aucune interruption."
        ]
      }
    ],
    faq: [
      {
        q: "Comment fonctionne l'internet par satellite ?",
        a: "Une antenne installée chez vous communique directement avec une constellation de satellites en orbite basse, qui relaient la connexion jusqu'à un réseau terrestre. Contrairement aux satellites géostationnaires plus anciens, cette technologie offre un débit élevé et une latence faible, proches d'une connexion filaire."
      },
      {
        q: "L'internet par satellite est-il disponible partout en Côte d'Ivoire ?",
        a: "Oui, c'est l'un de ses principaux atouts : il ne dépend d'aucune infrastructure locale (fibre, cuivre, antenne-relais) et fonctionne dès qu'une vue dégagée du ciel est disponible, à Abidjan comme dans les zones les plus reculées du pays."
      },
      {
        q: "Quel débit peut-on obtenir avec une connexion satellite moderne ?",
        a: "Les technologies satellitaires actuelles en orbite basse offrent généralement des débits suffisants pour la visioconférence, le streaming et le travail à distance de plusieurs utilisateurs simultanément, avec une latence bien plus faible que les anciens satellites géostationnaires."
      },
      {
        q: "Peut-on utiliser le satellite uniquement comme connexion de secours ?",
        a: "Oui. De nombreuses entreprises installent une connexion satellite en complément de leur fibre ou de leur 4G, avec une bascule automatique en cas de coupure, pour garantir une continuité d'activité totale."
      },
      {
        q: "Combien de temps faut-il pour être connecté ?",
        a: "L'installation se fait généralement en une journée après validation de l'étude d'obstruction (vérification de la vue dégagée vers le ciel), bien plus rapide qu'un raccordement fibre qui peut demander des travaux de plusieurs semaines."
      },
      {
        q: "Proposez-vous l'installation partout en Côte d'Ivoire ?",
        a: "Oui. Basés à Angré Star 14, Abidjan, nous installons et configurons des solutions d'internet par satellite pour des particuliers et des entreprises partout en Côte d'Ivoire, y compris les sites les plus isolés."
      }
    ]
  },
  {
    label: "Récupération de Données",
    pageTitle: "Récupération de Données Disque Dur à Angré Star 14, Abidjan",
    href: "/services/recuperation-donnees-disque-dur",
    icon: HardDrive,
    desc: "Récupération de fichiers sur disque dur, SSD, clé USB ou carte mémoire endommagés.",
    image: "https://images.unsplash.com/photo-1597852074816-d933c7d2b988?auto=format&fit=crop&w=800&q=80",
    alt: "recuperation de donnees disque dur abidjan",
    seoTitle: "Récupération de Données Abidjan : Disque Dur, SSD, Clé USB",
    seoDesc: "Disque dur qui ne démarre plus, SSD ou clé USB illisible à Abidjan ? Récupération de vos données en toute confidentialité. Appelez le 05 01 66 71 71 !",
    longDesc: "Une panne de disque dur, une suppression accidentelle ou une attaque par ransomware peut faire disparaître des années de travail en quelques secondes. Spécialiste de la récupération de données à Angré Star 14, Abidjan, Entreprise informatique intervient sur tout type de support pour récupérer vos fichiers, en toute confidentialité, partout en Côte d'Ivoire.",
    contentIntro: "Disque dur qui cliquète, SSD non détecté, clé USB illisible, fichiers supprimés ou partition effacée par erreur : nous diagnostiquons gratuitement votre support avant toute intervention, pour vous dire honnêtement si vos données sont récupérables et à quel coût, sans mauvaise surprise.",
    features: [
      "Diagnostic gratuit et sans engagement — évaluation de votre support avant tout devis, pour connaître vos chances réelles de récupération.",
      "Tous types de supports — disques durs HDD, SSD, clés USB, cartes mémoire, serveurs RAID et supports endommagés physiquement ou logiquement.",
      "Confidentialité totale — vos données ne sont jamais consultées au-delà du strict nécessaire à la récupération, avec engagement de discrétion.",
      "Restitution sécurisée — vos fichiers récupérés vous sont remis sur un support neuf ou via transfert sécurisé, avec vérification de l'intégrité.",
      "Intervention sur panne logique et physique — suppression accidentelle, formatage, corruption de fichiers, mais aussi composants électroniques ou mécaniques défaillants.",
      "Accompagnement après récupération — conseils et mise en place d'une sauvegarde pour éviter qu'un tel incident ne se reproduise."
    ],
    sections: [
      {
        h2: "Quels types de pannes traitons-nous ?",
        bullets: [
          "Panne logique — suppression accidentelle, formatage, partition effacée, système de fichiers corrompu : les données existent encore physiquement, il faut les extraire avant qu'elles ne soient écrasées.",
          "Panne physique — disque qui clique, qui ne démarre plus, chute, exposition à l'eau ou à la chaleur, composants électroniques grillés : une intervention spécialisée est nécessaire, parfois en salle contrôlée.",
          "Panne de serveur ou de baie RAID — défaillance d'un ou plusieurs disques dans un système RAID d'entreprise, avec reconstruction de l'agencement pour restituer les données.",
          "Attaque par ransomware — fichiers chiffrés par un logiciel malveillant : nous évaluons les options de restauration selon la variante et vos sauvegardes existantes."
        ]
      },
      {
        h2: "Comment se déroule une récupération de données chez nous ?",
        bullets: [
          "1. Dépôt ou enlèvement du support — vous nous apportez le disque, la clé USB ou le serveur concerné, ou nous intervenons directement dans vos locaux à Abidjan.",
          "2. Diagnostic gratuit — analyse du support pour identifier le type de panne et évaluer précisément les chances de récupération.",
          "3. Devis transparent — nous vous communiquons un prix clair avant toute intervention technique, sans surprise à la facturation.",
          "4. Récupération et vérification — extraction des données puis contrôle de leur intégrité avant restitution.",
          "5. Restitution sécurisée — remise de vos fichiers sur un support neuf ou via transfert chiffré, avec conseils pour sécuriser vos données à l'avenir."
        ]
      }
    ],
    faq: [
      {
        q: "Mon disque dur fait un bruit de clic, puis-je encore récupérer mes données ?",
        a: "Un bruit de clic indique souvent une panne mécanique interne. Il ne faut surtout pas continuer à l'allumer ni tenter une récupération soi-même, au risque d'aggraver les dommages. Apportez-le nous rapidement : plus l'intervention est précoce, meilleures sont les chances de récupération."
      },
      {
        q: "Peut-on récupérer des fichiers supprimés ou une partition formatée par erreur ?",
        a: "Dans la majorité des cas, oui, à condition de ne plus utiliser le support après l'incident : écrire de nouvelles données dessus risque d'écraser les fichiers encore présents physiquement sur le disque, même après suppression ou formatage."
      },
      {
        q: "Combien coûte une récupération de données ?",
        a: "Le coût dépend du type de panne (logique ou physique), du support concerné et du volume de données à récupérer. Nous réalisons systématiquement un diagnostic gratuit avant de vous communiquer un devis précis et sans surprise."
      },
      {
        q: "Combien de temps dure une récupération de données ?",
        a: "Une panne logique (suppression, formatage) se traite généralement en quelques jours. Une panne physique (disque qui clique, composants endommagés) peut demander davantage de temps selon la complexité de l'intervention."
      },
      {
        q: "Mes données récupérées restent-elles confidentielles ?",
        a: "Oui. Nous nous engageons à ne consulter vos fichiers que dans la stricte mesure nécessaire à leur récupération et à leur vérification, et à ne jamais les divulguer ni les conserver au-delà de la restitution."
      },
      {
        q: "Peut-on récupérer des données sur une baie RAID d'entreprise ?",
        a: "Oui. La récupération sur RAID est plus complexe car elle nécessite souvent de reconstruire l'agencement exact des disques avant de pouvoir accéder aux données. Nous disposons de l'expertise nécessaire pour intervenir sur les configurations RAID 0, 1, 5 et 10 les plus courantes en entreprise."
      },
      {
        q: "Que faire si mes fichiers ont été chiffrés par un ransomware ?",
        a: "Ne payez pas la rançon et ne tentez pas de manipulation hasardeuse sur le support : contactez-nous rapidement. Selon la variante du ransomware et l'existence d'une sauvegarde saine, plusieurs options de restauration peuvent être envisagées."
      },
      {
        q: "Puis-je utiliser mon disque normalement en attendant votre intervention ?",
        a: "Non, c'est fortement déconseillé. Continuer à utiliser un support en panne (surtout en cas de panne logique) risque d'écraser définitivement les données encore présentes. Éteignez l'appareil et apportez-le nous au plus vite pour maximiser les chances de récupération."
      }
    ]
  },
  {
    label: "Starlink V4 Prix",
    pageTitle: "Prix Starlink V4 et Abonnement à Angré Star 14, Abidjan",
    href: "/services/starlink-v4-prix-abidjan",
    icon: Tag,
    desc: "Comprendre le prix du kit Starlink V4, de l'abonnement et de l'installation à Abidjan.",
    image: "https://i.pinimg.com/236x/91/34/82/9134825319112d571cf420ab945d6735.jpg",
    alt: "prix starlink v4 abidjan cote d'ivoire",
    seoTitle: "Prix Starlink Abidjan : Kit V4, Abonnement & Installation",
    seoDesc: "Combien coûte Starlink en Côte d'Ivoire ? Prix du kit V4, de l'abonnement mensuel et de l'installation à Abidjan, selon votre usage. Devis gratuit !",
    longDesc: "Le prix d'une solution Starlink V4 dépend de plusieurs éléments : le coût du matériel, l'abonnement mensuel choisi et, le cas échéant, l'installation professionnelle. Spécialiste Starlink à Angré Star 14, Abidjan, Entreprise informatique vous aide à y voir clair avant d'investir, avec un devis détaillé et sans engagement.",
    contentIntro: "Avant d'acheter un kit Starlink V4, mieux vaut comprendre ce qui compose réellement son prix : le matériel seul ne suffit pas à avoir une connexion opérationnelle. Nous vous expliquons chaque poste de coût et nous vous accompagnons pour choisir la formule la plus adaptée à votre budget et à votre usage, résidentiel ou professionnel.",
    features: [
      "Coût du matériel — le kit Starlink V4 (antenne et routeur Wi-Fi 6) représente l'investissement de départ, variable selon les promotions en cours.",
      "Abonnement mensuel — plusieurs formules existent (résidentielle, professionnelle, prioritaire), à choisir selon votre usage et vos exigences de débit.",
      "Installation professionnelle — étude d'obstruction, fixation sécurisée et configuration, en option pour garantir une performance optimale dès le premier jour.",
      "Devis personnalisé et sans engagement — nous évaluons votre besoin réel avant de vous communiquer un prix total précis, sans mauvaise surprise."
    ],
    sections: [
      {
        h2: "Ce qui influence le prix final de votre installation Starlink V4",
        bullets: [
          "La complexité de l'installation — toit, mât, façade : le support de fixation nécessaire influence le temps d'intervention et donc le tarif.",
          "La formule d'abonnement choisie — un usage résidentiel standard coûte moins cher qu'un abonnement professionnel ou prioritaire à plus haut débit garanti.",
          "Les options de secours — ajouter Starlink comme connexion de secours à une ligne existante peut nécessiter une configuration réseau supplémentaire.",
          "Le [À COMPLÉTER : préciser une éventuelle remise, un forfait installation ou un tarif de référence] peut faire varier le montant final de votre projet."
        ]
      }
    ],
    faq: [
      {
        q: "Quel est le prix exact d'un kit Starlink V4 à Abidjan ?",
        a: "Le prix du matériel varie selon les offres et promotions en cours chez le fournisseur. Contactez-nous pour connaître le tarif actualisé du kit Standard V4 ainsi que les options d'abonnement disponibles en Côte d'Ivoire."
      },
      {
        q: "L'abonnement Starlink est-il obligatoire en plus du matériel ?",
        a: "Oui. Le kit Starlink nécessite un abonnement mensuel actif pour fonctionner, en plus de l'achat initial du matériel. Le montant dépend de la formule choisie (résidentielle, professionnelle, prioritaire)."
      },
      {
        q: "L'installation professionnelle est-elle incluse dans le prix du kit ?",
        a: "Non, l'installation est un service optionnel distinct du matériel. Elle garantit un positionnement optimal de l'antenne (étude d'obstruction, fixation sécurisée) et des tests de performance à la mise en service."
      },
      {
        q: "Peut-on payer l'abonnement Starlink en Côte d'Ivoire ?",
        a: "L'abonnement se règle directement via l'application Starlink liée à votre compte, généralement par carte bancaire internationale ou solution de carte virtuelle disponible en Côte d'Ivoire."
      },
      {
        q: "Comment obtenir un devis précis pour mon projet ?",
        a: "Contactez-nous avec votre lieu d'installation et votre usage prévu (résidentiel, professionnel, secours réseau) : nous vous communiquons un devis détaillé incluant matériel, abonnement et installation."
      }
    ]
  },
  {
    label: "Sourcing Informatique",
    pageTitle: "Sourcing & Procurement Informatique à Angré Star 14, Abidjan",
    href: "/services/sourcing-informatique-cote-divoire",
    icon: Package,
    desc: "Sourcing et achat en volume de matériel informatique pour entreprises en Côte d'Ivoire.",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80",
    alt: "sourcing procurement informatique cote d'ivoire",
    seoTitle: "Fournisseur Matériel Informatique en Gros Abidjan | Sourcing",
    seoDesc: "Achat de matériel informatique en volume pour entreprises à Abidjan : sourcing, fournisseurs fiables et prix négociés pour vos parcs. Devis gratuit !",
    longDesc: "Équiper ou renouveler un parc informatique à grande échelle demande un accès fiable à des fournisseurs sérieux et des prix maîtrisés. Spécialiste du sourcing informatique à Angré Star 14, Abidjan, Entreprise informatique accompagne les entreprises de Côte d'Ivoire dans l'approvisionnement de leur matériel, du cahier des charges à la livraison.",
    contentIntro: "Le sourcing informatique va au-delà d'un simple achat ponctuel : il s'agit d'identifier les bons fournisseurs, de négocier des conditions avantageuses sur des volumes importants et de sécuriser les délais de livraison pour des projets d'équipement ou de renouvellement de parc à l'échelle d'une entreprise.",
    features: [
      "Cahier des charges technique — définition précise de vos besoins (postes, serveurs, réseau) avant toute consultation fournisseur.",
      "Sélection de fournisseurs fiables — mise en concurrence et vérification de la fiabilité des partenaires pour sécuriser votre approvisionnement.",
      "Négociation de prix en volume — conditions tarifaires optimisées pour les commandes importantes ou les renouvellements de parc complets.",
      "Suivi logistique — coordination des délais de livraison et de la disponibilité du matériel jusqu'à la réception sur site."
    ],
    sections: [
      {
        h2: "Pourquoi passer par un service de sourcing plutôt qu'acheter directement ?",
        bullets: [
          "Un sourcing structuré évite les ruptures de stock et les délais imprévus sur des projets à échéance serrée.",
          "La mise en concurrence de plusieurs fournisseurs permet d'obtenir des conditions tarifaires souvent meilleures qu'un achat isolé.",
          "Un accompagnement technique garantit que le matériel sourcé correspond réellement à vos besoins, sans sur- ni sous-dimensionnement.",
          "Le [À COMPLÉTER : préciser un volume minimum, une durée de contrat ou un périmètre de garantie] peut être défini selon votre projet."
        ]
      }
    ],
    faq: [
      {
        q: "Qu'est-ce que le sourcing informatique ?",
        a: "Le sourcing informatique consiste à identifier, sélectionner et négocier avec des fournisseurs de matériel ou de solutions IT pour le compte d'une entreprise, au-delà d'un simple achat ponctuel chez un seul revendeur."
      },
      {
        q: "Quelle est la différence entre sourcing et vente de matériel informatique ?",
        a: "La vente de matériel répond à un besoin ponctuel sur catalogue. Le sourcing structure un approvisionnement récurrent ou en volume, avec mise en concurrence des fournisseurs et négociation des conditions, pour des projets d'équipement plus importants."
      },
      {
        q: "Travaillez-vous avec des fournisseurs locaux ou internationaux ?",
        a: "Nous travaillons avec un réseau de fournisseurs sélectionnés, locaux et internationaux, selon la disponibilité, les délais et le meilleur rapport qualité-prix pour votre projet en Côte d'Ivoire."
      },
      {
        q: "Quel volume minimum pour bénéficier d'un sourcing dédié ?",
        a: "Le sourcing dédié s'adresse principalement aux projets de renouvellement ou d'équipement à l'échelle d'une entreprise. [À COMPLÉTER : préciser un seuil de volume si votre entreprise en définit un]."
      },
      {
        q: "Proposez-vous un suivi après la livraison du matériel ?",
        a: "Oui. Nous pouvons assurer l'installation, la configuration et la maintenance du matériel sourcé, afin de vous accompagner au-delà de la seule phase d'approvisionnement."
      }
    ]
  },
  {
    label: "Maintenance de Site Web",
    pageTitle: "Maintenance de Site Web à Angré Star 14, Abidjan",
    href: "/services/maintenance-site-web-abidjan",
    icon: RefreshCw,
    desc: "Mises à jour, sécurité et suivi technique mensuel de votre site web d'entreprise.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    alt: "maintenance site web abidjan",
    seoTitle: "Maintenance Site Web Abidjan : Mises à Jour & Sécurité",
    seoDesc: "Votre site web toujours à jour, sécurisé et en ligne : maintenance mensuelle (TMA), surveillance et corrections pour entreprises à Abidjan. Devis 24h !",
    longDesc: "Un site web livré n'est jamais un site terminé : sans suivi, il perd en sécurité, en performance et finit par présenter des bugs visibles de vos clients. Spécialiste de la maintenance de site web à Angré Star 14, Abidjan, Entreprise informatique assure le suivi technique de votre site dans la durée, pour qu'il reste rapide, sécurisé et disponible.",
    contentIntro: "Mises à jour de sécurité oubliées, plugin obsolète, certificat SSL expiré, ou simple coupure électrique ayant interrompu une sauvegarde : un site web non maintenu accumule des risques invisibles jusqu'au jour où ils deviennent un incident. Nous assurons une maintenance technique régulière (TMA) pour anticiper ces problèmes avant qu'ils n'affectent vos visiteurs.",
    features: [
      "Mises à jour régulières — CMS, extensions et dépendances maintenus à jour pour corriger les failles de sécurité connues.",
      "Surveillance de la disponibilité — contrôle régulier que votre site reste accessible, avec alerte en cas d'incident ou de panne.",
      "Sauvegardes automatisées — copies régulières de votre site et de sa base de données, pour une restauration rapide en cas de problème.",
      "Corrections et petites évolutions — correction de bugs mineurs et ajustements de contenu inclus selon la formule choisie."
    ],
    sections: [
      {
        h2: "Ce qu'inclut un contrat de maintenance de site web (TMA)",
        bullets: [
          "Maintenance corrective — correction des bugs et dysfonctionnements signalés, pour un site qui fonctionne comme prévu au quotidien.",
          "Maintenance préventive — mises à jour de sécurité et vérifications régulières pour anticiper les problèmes avant qu'ils ne surviennent.",
          "Suivi des performances — vérification du temps de chargement et des bonnes pratiques techniques pour garder un site rapide.",
          "Le [À COMPLÉTER : préciser le nombre d'heures incluses ou la fréquence des interventions] définit le périmètre exact de votre formule."
        ]
      }
    ],
    faq: [
      {
        q: "Pourquoi mon site a-t-il besoin d'une maintenance après sa mise en ligne ?",
        a: "Un site web repose sur des technologies qui évoluent (CMS, plugins, certificats de sécurité). Sans suivi, des failles de sécurité apparaissent, des fonctionnalités cassent avec le temps, et le site peut devenir plus lent ou vulnérable."
      },
      {
        q: "Que se passe-t-il si mon site n'est pas maintenu ?",
        a: "Les risques s'accumulent progressivement : faille de sécurité exploitée, piratage, perte de données sans sauvegarde récente, ou simplement un site qui cesse de fonctionner correctement après une mise à jour non appliquée à temps."
      },
      {
        q: "La maintenance inclut-elle des modifications de contenu ?",
        a: "Selon la formule choisie, de petites modifications de contenu (textes, images, mises à jour de pages) peuvent être incluses. Les évolutions plus importantes relèvent généralement d'un projet de développement spécifique."
      },
      {
        q: "Que faire si mon site a été créé par un autre prestataire ?",
        a: "Nous pouvons reprendre la maintenance d'un site existant après un audit technique de son état actuel (CMS, hébergement, sécurité), même s'il n'a pas été développé par nos équipes."
      },
      {
        q: "À quelle fréquence les sauvegardes sont-elles réalisées ?",
        a: "La fréquence dépend de votre contrat et de l'activité de votre site. [À COMPLÉTER : préciser la fréquence proposée dans vos formules], avec conservation de plusieurs versions pour pouvoir revenir en arrière si nécessaire."
      }
    ]
  },
  {
    label: "Réparation Ordinateur Portable",
    pageTitle: "Réparation d'Ordinateur Portable à Angré Star 14, Abidjan",
    href: "/services/reparation-ordinateur-portable-abidjan",
    icon: Laptop,
    desc: "Réparation d'écran, de batterie, de clavier et de carte mère pour ordinateurs portables.",
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=800&q=80",
    alt: "reparation ordinateur portable abidjan",
    seoTitle: "Réparation Ordinateur Portable Abidjan : Écran, Batterie",
    seoDesc: "Écran cassé, batterie HS, surchauffe ou dégât des eaux sur votre PC portable à Abidjan ? Diagnostic rapide et devis gratuit. Appelez le 05 01 66 71 71 !",
    longDesc: "Écran fissuré, batterie qui ne tient plus la charge, surchauffe après une coupure de climatisation, ou liquide renversé sur le clavier : votre ordinateur portable mérite un diagnostic rapide avant d'envisager son remplacement. Spécialiste de la réparation d'ordinateurs portables à Angré Star 14, Abidjan, Entreprise informatique répare la majorité des pannes courantes, toutes marques confondues.",
    contentIntro: "Entre les coupures de courant fréquentes, la poussière et la chaleur du climat ivoirien, les ordinateurs portables professionnels subissent une usure particulière. Avant de racheter un appareil neuf, un diagnostic précis permet souvent de réparer à moindre coût et de prolonger sa durée de vie de plusieurs années.",
    features: [
      "Remplacement d'écran — dalles LCD et LED pour la plupart des marques et modèles, avec pose soignée.",
      "Changement de batterie — remplacement des batteries qui ne tiennent plus la charge ou gonflent avec le temps.",
      "Réparation après dégât des eaux — nettoyage et traitement en urgence pour limiter les dégâts après un liquide renversé.",
      "Résolution de surchauffe — nettoyage interne, remplacement de pâte thermique et vérification de la ventilation."
    ],
    sections: [
      {
        h2: "Les pannes les plus fréquentes sur ordinateur portable à Abidjan",
        bullets: [
          "Surchauffe et coupures intempestives — souvent liées à l'accumulation de poussière et à un environnement chaud, fréquent en Côte d'Ivoire.",
          "Batterie qui se décharge trop vite ou ne charge plus — usure naturelle ou composant défectueux à diagnostiquer précisément.",
          "Écran cassé ou qui affiche des lignes colorées — remplacement de la dalle, sans toujours nécessiter un changement complet de l'appareil.",
          "Clavier ou touchpad qui ne répond plus — souvent causé par un liquide renversé ou de la poussière accumulée sous les touches."
        ]
      },
      {
        h2: "Notre méthode de réparation en 4 étapes",
        bullets: [
          "1. Diagnostic gratuit — identification précise de la panne avant toute intervention facturée.",
          "2. Devis clair — un prix communiqué avant réparation, sans surprise à la remise de l'appareil.",
          "3. Réparation — intervention sur l'écran, la batterie, le clavier ou les composants internes selon le diagnostic.",
          "4. Tests et restitution — vérification du bon fonctionnement complet avant de vous remettre votre ordinateur."
        ]
      }
    ],
    faq: [
      {
        q: "Combien coûte la réparation d'un ordinateur portable à Abidjan ?",
        a: "Le prix dépend de la panne (écran, batterie, carte mère) et du modèle de l'appareil. Nous réalisons systématiquement un diagnostic gratuit avant de vous communiquer un devis précis."
      },
      {
        q: "Mon ordinateur portable est tombé dans l'eau, peut-il encore être réparé ?",
        a: "Dans de nombreux cas, oui, à condition d'agir vite : n'allumez surtout pas l'appareil et apportez-le nous rapidement. Un nettoyage et un diagnostic en urgence permettent souvent de limiter les dégâts et de sauver les composants."
      },
      {
        q: "Réparez-vous toutes les marques d'ordinateurs portables ?",
        a: "Oui, nous intervenons sur la majorité des marques courantes (HP, Dell, Lenovo, Asus, Apple, etc.), sous réserve de disponibilité des pièces détachées compatibles."
      },
      {
        q: "Combien de temps dure une réparation ?",
        a: "Pour une panne courante (écran, batterie) avec pièce disponible, la réparation se fait généralement en quelques jours. Les pannes plus complexes de carte mère peuvent demander davantage de temps."
      },
      {
        q: "Pourquoi mon ordinateur portable surchauffe-t-il souvent ?",
        a: "La chaleur et la poussière du climat ivoirien accélèrent l'encrassement des systèmes de ventilation. Un nettoyage interne régulier et le remplacement de la pâte thermique permettent souvent de résoudre ce problème durablement."
      }
    ]
  }
];

export const articles = [
  {
    href: "/blog/guide-starlink-cote-divoire",
    label: "Guide Starlink Côte d'Ivoire",
    title: "Tout Savoir sur Starlink en Côte d'Ivoire : Le Guide Complet (Prix, Installation, FAQ)",
    seoTitle: "Starlink en Côte d'Ivoire : Guide Complet (V4 vs Mini)",
    seoDesc: "Starlink en Côte d'Ivoire : comparatif V4 vs Mini, prix des kits et abonnements, installation pas à pas et réponses à vos questions. Lisez le guide !",
    image: "https://i.pinimg.com/236x/91/34/82/9134825319112d571cf420ab945d6735.jpg",
    alt: "guide starlink cote d'ivoire kit v4 et mini",
    sections: [
      {
        h2: "Introduction",
        text: "Le déploiement officiel de Starlink en Côte d'Ivoire révolutionne l'accès à internet. Que vous soyez en plein cœur d'Abidjan ou dans une zone reculée à l'intérieur du pays, le réseau satellite offre des débits impressionnants souvent supérieurs à l'ADSL et à la 4G locale. Découvrez notre guide pour faire le bon choix."
      },
      {
        h2: "Comparatif : Starlink Standard V4 vs Starlink Mini",
        text: "Le Standard V4 est conçu pour un usage fixe. Son routeur Wi-Fi 6 séparé offre une excellente portée dans les bâtiments. À l'inverse, le Starlink Mini intègre directement le routeur dans le panneau de l'antenne. Plus compact, il consomme moins d'énergie et peut même être alimenté par une batterie externe (Powerbank), ce qui en fait le compagnon idéal des professionnels nomades."
      }
    ],
    faq: [
      {
        q: "Quel est le prix du matériel et de l'abonnement en Côte d'Ivoire ?",
        a: "Le prix officiel du matériel varie selon le modèle choisi (le kit Mini étant généralement plus accessible que le Standard V4). À cela s'ajoute l'abonnement mensuel résidentiel ou nomade de SpaceX. Passer par un prestataire local comme nous vous garantit d'obtenir un matériel disponible immédiatement à Abidjan, configuré et prêt à l'emploi."
      },
      {
        q: "Peut-on installer Starlink soi-même ?",
        a: "Oui, le kit est conçu pour être simple. Cependant, pour éviter les micro-coupures lors des appels vidéos ou du streaming, l'antenne ne doit avoir aucune obstruction vers le ciel. Une installation sur un mât surélevé ou sur le toit par un professionnel est fortement recommandée pour sécuriser le matériel contre les intempéries et le vent."
      },
      {
        q: "Est-ce que Starlink fonctionne pendant la saison des pluies ?",
        a: "Oui. Les technologies de SpaceX traversent les nuages épais. En cas de très forte tornade ou d'orage violent, une légère baisse de débit peut survenir durant quelques minutes, mais le signal ne se coupe pas comme avec les technologies hertziennes classiques."
      },
      {
        q: "Quel est le délai de livraison et d'installation avec votre service ?",
        a: "Nous disposons de stocks de kits Standard V4 et Mini directement à Abidjan. Nos techniciens peuvent intervenir chez vous ou dans vos locaux sous 24 à 48 heures après la validation de votre commande."
      },
      {
        q: "Comment se passe le paiement de l'abonnement mensuel ?",
        a: "L'abonnement se paie directement en ligne sur l'application Starlink liée à votre compte. Vous pouvez utiliser une carte bancaire internationale (Visa / Mastercard) ou les solutions de cartes virtuelles disponibles en Côte d'Ivoire."
      }
    ]
  }
];

export const mainNav = [
  { label: "Accueil", href: "/" },
  { label: "Boutique", href: "/boutique-informatique" },
  { label: "Nos Offres", href: "/abonnements" },
  { label: "Nos services", href: "/services" },
  { label: "L'entreprise", href: "/a-propos" },
  { label: "Contact", href: "/contact" },
];

