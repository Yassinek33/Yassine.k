<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# DermoCheck – prévention dermatologique assistée par IA

Ce dépôt contient l'application React/Vite utilisée dans AI Studio pour proposer un pré-diagnostic dermatologique guidé. Elle combine un questionnaire dynamique propulsé par Gemini, un dictionnaire médical, un blog d'éducation thérapeutique et un moteur de recherche de dermatologues basé sur Google Maps.

View your app in AI Studio: https://ai.studio/apps/drive/1bgLmPGjl9FSDlCQitgXqQmeAOuPeRGPY

## Fonctionnalités clés

- **Parcours sécurisé adultes/mineurs** : `MinorCheckPopup` impose la sélection d'un profil et les règles définies dans `utils/userAccess.ts` cachent automatiquement les pages sensibles (auto-analyse) pour les mineurs.
- **Questionnaire médical structuré** : `Questionnaire.tsx` orchestre l'entretien (jusqu'à 28 étapes) avec rappels UX (focus management, bannière d'avertissement, pop-up médical obligatoire).
- **Recherche de dermatologues** : `DermatologistFinder` + `DermatologistListPage` consomment `searchDermatologistsWithMaps` pour fournir des résultats contextualisés à partir d'un pays, d'une ville ou de la géolocalisation.
- **Contenus éducatifs** : `DictionaryPage`, `BlogPage`, `AboutPage` et `InfoPage` offrent des ressources (articles, FAQ, lexique) entièrement configurables via `appConfig`.
- **Identité de marque cohérente** : entête responsive, tiroir mobile, footer légal et palette verte menthe (`appConfig.app.theme`) assurent une expérience homogène.

## Architecture rapide

| Chemin | Rôle |
|-------|------|
| `App.tsx` | Router interne, gestion du profil et de la navigation. |
| `components/*` | Pages (Home, About, Blog…), UI (popups, formulaires, finder…). |
| `Questionnaire.tsx` | Gestion fine du dialogue avec Gemini (messages, uploads, étapes, avertissements). |
| `services/geminiService.ts` | Wrapper autour de l'API Gemini/Maps. |
| `config.ts` | Configuration éditoriale des pages, textes légaux, navigation. |
| `utils/userAccess.ts` | Règles de conformité pour les profils utilisateur. |

## Configuration & exécution locale

**Prérequis** : Node.js 18+ et un compte Google AI Studio.

1. Installer les dépendances
   ```bash
   npm install
   ```
2. Créer un fichier `.env.local` et définir la clé publique utilisée dans le bundle :
   ```bash
   VITE_GEMINI_API_KEY=sk-...
   # (Optionnel) clé Google Maps Static pour afficher les mini-cartes dans les fiches dermatos
   VITE_GOOGLE_MAPS_STATIC_API_KEY=AIza...
   ```
3. Lancer l'application Vite
   ```bash
   npm run dev
   ```
4. (Optionnel) Construire pour la prod
   ```bash
   npm run build && npm run preview
   ```

## Tests & assurance qualité

- **Tests unitaires** :
  ```bash
  npm run test
  ```
  Cette commande exécute Vitest et couvre notamment la logique de conformité (`utils/userAccess.ts`).
- **Vérifications manuelles suggérées** :
  1. Démarrer l'app sans profil → le modal `MinorCheckPopup` doit bloquer la navigation.
  2. Choisir « mineur » → seul le parcours « Trouver un dermato » reste accessible (pas d'accès à l'auto-analyse).
  3. Lancer le questionnaire en profil adulte → l'avertissement médical pleine page doit s'afficher avant la première question.
 4. Tester la recherche de dermatologues avec une ville valide et un fallback sur la géolocalisation.

## Déploiement (Vercel ou autre hébergeur statique)

- Vercel expose automatiquement les variables commençant par `VITE_` au bundle côté client. Ajoutez donc `VITE_GEMINI_API_KEY` (obligatoire) et éventuellement `VITE_GOOGLE_MAPS_STATIC_API_KEY` dans l'onglet *Environment Variables* du projet.
- Si aucune clé Gemini n'est configurée, l'application reste visible mais les fonctionnalités IA (questionnaire, recherche de spécialistes) affichent un message d'erreur explicite au lieu de casser le rendu. Cela facilite le debug des environnements sans secrets.
- Le build s'effectue via `npm run build` (adapter le *Build Command* Vercel si besoin) et le dossier `dist/` est servi en statique.
- Le dépôt inclut `vercel.json` qui force Vercel à exécuter `npm run build` et à publier `dist/`. Cela évite les déploiements "bruts" du code source (cause classique de page blanche car le navigateur tente alors de charger directement `index.tsx`).
- Une *Error Boundary* globale capture les erreurs runtime (clé API absente, stockage bloqué, extensions agressives) et affiche un message clair plutôt qu'un écran vierge.

## Notes de conformité et accessibilité

- Les avertissements médicaux sont affichés à la fois sur la page d'accueil (`config.ts`) et dès l'entrée dans le questionnaire.
- Aucune donnée utilisateur n'est stockée localement au-delà du profil (localStorage) strictement nécessaire pour rappeler l'état adulte/mineur, et l'accès à ce stockage est encapsulé dans `utils/storage.ts` afin d'éviter tout plantage lorsque le navigateur le bloque.
- Les composants critiques (questionnaire, finder) sont pilotables au clavier et annoncent les changements de focus après chaque réponse.
