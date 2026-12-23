# Déploiement sur Coolify (VPS Hostinger)

Ce projet est une application Next.js standard (App Router, sortie `standalone`),
prête à être déployée comme n'importe quel service Docker dans Coolify.

## 1. Créer le service dans Coolify

1. Dans Coolify, créez une nouvelle **Application** à partir de ce dépôt Git,
   sur la branche à déployer (ex. `claude/nextjs-migration`, ou `main` une
   fois la migration mergée).
2. Build Pack : choisissez **Dockerfile** (le `Dockerfile` à la racine du
   projet est déjà prêt — multi-stage, image finale légère basée sur
   `oven/bun:1-alpine`).
3. Port exposé : **3000** (défini par `EXPOSE 3000` dans le Dockerfile).

## 2. Variables d'environnement

Le formulaire de contact envoie ses e-mails via SMTP (voir
`src/lib/email-templates/send-email.ts`). Renseignez dans Coolify :

| Variable    | Exemple                        | Obligatoire |
|-------------|---------------------------------|-------------|
| `SMTP_HOST` | `smtp.votre-fournisseur.com`    | Oui |
| `SMTP_PORT` | `587`                           | Oui |
| `SMTP_USER` | `contact@entrepriseinformatique.ci` | Oui |
| `SMTP_PASS` | (mot de passe / clé API SMTP)   | Oui |
| `SMTP_FROM` | `Entreprise informatique <noreply@entrepriseinformatique.ci>` | Non (valeur par défaut déjà correcte) |

Sans ces variables, le site fonctionne normalement mais le formulaire de
contact renverra une erreur claire au visiteur plutôt que de planter.

Voir `.env.example` pour la liste complète.

## 3. Domaine

Pointez votre domaine `www.entrepriseinformatique.ci` vers le service Coolify
(Coolify gère automatiquement le certificat TLS via Let's Encrypt si vous
utilisez son proxy intégré).

## 4. Déploiements suivants

Chaque push sur la branche surveillée déclenche automatiquement un nouveau
build + déploiement dans Coolify (webhook Git standard), sans configuration
supplémentaire.

## 5. Healthcheck Coolify

L'image inclut `curl`, requis par le healthcheck par défaut de Coolify
(`GET http://localhost:3000/`). Vous pouvez donc activer le healthcheck dans
les réglages du service sans configuration supplémentaire — Coolify
détectera correctement un conteneur bloqué ou planté, et annulera un
déploiement défaillant au lieu de laisser passer un conteneur qui ne répond
plus.

## Notes techniques

- Le build (`bun run build`) produit une sortie Next.js `standalone` : le
  conteneur final ne contient que `server.js` + les fichiers statiques
  nécessaires, pas le code source ni les `node_modules` complets.
- Toutes les 115 pages de services (27 catégories + 88 sous-pages) ainsi que
  les pages boutique sont pré-générées statiquement au build
  (`generateStaticParams`) pour des temps de réponse optimaux.
- Le sitemap (`/sitemap.xml`) et les métadonnées SEO par page sont générés
  automatiquement à partir des mêmes données que l'ancien site
  (`src/lib/seo-meta.ts`, `src/lib/known-paths.ts`).
