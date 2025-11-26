import { useState } from "react";

export default function ArticleForm({ onSubmit, error }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(title, content);
  };

  return (
    <form onSubmit={handleSubmit} className="article-form">
      {error && <p style={{ color: "red" }}>{error}</p>}

      <input
        type="text"
        placeholder="Titre de l'article"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Contenu"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <button type="submit">Publier</button>
    </form>
  );
}
