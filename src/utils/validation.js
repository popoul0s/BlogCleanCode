export const validateArticle = (title, content) => {
  if (!title || title.trim() === "") {
    return "Le titre est obligatoire.";
  }

  if (!content || content.trim() === "") {
    return "Le contenu est obligatoire.";
  }

  return null;
};

export const validateComment = (author, text) => {
  if (!author || author.trim() === "") {
    return "Le nom est obligatoire.";
  }

  if (!text || text.trim() === "") {
    return "Le commentaire est obligatoire.";
  }

  return null;
};
