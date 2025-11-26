import { useState } from "react";
import { userService } from "../services/userService";

export default function RegisterPage({ onNavigate }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSignup = (e) => {
    e.preventDefault();

    const result = userService.createAccount(username, password);
    if (result.error) {
      setError(result.error);
      return;
    }

    onNavigate("login");
  };

  return (
    <div>
      <h1>Créer un compte</h1>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={handleSignup}>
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

        <button type="submit">Créer mon compte</button>
      </form>

      <button onClick={() => onNavigate("login")}>Déjà un compte ?</button>
    </div>
  );
}
