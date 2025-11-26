import { loadFromStorage, saveToStorage } from "../utils/storage";

const STORAGE_KEY = "users";

// Charger les utilisateurs au démarrage
let users = loadFromStorage(STORAGE_KEY, [
  {
    id: 1,
    username: "admin",
    password: "admin", // on va le hasher ensuite !
    role: "admin"
  }
]);

const persist = () => saveToStorage(STORAGE_KEY, users);

const hash = (str) => btoa(str); // simple hash base64 (OK pour TP, pas en production)

export const userService = {
  createAccount(username, password) {
    if (users.some(u => u.username === username)) {
      return { error: "Ce nom d'utilisateur est déjà pris." };
    }

    const newUser = {
      id: Date.now(),
      username,
      password: hash(password),
      role: "user"
    };

    users.push(newUser);
    persist();

    return { user: newUser };
  },

  login(username, password) {
    const hashed = hash(password);
    const user = users.find(u => u.username === username && u.password === hashed);

    if (!user) return { error: "Identifiants incorrects." };

    return { user };
  },

  getAll() {
    return users;
  }
};
