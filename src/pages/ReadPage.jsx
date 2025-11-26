import { useState } from "react";
import { articleService } from "../services/articleService";
import { commentService } from "../services/commentService";
import CommentList from "../components/CommentList";
import { validateComment } from "../utils/validation";

export default function ReadPage({ articleId, onNavigate }) {
  const article = articleService.getById(articleId);
  const [author, setAuthor] = useState("");
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const err = validateComment(author, text);
    if (err) {
      setError(err);
      return;
    }

    const comment = commentService.create(author, text);
    articleService.addComment(articleId, comment);

    setAuthor("");
    setText("");
    setError("");
  };

  if (!article) {
    return <p>Article introuvable.</p>;
  }

  return (
    <div>
      <button className="back-button" onClick={() => onNavigate("home")}>⟵ Retour</button>

      <h1 className="page-title">{article.title}</h1>
      <p>Par {article.author}</p>
      <p>{article.content}</p>

      <h3>Commentaires</h3>
      <CommentList comments={article.comments} />

      <h4>Ajouter un commentaire</h4>
      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Votre nom"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />

        <textarea
          placeholder="Votre commentaire"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <button type="submit">Envoyer</button>
      </form>
    </div>
  );
}
