export const createArticle = (
  id,
  title,
  content,
  author,
  comments = [],
  createdAt = new Date(),
  likes = 0
) => ({
  id,
  title,
  content,
  author,
  comments,
  createdAt,
  likes
});
