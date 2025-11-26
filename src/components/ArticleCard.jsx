import { formatDate } from "../utils/formatDate";

export default function ArticleCard({ article, onRead }) {
  return (
    <div className="article-card">
      <h2>{article.title}</h2>
      <p>Par {article.author}</p>
      <p>{formatDate(article.createdAt)}</p>

      <button onClick={() => onRead(article.id)}>
        Lire l'article
      </button>
    </div>
  );
}
