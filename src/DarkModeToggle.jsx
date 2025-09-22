import { useEffect, useState } from "react";

export default function DarkModeButtons() {
  const [theme, setTheme] = useState("light"); // default theme

  useEffect(() => {
    const storedTheme = localStorage.getItem("hs_theme") || "light";
    setTheme(storedTheme);
    applyTheme(storedTheme);
  }, []);

  const applyTheme = (newTheme) => {
    const html = document.documentElement;
    if (newTheme === "dark") {
      html.classList.add("dark");
      html.classList.remove("light");
    } else {
      html.classList.add("light");
      html.classList.remove("dark");
    }
    setTheme(newTheme);
    localStorage.setItem("hs_theme", newTheme);
  };

  return (
    <div className="flex gap-2">
      {/* Dark Mode Button */}
      <button
        type="button"
        className={`font-medium text-gray-800 rounded-full hover:bg-gray-200 focus:outline-none focus:bg-gray-200 ${
          theme === "dark" ? "hidden" : "block"
        }`}
        onClick={() => applyTheme("dark")}
      >
        <span className="group inline-flex shrink-0 justify-center items-center w-9 h-9">
          <svg
            className="shrink-0 w-4 h-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            viewBox="0 0 24 24"
          >
            <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
          </svg>
        </span>
      </button>

      {/* Light Mode Button */}
      <button
        type="button"
        className={`font-medium text-white rounded-full hover:bg-gray-200 focus:outline-none focus:bg-gray-200 ${
          theme === "dark" ? "block" : "hidden"
        }`}
        onClick={() => applyTheme("light")}
      >
        <span className="group inline-flex shrink-0 justify-center items-center w-9 h-9">
          <svg
            className="shrink-0 w-4 h-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            viewBox="0 0 24 24"
          >
            <circle cx="12" cy="12" r="4"></circle>
            <path d="M12 2v2"></path>
            <path d="M12 20v2"></path>
            <path d="m4.93 4.93 1.41 1.41"></path>
            <path d="m17.66 17.66 1.41 1.41"></path>
            <path d="M2 12h2"></path>
            <path d="M20 12h2"></path>
            <path d="m6.34 17.66-1.41 1.41"></path>
            <path d="m19.07 4.93-1.41 1.41"></path>
          </svg>
        </span>
      </button>
    </div>
  );
}
