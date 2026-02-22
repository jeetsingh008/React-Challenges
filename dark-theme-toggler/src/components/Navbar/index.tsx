import { useTheme } from "../../hooks/useTheme";
import styles from "./navbar.module.css";

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  return (
    <nav className={theme === "light" ? styles.navbar : styles["navbar-dark"]}>
      <div className={styles["navbar-content"]}>
        <h1>Dark Theme Toggler</h1>
        <button className={styles["custom-btn"]} onClick={toggleTheme}>
          Set theme {theme === "light" ? "dark" : "light"}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
