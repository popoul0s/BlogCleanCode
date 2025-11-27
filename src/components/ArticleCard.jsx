import { formatDate } from "../utils/formatDate";

export default function ArticleCard({ article, onRead, onLike }) {
  return (
    <div className="article-card">
      <h2>{article.title}</h2>
      <p>Par {article.author}</p>
      <p>{formatDate(article.createdAt)}</p>
      <p>❤️ {article.likes} likes</p>
      <button onClick={() => onLike(article.id)}>Like ❤️</button>

      <button onClick={() => onRead(article.id)}>
        Lire l'article
      </button>
    </div>
  );
}
