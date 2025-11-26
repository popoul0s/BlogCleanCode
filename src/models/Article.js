export const createArticle = (id, title, content, author, comments = [], createdAt = new Date()) => ({
  id,
  title,
  content,
  author,
  comments,
  createdAt
});
