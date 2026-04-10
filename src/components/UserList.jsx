import React from "react";
import UserProfile from "./UserProfile";

const UserList = ({ users }) => {
  return (
    <div>
      {users.map((user) => (
        <UserProfile key={user.id} user={user} />
      ))}
    </div>
  );
};

export default UserList;

// ÉTAPE 2 : Créez le composant UserList
//
// Ce composant doit :
// 1. Importer le composant `UserProfile` que vous venez de créer.
// 2. Accepter une prop `users` (qui sera un tableau d'objets).
// 3. Utiliser `.map()` sur le tableau `users` pour afficher un composant `<UserProfile />` pour chaque utilisateur.
// 4. Passer les données de chaque utilisateur (`name`, `jobTitle`, etc.) comme props à `<UserProfile />`.
// 5. **Important** : Ajouter une prop `key` unique à chaque `<UserProfile />` dans la boucle `.map()`.
//    (par exemple, `key={user.id}`).
// 6. N'oubliez pas d'exporter votre composant !
//    `export default UserList;`
