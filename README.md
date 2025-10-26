# Exercice React : Créer une liste de profils utilisateurs

Bienvenue ! Cet exercice est conçu pour vous aider à maîtriser les concepts fondamentaux de React : la création de composants, l'utilisation des **props** pour passer des données, et l'affichage de listes de données avec `.map()` et la prop **key**.

## Objectif

Votre mission est de transformer une simple liste de données (un tableau d'objets JavaScript) en une application React qui affiche une carte de profil pour chaque utilisateur.

## Étapes à suivre

### Étape 1 : Créer le composant `UserProfile`

Ce composant sera responsable de l'affichage des informations d'un seul utilisateur.

1.  Allez dans le dossier `src/components/`.
2.  Dans le fichier `UserProfile.jsx`, créez un composant nommé `UserProfile`.
3.  Ce composant doit recevoir des **props** (par exemple : `name`, `jobTitle`, `skills`).
4.  Utilisez ces props pour afficher les informations dans des balises JSX (par exemple, un `<h2>` pour le nom, un `<p>` pour le poste, etc.).
5.  Pour la liste des compétences (`skills`), vous pouvez utiliser `.map()` à l'intérieur de ce composant pour créer une liste `<ul>` de `<li>`.

### Étape 2 : Créer le composant `UserList`

Ce composant sera responsable d'afficher la liste complète des cartes de profil.

1.  Allez dans le dossier `src/components/`.
2.  Dans le fichier `UserList.jsx`, créez un composant nommé `UserList`.
3.  Ce composant doit recevoir une prop : `users` (qui sera notre tableau d'utilisateurs).
4.  À l'intérieur de ce composant, utilisez la fonction `.map()` sur le tableau `users` pour parcourir chaque utilisateur.
5.  Pour chaque utilisateur dans le tableau, retournez un composant `<UserProfile />`.
6.  Passez les données de l'utilisateur actuel (nom, poste, etc.) comme props au composant `<UserProfile />`.
7.  **Très important** : N'oubliez pas d'ajouter une prop `key` unique à chaque `<UserProfile />` dans votre `.map()`. L'ID de l'utilisateur est un bon candidat pour cela (`user.id`).

### Étape 3 : Intégrer les composants dans `App.jsx`

C'est le moment d'assembler le tout.

1.  Ouvrez le fichier `src/App.jsx`.
2.  Vous y trouverez un tableau de données nommé `usersData`.
3.  Importez votre composant `UserList`.
4.  Utilisez le composant `<UserList />` dans le JSX retourné par `App`.
5.  Passez le tableau `usersData` à votre composant `<UserList />` via une prop.

## Résultat attendu

À la fin de l'exercice, votre application devrait afficher une liste de cartes de profil, chaque carte montrant les détails d'un utilisateur.

Bon courage !