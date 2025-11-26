import { loadFromStorage, saveToStorage } from "../utils/storage";

const AUTH_KEY = "currentUser";

export const authService = {
  getCurrentUser() {
    return loadFromStorage(AUTH_KEY, null);
  },

  login(user) {
    saveToStorage(AUTH_KEY, user);
  },

  logout() {
    saveToStorage(AUTH_KEY, null);
  },

  isAdmin() {
    const user = this.getCurrentUser();
    return user && user.role === "admin";
  },

  isLogged() {
    return this.getCurrentUser() !== null;
  }
};
