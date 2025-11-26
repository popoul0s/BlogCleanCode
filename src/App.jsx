import { useState } from "react";
import HomePage from "./pages/HomePage";
import ReadPage from "./pages/ReadPage";
import CreatePage from "./pages/CreatePage";
import Header from "./components/Header";
import Footer from "./components/Footer";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import { authService } from "./services/authService";

export default function App() {
  const [route, setRoute] = useState({ page: "login", id: null });

  const navigate = (page, id = null) => {
    setRoute({ page, id });
  };

  const user = authService.getCurrentUser();

  return (
    <div style={{ padding: "20px" }}>
      {user && <Header onNavigate={navigate} />}

      {route.page === "login" && <LoginPage onNavigate={navigate} />}
      {route.page === "signup" && <RegisterPage onNavigate={navigate} />}

      {route.page === "home" && user && <HomePage onNavigate={navigate} />}
      {route.page === "read" && user && (
        <ReadPage articleId={route.id} onNavigate={navigate} />
      )}
      {route.page === "create" && user && (
        <CreatePage onNavigate={navigate} />
      )}

      {user && <Footer />}
    </div>
  );
}
