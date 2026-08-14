# Entreprise informatique — Site web officiel

> **Site vitrine et SEO** d'un prestataire informatique basé à **Angré Star 14, Abidjan, Côte d'Ivoire**.
> URL publique : `https://entrepriseinformatiqueci.lovable.app`
> Domaine cible : `https://entrepriseinformatique.ci`

---

## 1. Présentation du projet

Ce dépôt contient l'application complète du site **Entreprise informatique**, conçue pour présenter les services IT proposés aux PME, PMI et grands comptes en Côte d'Ivoire.

L'application est une **Single Page Application (SPA)** React avec un routage côté client, adaptée à un hébergement statique classique (Apache, Vercel, GitHub Pages, etc.).

### Objectifs métier

- Générer des leads qualifiés (formulaire de contact, WhatsApp, appel direct).
- Améliorer la visibilité locale sur Google (SEO local, fiche Google Business, sitemap).
- Présenter une offre complète de 15 services informatiques avec des pages dédiées.
- Vendre des abonnements d'infogérance mensuels (Pack Essentiel, Sérénité, Premium).
- Vendre et installer des kits Starlink (Standard V4 et Mini) à Abidjan.

---

## 2. Technologies utilisées

| Technologie | Rôle |
|-------------|------|
| **React 19** | Bibliothèque UI principale |
| **TanStack Start / TanStack Router** | Framework full-stack React + routing basé sur les fichiers |
| **Tailwind CSS 4** | Styling utilitaire, responsive design, dark/light thèmes |
| **Vite 8** | Bundler et serveur de développement |
| **Lucide React** | Icônes vectorielles |
| **FormSubmit.co** | Envoi des emails du formulaire de contact vers `contact@entrepriseinformatique.ci` |
| **WhatsApp API** | Boutons de contact direct via `wa.me/2250501657777` |
| **Unsplash / Pinimg** | Images d'illustration (CDN) |
| **TanStack Query** | Gestion des données côté client (fourni par le template) |

---

## 3. Structure du projet

```text
/dev-server
├── public/                        # Fichiers statiques servis à la racine
│   ├── favicon.png                # Favicon 150 × 150 px
│   ├── robots.txt                 # Instructions pour les robots d'indexation
│   ├── sitemap.xml                # Sitemap statique pour Google Search Console
│   └── .htaccess                  # Réécriture SPA pour Apache
├── src/
│   ├── assets/
│   │   └── ei.png                 # Logo de l'entreprise (fond blanc)
│   ├── components/
│   │   └── SiteApp.jsx            # Application principale (2004 lignes)
│   ├── routes/
│   │   ├── __root.tsx             # Layout racine (Head, scripts, erreurs)
│   │   ├── index.tsx              # Route "/" (accueil)
│   │   ├── $.tsx                  # Route "catch-all" pour toutes les URL profondes
│   │   └── sitemap[.]xml.ts       # Sitemap dynamique (route API TanStack)
│   ├── router.tsx                 # Configuration TanStack Router
│   ├── server.ts                  | Point d'entrée SSR (wrapper d'erreur)
│   ├── start.ts                   | Configuration TanStack Start
│   └── styles.css                 | Feuille de styles globale (Tailwind v4)
├── package.json
├── vite.config.ts
└── README.md                      # Ce fichier
```

---

## 4. Pages et routes

Le site utilise un **router côté client** (`window.history.pushState`) combiné à une **route catch-all TanStack** (`$.tsx`) pour permettre le chargement direct de n'importe quelle URL.

| URL | Page | Objectif |
|-----|------|----------|
| `/` | Accueil | Hero, chiffres clés, services, abonnements, références, audit |
| `/abonnements` | Packs d'infogérance | Essentiel, Sérénité, Premium + audit |
| `/services` | Liste des services | Grille de tous les services |
| `/a-propos` | L'entreprise | Présentation, valeurs, équipe, CTA |
| `/contact` | Formulaire de contact | Formulaire envoyé à `contact@entrepriseinformatique.ci` |
| `/services/infogerance` | Fiche service | Infogérance & sécurité informatique |
| `/services/support-informatique` | Fiche service | Support & Helpdesk |
| `/services/maintenance-informatique` | Fiche service | Maintenance préventive & curative |
| `/services/reseaux-infrastructure` | Fiche service | Réseaux & infrastructure |
| `/services/cybersecurite` | Fiche service | Cybersécurité & ransomware |
| `/services/cloud-microsoft-365` | Fiche service | Cloud & Microsoft 365 |
| `/services/telephonie-ip` | Fiche service | Téléphonie IP & VoIP |
| `/services/developpement-logiciel-web` | Fiche service | Développement web & logiciel |
| `/services/ia-et-data` | Fiche service | IA & Data Analytics |
| `/services/devsecops-automatisation` | Fiche service | DevSecOps & automatisation |
| `/services/sauvegarde-plan-secours` | Fiche service | Sauvegarde & PCA/PRA |
| `/services/materiel-informatique` | Fiche service | Vente & installation matériel |
| `/services/integration-erp-crm-abidjan` | Fiche service | Intégration ERP/CRM |
| `/services/consultant-seo-sea-referencement-local-abidjan` | Fiche service | SEO/SEA & référencement local |
| `/services/vente-installation-starlink-abidjan` | Fiche service | Vente & installation Starlink V4/Mini |
| `/blog/guide-starlink-cote-divoire` | Article guide | Guide complet Starlink en Côte d'Ivoire |
| `/sitemap.xml` | Sitemap dynamique | Généré automatiquement depuis `services` et `articles` |

---

## 5. Fonctionnalités clés

### 5.1 Header et navigation

- **Barre supérieure fixe** : numéro de téléphone `+225 05 01 65 7777` (15 px sur mobile, 14 px sur desktop).
- **Header fixe** sur desktop, mobile et tablette, avec fond blanc et `backdrop-blur`.
- **Menu mobile plein écran** (hauteur 100 %, fond blanc, z-index isolé) pour éviter les problèmes de transparence.
- **Navigation principale** : Accueil, Nos Offres, Nos Services, L'entreprise, Contact.

### 5.2 Hero

- Titre : **« Votre Partenaire Informatique d'Excellence en Côte d'Ivoire »**.
- Description : maintenance, cybersécurité, réseaux, infogérance et vente de matériel haut de gamme.
- CTA : "Demander un Audit", "WhatsApp Direct", "Voir nos Abonnements".

### 5.3 Sections de la page d'accueil

- Chiffres clés (15+ ans, 500+ PME, 360° IT, 99.9 % disponibilité).
- Présentation de l'entreprise et de son expertise nationale.
- Grille de 15 services informatiques avec cartes cliquables.
- Packs d'infogérance (Essentiel, Sérénité, Premium).
- Section "Notre quotidien à vos côtés" avec images et descriptions.
- Section Audit Informatique (CTA vers contact).
- Bandeau de logos partenaires défilant (Goethe, Jumia, INP-HB, Caterpillar, HP, Kaspersky, etc.).
- Pied de page avec liens vers tous les services, coordonnées et CTA.

### 5.4 Boutons fixes (mobile)

- **Bouton WhatsApp** en bas à droite avec le texte **« Contactez-nous »**.
- **Bouton Appel** en bas à gauche affichant le numéro de téléphone.
- Ces boutons sont masqués sur desktop (`lg:hidden`).

### 5.5 Formulaire de contact

- Envoi asynchrone (AJAX) via **FormSubmit.co** vers `contact@entrepriseinformatique.ci`.
- URL de l'endpoint : `https://formsubmit.co/ajax/contact@entrepriseinformatique.ci`.
- Soumission sans rechargement de page.
- Affichage d'un message de succès après envoi.
- Champs : Prénom, Nom, Entreprise, Email, Besoin spécifique, Message.
- Le sujet peut être pré-rempli par l'URL (`?subject=...`).

### 5.6 Fiches services et articles

Chaque service dispose d'une page dédiée avec :

- Image d'entête avec titre et description longue.
- Section "Fonctionnalités et Avantages" avec 4 points clés.
- Sections personnalisées (ex. modèles Starlink V4/Mini).
- CTA "Profitez d'un Audit Informatique".
- Services complémentaires suggérés.
- CTA de contact / WhatsApp.
- FAQ en accordéon (5 questions/réponses SEO).

---

## 6. SEO et référencement

### 6.1 Balises dynamiques

Un `useEffect` met à jour à la volée :

- `<title>`
- `<meta name="description">`
- `<link rel="canonical">`
- Open Graph (`og:title`, `og:description`, `og:url`)

Les titres et descriptions sont définis par service et par article.

### 6.2 Sitemap

- **Sitemap dynamique** : `https://entrepriseinformatiqueci.lovable.app/sitemap.xml` (route TanStack API).
- **Sitemap statique** : `public/sitemap.xml` pour le domaine cible `https://entrepriseinformatique.ci`.
- **21 URL** indexées : accueil, offres, services, à propos, contact, 15 services et 1 guide.
- Référencé dans `public/robots.txt`.

### 6.3 Fichier robots.txt

Autorise tous les robots majeurs (Googlebot, Bingbot, Twitter, Facebook) et pointe vers le sitemap.

### 6.4 Référencement local

- Adresse répétée : **Angré Star 14, Abidjan, Côte d'Ivoire**.
- Numéro de téléphone local : **+225 05 01 65 7777**.
- Email : **contact@entrepriseinformatique.ci**.
- Contenu optimisé pour les requêtes locales : "Abidjan", "Côte d'Ivoire", "Angré Star 14".

### 6.5 Hébergement Apache / SPA

Le fichier `public/.htaccess` redirige toutes les requêtes vers `index.html` tout en servant directement les fichiers réels (sitemap, robots, favicon, assets). Il active aussi la compression Gzip et le cache des ressources statiques.

> **Important** : pour un déploiement Apache pur, le projet doit être préalablement exporté en build statique (HTML) afin qu'un fichier `index.html` existe à la racine.

---

## 7. Responsive design

Le site est entièrement responsive :

- **Mobile first** : optimisé pour 320 px et plus.
- **Breakpoints Tailwind** : `sm`, `md`, `lg`, `xl`.
- Textes non tronqués, retours à la ligne automatiques (`overflow-wrap`, `break-word`).
- Tailles de police adaptées aux écrans (ex. titre hero de 2 rem sur mobile à 8 rem sur desktop).
- Menu mobile plein écran.
- Boutons fixes adaptés aux petits écrans.
- Optimisations tactiles Android / iOS (`touch-action`, suppression du tap-highlight).

---

## 8. Identité visuelle

- **Couleur primaire** : rouge `#DC2626` (red-600 Tailwind).
- **Couleurs de fond** : slate-900 (header top), blanc (contenu principal), slate-950 (footer).
- **Typographie** : police sans-serif par défaut (Tailwind), graisse élevée pour les titres.
- **Logo** : `src/assets/ei.png` importé localement, affiché avec un fond blanc (`bg-white p-1`) et des coins arrondis.
- **Favicon** : `public/favicon.png`, 150 × 150 px.

---

## 9. Commandes disponibles

```bash
# Installer les dépendances
bun install
# ou
npm install

# Lancer le serveur de développement
bun run dev
# ou
npm run dev

# Construire le projet (SSR/edge par défaut via TanStack Start)
bun run build
# ou
npm run build

# Lancer le linter
bun run lint

# Formater le code
bun run format
```

---

## 10. Déploiement

### 10.1 Lovable (par défaut)

Le projet est initialement déployé sur Lovable et accessible via l'URL de preview et l'URL publique.

- **Preview** : `https://id-preview--77b96ec7-cbe8-430d-a2c2-dbeec22369bf.lovable.app`
- **Production** : `https://entrepriseinformatiqueci.lovable.app`

### 10.2 Vercel / GitHub

Le projet est compatible avec les déploiements modernes (Vercel, GitHub Pages, Netlify) grâce à :

- Import local du logo (`src/assets/ei.png`).
- Utilisation de routes catch-all TanStack Router.
- Fichiers statiques dans `public/`.

### 10.3 Apache (hébergement mutualisé)

Pour un hébergement Apache classique :

1. Générer un build statique produisant un `index.html` à la racine.
2. Déployer le contenu du build sur le serveur.
3. Vérifier que `mod_rewrite` et `mod_filter` sont activés.
4. Le `.htaccess` présent dans `public/` gère le reste.

---

## 11. Coordonnées de l'entreprise

- **Nom** : Entreprise informatique
- **Adresse** : Angré Star 14, Abidjan, Côte d'Ivoire
- **Téléphone** : +225 05 01 65 7777
- **Email** : contact@entrepriseinformatique.ci
- **WhatsApp** : +225 05 01 65 7777 (via `wa.me/2250501657777`)

---

## 12. Notes d'entretien

- **Mettre à jour le sitemap** : les routes sont centralisées dans `src/components/SiteApp.jsx` (`services` et `articles`). Modifiez ces tableaux pour ajouter/supprimer des pages ; le sitemap dynamique (`src/routes/sitemap[.]xml.ts`) et le sitemap statique (`public/sitemap.xml`) doivent être mis à jour manuellement si nécessaire.
- **Mettre à jour le contenu** : le texte SEO, les FAQ et les descriptions des services sont dans `src/components/SiteApp.jsx`.
- **Mettre à jour les images** : les images de service proviennent d'Unsplash ; elles peuvent être remplacées par des images locales dans `src/assets/` ou `public/`.
- **Formulaire** : si FormSubmit.co change son endpoint ou ses règles, mettre à jour l'URL dans `handleSubmit` du formulaire de contact.

---

## 13. Résumé de la stack en une ligne

> **React 19 + TanStack Start + TanStack Router + Tailwind CSS 4 + Vite**, hébergé sur Lovable, avec sitemap SEO, formulaire FormSubmit et routing SPA compatible Apache/Vercel.
