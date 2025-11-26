import { authService } from "../services/authService";

export default function Header({ onNavigate }) {
  return (
    <header className="header">
      <h1 className="logo" onClick={() => onNavigate("home")}>
        Evan Corporation — CleanBlog
      </h1>

      <nav>
        <button onClick={() => onNavigate("home")}>Accueil</button>
        <button onClick={() => onNavigate("create")}>Créer</button>
        <button onClick={() => { authService.logout(); onNavigate("login"); }}>Déconnexion</button>
      </nav>
    </header>
  );
}
