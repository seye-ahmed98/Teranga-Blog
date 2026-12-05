# Journal de bord — Teranga Blog

Ce fichier résume les questions que j'ai posées à l'IA (en dehors du CSS) pendant la réalisation de **Teranga Blog**, ce que j'ai compris et ce que j'ai codé moi-même.

| Date | Question posée | Ce que tu as retenu | Ce que tu as écrit toi-même |
| :--- | :--- | :--- | :--- |
| Étape 1 (28 Novembre 2026) | Comment faire une carte d'article avec les props sans modifier l'objet de départ ? | Un composant en PascalCase reçoit les données par props et ne doit pas les modifier directement. | `ArticleCard.jsx` et l'affichage de base des cartes. |

| Étape 2 (28 Novembre 2026) | Où mettre l'état des favoris et comment ajouter ou retirer un favori sans modifier le tableau ? | Il faut garder l'état dans le parent, calculer le compteur avec `.length` au lieu d'un autre état, et utiliser `.filter()` ou `[...]` pour créer un nouveau tableau. | L'état des favoris, la fonction pour ajouter/retirer un favori et le compteur. |

| Étape 3 (1 Décembre 2026) | Comment faire un champ contrôlé, valider un formulaire de commentaire et éviter les problèmes de `key` dans une liste ? | Il faut lier `value` et `onChange` à un état, mettre une `key` unique comme `id` (pas l'index), vérifier les champs avant d'ajouter et vider le formulaire après. | `BarreRecherche.jsx`, `ListeArticles.jsx`, `CommentaireForm.jsx`, `ListeCommentaires.jsx` et la vérification du format des favoris. |

| Étape 4 (03 Décembre 2026) | Comment gérer le chargement, l'erreur (dont le 404) et l'annulation avec `fetch` et `AbortController` ? | `fetch` ne déclenche pas d'erreur tout seul sur un 404 (il faut vérifier `response.ok`), et `AbortController` sert à annuler une requête quand on quitte ou change de page. | `EtatRequete.jsx` et les appels `fetch` avec `useEffect` et `AbortController` dans les pages. | Cette partie je ne l'ai toujours pas maitrisée j'ai demandé à l'IA de me donner un exemple que j'ai modifié après.

| Étape 5 (Déc. 2026) | Comment partager les favoris depuis le layout aux autres pages et récupérer l'id dans l'URL ? | Le layout passe les données avec `<Outlet context={{ ... }} />`, les pages les récupèrent avec `useOutletContext()`, `NavLink` évite de recharger la page et `useParams()` donne un texte (`string`). | `router.jsx`, `LayoutPrincipal.jsx`, `Favoris.jsx`, `Introuvable.jsx`, les liens `<Link>` et `useParams()`. | Cette partie aussi c'est IA qui me l'a donnée vu que je ne l'ai toujours pas maitrisée malgré que ça je continue à les apprendre.

| Étape 6 (Déc. 2026) | Comment faire une fausse connexion et bloquer `MonEspace` si on n'est pas connecté ? | On peut garder l'état de connexion et la fonction `connecter` dans le layout via `useOutletContext()`, et rediriger vers `/connexion` avec `<Navigate replace to="/connexion" />` dans `MonEspace`. | `Connexion.jsx`, `MonEspace.jsx`, la liaison avec le layout et la suppression des `TODO`. | c'est IA qui m'a genèrer le code.