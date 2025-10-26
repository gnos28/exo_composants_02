import './Instructions.css';

function Instructions() {
  return (
    <div className="instructions">
      <h2>Exercice React : Créer une liste de profils utilisateurs</h2>
      <p>
        Bienvenue ! Cet exercice est conçu pour vous aider à maîtriser les concepts fondamentaux de React :
        la création de composants, l'utilisation des <strong>props</strong> pour passer des données, et l'affichage de listes
        de données avec <code>.map()</code> et la prop <strong>key</strong>.
      </p>

      <h3>Objectif</h3>
      <p>
        Votre mission est de transformer une simple liste de données (un tableau d'objets JavaScript) en une
        application React qui affiche une carte de profil pour chaque utilisateur.
      </p>

      <h3>Étapes à suivre</h3>

      <div className="step">
        <h4>Étape 1 : Créer le composant <code>UserProfile</code></h4>
        <ol>
          <li>Allez dans le dossier <code>src/components/</code>.</li>
          <li>Dans le fichier <code>UserProfile.jsx</code>, créez un composant nommé <code>UserProfile</code>.</li>
          <li>Ce composant doit recevoir des <strong>props</strong> (par exemple : <code>name</code>, <code>jobTitle</code>, <code>skills</code>).</li>
          <li>Utilisez ces props pour afficher les informations dans des balises JSX (par exemple, un <code>&lt;h2&gt;</code> pour le nom, un <code>&lt;p&gt;</code> pour le poste, etc.).</li>
          <li>Pour la liste des compétences (<code>skills</code>), vous pouvez utiliser <code>.map()</code> à l'intérieur de ce composant pour créer une liste <code>&lt;ul&gt;</code> de <code>&lt;li&gt;</code>.</li>
        </ol>
      </div>

      <div className="step">
        <h4>Étape 2 : Créer le composant <code>UserList</code></h4>
        <ol>
          <li>Allez dans le dossier <code>src/components/</code>.</li>
          <li>Dans le fichier <code>UserList.jsx</code>, créez un composant nommé <code>UserList</code>.</li>
          <li>Ce composant doit recevoir une prop : <code>users</code> (qui sera notre tableau d'utilisateurs).</li>
          <li>À l'intérieur de ce composant, utilisez la fonction <code>.map()</code> sur le tableau <code>users</code> pour parcourir chaque utilisateur.</li>
          <li>Pour chaque utilisateur dans le tableau, retournez un composant <code>&lt;UserProfile /&gt;</code>.</li>
          <li>Passez les données de l'utilisateur actuel (nom, poste, etc.) comme props au composant <code>&lt;UserProfile /&gt;</code>.</li>
          <li><strong>Très important</strong> : N'oubliez pas d'ajouter une prop <code>key</code> unique à chaque <code>&lt;UserProfile /&gt;</code> dans votre <code>.map()</code>. L'ID de l'utilisateur est un bon candidat pour cela (<code>user.id</code>).</li>
        </ol>
      </div>

      <div className="step">
        <h4>Étape 3 : Intégrer les composants dans <code>App.jsx</code></h4>
        <ol>
          <li>Ouvrez le fichier <code>src/App.jsx</code>.</li>
          <li>Vous y trouverez un tableau de données nommé <code>usersData</code>.</li>
          <li>Importez votre composant <code>UserList</code>.</li>
          <li>Utilisez le composant <code>&lt;UserList /&gt;</code> dans le JSX retourné par <code>App</code>.</li>
          <li>Passez le tableau <code>usersData</code> à votre composant <code>&lt;UserList /&gt;</code> via une prop.</li>
        </ol>
      </div>

      <h3>Résultat attendu</h3>
      <p>
        À la fin de l'exercice, votre application devrait afficher une liste de cartes de profil, chaque carte
        montrant les détails d'un utilisateur.
      </p>

      <p><strong>Bon courage !</strong></p>
    </div>
  );
}

export default Instructions;
