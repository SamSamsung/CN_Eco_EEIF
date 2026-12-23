# CN Eco — EEIF (Camps éco-responsables)

Application web de préparation et de suivi des engagements éco-responsables pour les camps des **Éclaireuses Éclaireurs Israélites de France (EEIF)**.

## Fonctionnalités

- **Identité visuelle inspirée de `eeif.org`** et nom du site centralisé dans `src/config.ts` (`APP_CONFIG.APP_NAME`).
- **Authentification & contrôle d'accès par rôle** (`CDC`, `QG_ADMIN`, `AUTRE`) avec comptes de démonstration rapides (*Sarah Cohen — CDC Avant le camp*, *Noam Lévy — CDC Après le camp*, *Admin QG EEIF — QG_ADMIN*) et écran d'accès restreint pour les autres rôles.
- **Phase « Avant le camp » (CDC)** :
  - Bandeau d'accès rapide vers la **fiche-guide bons de commande** (tiroir latéral imprimable).
  - 6 modules thématiques (*Bois*, *Feu / Gaz*, *Eau*, *Alimentation*, *Goodies / Matos*, *Déchets*) avec transition de fond lente et immersive (Framer Motion).
  - Règles métier strictes : **exactement 10 missions** sélectionnées au total et **au minimum 1 mission dans chacun des 6 modules**, avec jauge globale persistante (`10 → 0`).
  - Ajout de **missions personnalisées** dans chaque module.
- **Phase « Après le camp » (CDC)** : tableau de bord des 10 missions regroupées par module ; pour faire évoluer une progression, le CDC doit **prendre une photo, ajouter une vidéo ou importer un fichier justificatif** et proposer un pourcentage, avec suivi clair du statut (*En attente de validation* / *Validée par le QG*) et bouton de réinitialisation vers « Avant le camp ».
- **Vue « QG » (`QG_ADMIN`)** : suivi en temps réel de tous les CDC, consultation des preuves photo/vidéo/fichiers en plein écran (avec lecteur vidéo intégré), **validation ou ajustement libre du pourcentage d'avancement** (ex. CDC propose 50 %, QG valide 40 %) avec commentaire, modale d'aperçu imprimable et export JSON / Markdown.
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
