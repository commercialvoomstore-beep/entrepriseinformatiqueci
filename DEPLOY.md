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

## 2. Envoi des e-mails (Microsoft 365)

Le formulaire de contact envoie ses e-mails avec l'API Microsoft Graph (voir
`src/lib/email-templates/send-email.ts`). Un administrateur Microsoft 365 doit
faire la configuration une seule fois.

### a. Créer l'application dans Microsoft Entra

1. https://entra.microsoft.com → **Inscriptions d'applications** → **Nouvelle
   inscription** (ex. « Site web - formulaire de contact », locataire unique,
   sans URI de redirection).
2. Sur la page **Vue d'ensemble**, notez l'**ID d'application (client)** et
   l'**ID de l'annuaire (locataire)**.
3. **Certificats et secrets** → **Nouveau secret client**. Copiez la **Valeur**
   (pas l'ID du secret) : elle n'est affichée qu'une fois. Notez sa date
   d'expiration : après cette date le formulaire n'envoie plus rien.

### b. Autoriser l'envoi depuis la seule boîte du site

La permission `Mail.Send` accordée dans Entra permet à l'application d'envoyer
au nom de **toutes** les boîtes du locataire. Pour la limiter à une boîte,
n'ajoutez **aucune** permission dans Entra et attribuez le droit dans Exchange
Online (PowerShell). L'« ID d'objet » demandé est celui visible dans
**Applications d'entreprise** (et non dans Inscriptions d'applications).

```powershell
Install-Module ExchangeOnlineManagement -Scope CurrentUser
Connect-ExchangeOnline

New-ServicePrincipal -AppId "<ID client>" -ObjectId "<ID objet (Applications d'entreprise)>" -DisplayName "Site web contact"
New-ManagementScope -Name "Boite contact du site" -RecipientRestrictionFilter "PrimarySmtpAddress -eq 'contact@entrepriseinformatique.ci'"
New-ManagementRoleAssignment -App "<ID client>" -Role "Application Mail.Send" -CustomResourceScope "Boite contact du site"

# Vérification : InScope doit valoir True
Test-ServicePrincipalAuthorization -Identity "<ID client>" -Resource contact@entrepriseinformatique.ci
```

La prise en compte peut prendre de 30 minutes à 2 heures.

### c. Variables à renseigner dans Coolify (runtime uniquement)

| Variable           | Valeur |
|--------------------|--------|
| `MS_TENANT_ID`     | ID de l'annuaire (locataire) |
| `MS_CLIENT_ID`     | ID d'application (client) |
| `MS_CLIENT_SECRET` | Valeur du secret client |
| `MS_SENDER`        | `contact@entrepriseinformatique.ci` |

`MS_SENDER` peut être une boîte partagée. Le nom affiché aux destinataires est
celui de la boîte dans Microsoft 365. Sans ces variables, le site fonctionne
mais le formulaire renvoie une erreur au visiteur. Les anciennes variables
`SMTP_*` ne sont plus lues.

Si `contact@entrepriseinformatique.ci` est un **alias** d'une autre boîte,
mettez l'adresse **principale** de cette boîte dans `MS_SENDER` et dans le
filtre `PrimarySmtpAddress` ci-dessus. Pour classer les demandes du site,
créez dans Outlook une règle « l'objet contient `[Entreprise informatique]` »
→ déplacer dans un dossier ou appliquer une catégorie.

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
