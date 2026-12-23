# CN Eco — EEIF (Camps éco-responsables)

Application web de préparation et de suivi des engagements éco-responsables pour les camps des **Éclaireuses Éclaireurs Israélites de France (EEIF)**.

## Fonctionnalités

- **Identité visuelle inspirée de `eeif.org`** et nom du site centralisé dans `src/config.ts` (`APP_CONFIG.APP_NAME`).
- **Authentification Passeport EI & dossiers partagés par camp (`BC` / `BM`)** : connexion via email ou identifiant Passeport EI ; chaque compte `CDC` ou `ANIMATEUR` est relié à un camp nommé automatiquement `BC 1`, `BC 2`, `BM 1`, `BM 2`… selon le nombre de camps. Tous les animateurs d’un même camp modifient les mêmes missions en continu avec sauvegarde partagée.
- **Comptes de démonstration rapides** : *Sarah Cohen* (`CDC · BM 1`) et *Yohann Sebban* (`Animateur · BM 1`) sur le même camp pour tester la collaboration, *Noam Lévy* (`CDC · BC 1`, Après le camp) et *Admin QG EEIF* (`QG_ADMIN`).
- **Phase « Avant le camp » (Équipe camp)** :
  - Bandeau d'accès rapide vers la **fiche-guide bons de commande** (tiroir latéral imprimable).
  - 6 modules thématiques (*Bois*, *Feu / Gaz*, *Eau*, *Alimentation*, *Goodies / Matos*, *Déchets*) avec transition de fond lente et immersive (Framer Motion) et logos dédiés par mission.
  - Règles métier strictes : **exactement 10 missions** sélectionnées au total et **au minimum 1 mission dans chacun des 6 modules**, avec jauge globale persistante (`10 → 0`).
  - Ajout de **missions personnalisées** dans chaque module.
- **Phase « Après le camp » (Équipe camp)** : tableau de bord des 10 missions regroupées par module ; pour faire évoluer une progression, un membre du camp doit **prendre une photo, prendre une vidéo (caméra directe) ou importer un fichier justificatif** et proposer un pourcentage, avec suivi clair du statut (*En attente de validation* / *Validée par le QG*) et bouton de réinitialisation vers « Avant le camp ».
- **Vue « QG » (`QG_ADMIN`)** : suivi national par camp (`BC` / `BM`) avec toute l’équipe d’animation, consultation des preuves photo/vidéo/fichiers en plein écran, **validation ou ajustement libre du pourcentage d'avancement** (ex. camp propose 50 %, QG valide 40 %) avec commentaire, attribution du **Label Éco QG**, modale d'aperçu imprimable et export JSON / Markdown.
- **Compétition & Classement inter-camps (`/ 100`) par branche** : leaderboard accessible depuis chaque compte (CDC, Animateur, QG) classant séparément les camps **BC (Branche Cadette)** et **BM (Branche Moyenne)** sur 100 selon la progression globale validée ; le camp gagnant labélisé Éco par le QG débloque le sceau officiel et l’**écusson brodé « Routard 2026 »** pour tous les animateurs du camp.
- **Couche d'abstraction `src/services/db.ts`** : persistée dans `localStorage` pour le prototype et prête à être connectée à Supabase ou Firebase.

## Lancer en local

```bash
npm install
npm run dev
```

## Build & Lint

```bash
npm run build
npm run lint
```
