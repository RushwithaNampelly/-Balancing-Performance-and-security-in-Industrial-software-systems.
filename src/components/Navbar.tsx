import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [dark, setDark] = useState(
    localStorage.getItem("theme") === "dark"
  );

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [dark]);

  const scrollToContact = () => {
    if (location.pathname === "/") {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/");
      setTimeout(() => {
        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
      }, 300);
    }
  };

  return (
    <nav className="w-full bg-indigo-900 dark:bg-slate-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-10 py-4 flex justify-between items-center">

        {/* LOGO */}
        <h1
          onClick={() => navigate("/")}
          className="text-2xl font-semibold cursor-pointer"
        >
          Industrial Insights
        </h1>

        {/* PUBLIC NAV ONLY */}
        <div className="flex items-center gap-6 text-sm font-medium">

          <span
            onClick={scrollToContact}
            className="cursor-pointer hover:text-indigo-300"
          >
            Contact
          </span>

         
          <span
            onClick={() => navigate("/login")}
            className="cursor-pointer hover:text-indigo-300"
          >
            Login
          </span>

          {/* DARK MODE */}
          <button
            onClick={() => setDark(!dark)}
            className="p-2 rounded-full hover:bg-white/10 transition"
            title="Toggle theme"
          >
            {dark ? "☀️" : "🌙"}
          </button>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;
