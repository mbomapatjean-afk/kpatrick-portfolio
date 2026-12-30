# K. Patrick Konan — Portfolio

Portfolio personnel migré vers **Next.js App Router**, **TypeScript**, **Tailwind CSS v4** et **Motion**. Le style CSS historique a été conservé comme base afin de préserver l'identité visuelle d'origine, en particulier la section `#home` et son illustration SVG en briques de verre.

## Prérequis

- Node.js 20.9 ou supérieur (Node.js 22 recommandé)
- pnpm 10+

## Installation et lancement

```bash
pnpm install
pnpm dev
```

Ouvre ensuite <http://localhost:3000>.

## Vérifications

```bash
pnpm lint
pnpm typecheck
pnpm build
```

## Déploiement sur GitHub et Vercel

1. Crée un dépôt GitHub et pousse le contenu de ce dossier à la racine du dépôt.
2. Dans Vercel, importe le dépôt GitHub.
3. Laisse le framework détecté sur **Next.js**.
4. Conserve les commandes par défaut (`pnpm install`, `pnpm build`) et le dossier de sortie par défaut.
5. Déploie. Aucun serveur SMTP, Gmail API, OAuth, fournisseur d'e-mail ou base de données n'est requis.

Vercel détecte et déploie les applications Next.js directement. Documentation : <https://vercel.com/docs/frameworks/full-stack/nextjs>.

## Coordonnées de contact

Les coordonnées utilisées sont reprises des fichiers sources :

- E-mail : `konankouadiopatrick` + `@gmail.com`
- WhatsApp : indicatif `225` + numéro `0747973705`

Les liens sont assemblés côté navigateur pour éviter de placer l'adresse complète dans le HTML initial. **Ce n'est pas un mécanisme de confidentialité** : toute donnée envoyée au navigateur peut être retrouvée. Les visiteurs utilisent leur propre application e-mail via `mailto:` ; aucun message n'est envoyé par le serveur du portfolio.

## Images et vidéo

Les fichiers sources référencent `images/patrick-konan.jpg` et `media/short_introduction.mp4`, mais ces médias n'étaient pas présents parmi les fichiers fournis pour la migration. Le projet affiche donc un avatar typographique et un emplacement de vidéo plutôt que des médias cassés ou inventés.

Pour ajouter tes vrais médias :

- portrait : place ton fichier dans `public/images/patrick-konan.jpg`, puis remplace le bloc `.portrait-placeholder` dans `src/app/page.tsx` par une image `next/image` ;
- vidéo : place ton fichier dans `public/media/short_introduction.mp4`, puis remplace `.video-placeholder` par un élément `<video controls>` avec cette source.

Le favicon JPEG référencé par le site d'origine n'était pas non plus fourni ; ajoute-le sous `public/favicon.ico` ou configure un fichier d'icône dans `src/app`.

## Sécurité

Les en-têtes de sécurité sont configurés dans `next.config.ts`. HSTS est ajouté uniquement dans l'environnement Vercel, où le site est servi en HTTPS. La CSP autorise les scripts inline nécessaires au fonctionnement/hydratation de Next.js ; cette concession est explicitée plutôt que de prétendre appliquer une politique sans exception. Aucun script tiers, tracker, formulaire serveur ou secret n'est requis.

## Version de Next.js

Le projet utilise Next.js **16.5.3**, correctif de maintenance plus récent que la version 16.5.2 initialement ciblée. Vérifie les mises à jour de sécurité avant chaque déploiement.
