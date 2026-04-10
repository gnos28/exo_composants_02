import React from "react";

const UserProfile = ({ user }) => {
  return (
    <div>
      <h2>{user.name}</h2>
      <h3>{user.jobTitle}</h3>
      <ul>
        {user.skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
      <img src={user.avatarUrl} alt="I dont know" />
    </div>
  );
};

export default UserProfile;
// ÉTAPE 1 : Créez le composant UserProfile
//
// Ce composant doit :
// 1. Être une fonction qui retourne du JSX.
// 2. Accepter des `props` (par exemple, `name`, `jobTitle`, `skills`, `avatarUrl`).
// 3. Afficher les informations de l'utilisateur dans une structure HTML de votre choix.
//    (par exemple, une `div` avec une `img`, un `h2`, un `p`, et une `ul` pour les compétences).
// 4. N'oubliez pas d'exporter votre composant pour pouvoir l'utiliser ailleurs !
//    `export default UserProfile;`
