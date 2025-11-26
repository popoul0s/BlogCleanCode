import { formatDate } from "../utils/formatDate";

export default function CommentList({ comments }) {
  if (!comments || comments.length === 0) {
    return <p>Aucun commentaire pour le moment.</p>;
  }

  return (
    <div className="comment-list">
      {comments.map((c) => (
        <div key={c.id} className="comment">
          <p><strong>{c.author}</strong> — {formatDate(c.createdAt)}</p>
          <p>{c.text}</p>
        </div>
      ))}
    </div>
  );
}
