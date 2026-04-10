import Instructions from "./components/Instructions";
import "./App.css";
import UserList from "./components/UserList";

// Voici les données que vous allez utiliser pour cet exercice.
// C'est un tableau d'objets, où chaque objet représente un utilisateur.
const usersData = [
  {
    id: 1,
    name: "Alice Dupont",
    jobTitle: "Développeuse Frontend",
    skills: ["React", "CSS", "JavaScript", "HTML"],
    avatarUrl: "https://i.pravatar.cc/150?img=1",
  },
  {
    id: 2,
    name: "Bob Martin",
    jobTitle: "Développeur Backend",
    skills: ["Node.js", "Python", "SQL", "Docker"],
    avatarUrl: "https://i.pravatar.cc/150?img=2",
  },
  {
    id: 3,
    name: "Claire Rossi",
    jobTitle: "UI/UX Designer",
    skills: ["Figma", "Sketch", "Adobe XD", "Wireframing"],
    avatarUrl: "https://i.pravatar.cc/150?img=3",
  },
  {
    id: 4,
    name: "David Garcia",
    jobTitle: "Chef de Projet",
    skills: ["Agile", "Scrum", "Jira", "Communication"],
    avatarUrl: "https://i.pravatar.cc/150?img=4",
  },
];

function App() {
  return (
    <div className="App">
      <header>
        <h1>Liste des Profils Utilisateurs</h1>
      </header>
      <main>
        <Instructions />

        <hr />

        <h2>Résultat de l'exercice :</h2>

        <UserList users={usersData} />
      </main>
    </div>
  );
}

export default App;
