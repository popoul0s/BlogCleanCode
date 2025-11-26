import { useState } from "react";
import ArticleForm from "../components/ArticleForm";
import { validateArticle } from "../utils/validation";
import { articleService } from "../services/articleService";

export default function CreatePage({ onNavigate }) {
  const [error, setError] = useState("");

  const handleSubmit = (title, content) => {
    const err = validateArticle(title, content);
    if (err) {
      setError(err);
      return;
    }

    articleService.create(title, content, "Auteur inconnu");
    onNavigate("home");
  };

  return (
    <div>
      <button onClick={() => onNavigate("home")}>⟵ Retour</button>
      <h1>Créer un article</h1>

      <ArticleForm onSubmit={handleSubmit} error={error} />
    </div>
  );
}
