# YOUNIAF GAMES — Phase 1

**L’Afrique qui pense, crée et joue.**

Cette archive contient les fichiers sources et les illustrations de la première phase de la plateforme. Ce n’est pas une application à installer sur Android ni une page à ouvrir par double-clic : un environnement de développement est nécessaire pour la lancer hors de Lovable.

## Ce qui est inclus

- Accueil et illustrations originales.
- Catalogue de 40 emplacements : 10 jeux annoncés et 30 emplacements sans nom ni mécanique inventée.
- Recherche, filtres par univers et disponibilité, tri et affichage progressif.
- Fiches des dix jeux annoncés et pages des quatre univers.
- Présentation de la marque, classement sans scores fictifs et navigation adaptée aux téléphones.
- Tests des règles du catalogue.

## Ce qui n’est pas encore développé

Les jeux jouables, les comptes, les sauvegardes, les favoris, l’administration et les classements alimentés par des parties réelles appartiennent aux phases suivantes. Aucun service Cloud, aucune base de données et aucun paiement ne sont connectés. Les boutons de jeu sont volontairement désactivés et la connexion explique que l’espace joueur est à venir.

Les descriptions et les illustrations présentent les projets ; elles ne constituent pas des captures de jeux existants. Les règles, durées, difficultés et nombres de joueurs restent à préciser.

## Tester dans Lovable

1. Sur l’accueil, cliquez sur **Explorer les jeux**.
2. Recherchez **Africa Food** ou **Baccalauréat**.
3. Sélectionnez un univers puis un statut. Le filtre **Disponible** ne doit afficher aucun jeu pour le moment.
4. Essayez le tri **De A à Z** et **Afficher plus de jeux**.
5. Ouvrez une fiche : le jeu est présenté, mais ne peut pas encore être lancé.
6. Sur téléphone, ouvrez le menu puis visitez les quatre univers, la présentation et le classement.

## Lancement sur un ordinateur — pour la personne technique

Prérequis : Bun récent. Une connexion Internet est nécessaire pour télécharger les dépendances et les polices.

Depuis le dossier décompressé :

```sh
bun install --frozen-lockfile
bun run dev
```

Ouvrir ensuite l’adresse locale indiquée dans le terminal. Aucun fichier de secrets n’est nécessaire pour la phase 1.

Tests :

```sh
bunx vitest run src/test/catalog.test.ts src/test/app-routing.test.tsx --maxWorkers=2
```

La configuration utilise React 19, TypeScript, TanStack Start, Tailwind CSS v4 et Vite. Le déploiement par défaut cible Cloudflare via la configuration Lovable. Une publication reste nécessaire pour rendre le site accessible au public : extraire cette archive ne publie pas la plateforme.

## Organisation

- `src/routes/` : pages et navigation.
- `src/components/platform/` : catalogue, cartes et éléments partagés.
- `src/data/games.ts` : collection et filtres.
- `src/assets/` : illustrations incluses dans l’archive.
- `src/styles.css` : identité visuelle et adaptations aux écrans.
- `src/test/` : tests.

L’archive ne contient ni dépendances installées, ni fichiers compilés, ni historique Git, ni secrets.
