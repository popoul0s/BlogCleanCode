import { createArticle } from "../models/Article";
import { loadFromStorage, saveToStorage } from "../utils/storage";

const STORAGE_KEY = "articles";

// Charger depuis la BDD (localStorage)
let articles = loadFromStorage(STORAGE_KEY, [
  createArticle(1, "Bienvenue sur CleanBlog", "Ceci est le premier article.", "Admin")
]);

const persist = () => saveToStorage(STORAGE_KEY, articles);

export const articleService = {
  getAll() {
    return articles;
  },

  getById(id) {
    return articles.find(a => a.id === id);
  },

  create(title, content, author) {
    const newArticle = createArticle(Date.now(), title, content, author, []);
    articles.push(newArticle);
    persist();
    return newArticle;
  },

  search(keyword) {
    return articles.filter(a =>
      a.title.toLowerCase().includes(keyword.toLowerCase())
    );
  },

  addComment(articleId, comment) {
    const article = articles.find(a => a.id === articleId);
    if (!article) return null;

    article.comments.push(comment);
    persist();
    return comment;
  }
};
