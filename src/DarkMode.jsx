import React from "react";

export default function ThemeToggle({ theme, setTheme }) {
  const toggle = () => setTheme(theme === "light" ? "dark" : "light");
  return (
    <button
      className="theme-toggle"
      onClick={toggle}
      aria-pressed={theme === "dark"}
    >
      {theme === "light" ? "🌙 Dark" : "☀️ Light"}
    </button>
  );
}
