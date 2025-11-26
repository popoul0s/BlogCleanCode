import { useState } from "react";
import { userService } from "../services/userService";
import { authService } from "../services/authService";

export default function LoginPage({ onNavigate }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    const result = userService.login(username, password);
    if (result.error) {
      setError(result.error);
      return;
    }

    authService.login(result.user);
    onNavigate("home");
  };

  return (
    <div>
      <h1>Connexion</h1>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={handleLogin}>
        <input 
          placeholder="Nom d'utilisateur"
          value={username}
          onChange={(e) => setUsername(e.target.value)} 
        />
        <input 
          type="password"
          placeholder="Mot de passe"
          value={password}
          onChange={(e) => setPassword(e.target.value)} 
        />

        <button type="submit">Se connecter</button>
      </form>

      <p>
        Pas de compte ?
        <button onClick={() => onNavigate("signup")}>Créer un compte</button>
      </p>
    </div>
  );
}
