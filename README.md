# Teranga Blog

Application web front-end développée avec **React** et **React Router**, dédiée à la consultation d'articles, à la gestion de favoris, à la découverte des auteurs, à l'ajout de commentaires et à un espace lecteur simulé.

## Fonctionnalités

- **Accueil** : présentation du blog, mise en avant d'articles et compteur synchronisé des favoris.
- **Articles** : affichage de la liste des articles avec filtrage par recherche et accès au détail de chaque article.
- **Détail d'un article** : lecture complète, ajout/retrait aux favoris, consultation des commentaires et ajout d'un nouveau commentaire avec validation.
- **Auteurs** : liste des auteurs et vue dédiée présentant la fiche d'un auteur et ses articles.
- **Favoris** : consultation des articles enregistrés et retrait rapide depuis la liste ou la barre de navigation.
- **Connexion & Mon espace** : connexion simulée d'un utilisateur et accès à son espace personnel.
- **Page 404 (`Introuvable`)** : gestion des routes inconnues avec retour vers l'accueil.

## Stack technique

- **React** (composants fonctionnels, hooks `useState`, `useEffect`, `useOutletContext`)
- **React Router** (`createBrowserRouter` / `RouterProvider`, `LayoutPrincipal`, `Outlet`, `NavLink`, `Link`)
- **CSS (`src/index.css`)** : variables CSS, mise en page responsive en grille, états interactifs et accessibilité clavier (`:focus-visible`)

## Déploiement en ligne

Application déployée sur Vercel : [https://teranga-blog-seye.vercel.app/](https://teranga-blog-seye.vercel.app/)

## Installation et lancement

```bash
npm install
npm run dev