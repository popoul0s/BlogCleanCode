export const createComment = (id, author, text, createdAt = new Date()) => ({
  id,
  author,
  text,
  createdAt
});
