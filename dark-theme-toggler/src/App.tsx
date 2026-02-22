import Navbar from "./components/Navbar";
import { useTheme } from "./hooks/useTheme";
import "./App.css";

const App = () => {
  const { theme } = useTheme();
  return (
    <div className={theme === "light" ? "app" : "app-dark"}>
      <header>
        <Navbar />
      </header>
      <main className="content">{theme === "light" ? "☀️" : "🌙"}</main>
    </div>
  );
};

export default App;
