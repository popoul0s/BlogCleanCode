import { useState } from "react";
import { articleService } from "../services/articleService";
import ArticleCard from "../components/ArticleCard";

export default function HomePage({ onNavigate }) {
  const [keyword, setKeyword] = useState("");

  const articles = keyword
    ? articleService.search(keyword)
    : articleService.getAll();

  return (
    <div>
      <h1>CleanBlog</h1>

      <input
        type="text"
        placeholder="Rechercher..."
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
      />

      <div className="articles">
        {articles.map((a) => (
          <ArticleCard
            key={a.id}
            article={a}
            onRead={(id) => onNavigate("read", id)}
          />
        ))}
      </div>

      <button onClick={() => onNavigate("create")}>
        ➕ Nouvel article
      </button>
    </div>
  );
}
