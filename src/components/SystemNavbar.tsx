import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const SystemNavbar: React.FC = () => {
  const navigate = useNavigate();
  const role = localStorage.getItem("role") || "OPERATOR";

  const [dark, setDark] = useState<boolean>(() => {
    return localStorage.getItem("theme") === "dark";
  });

  const [open, setOpen] = useState(false);

  // 🌙 Apply dark mode globally
  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [dark]);

  const logout = () => {
    localStorage.removeItem("role");
    navigate("/login");
  };

  return (
    <nav className="w-full bg-indigo-900 dark:bg-slate-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-8 py-4 flex items-center justify-between">

        {/* LOGO */}
        <h1
          onClick={() => navigate("/system")}
          className="text-2xl font-semibold cursor-pointer"
        >
          Industrial Insights
        </h1>

        {/* CENTER NAV */}
        <div className="flex items-center gap-6 text-sm font-medium ml-auto mr-6">
          <span
            onClick={() => navigate("/system")}
            className="cursor-pointer hover:text-indigo-300 transition"
          >
            Dashboard
          </span>

          <span
            onClick={() => navigate("/system")}
            className="cursor-pointer hover:text-indigo-300 transition"
          >
            Monitoring
          </span>
        </div>

        {/* RIGHT ACTIONS */}
        <div className="flex items-center gap-4 relative">

          {/* ROLE BADGE */}
          <span className="px-3 py-1 rounded-full bg-white/10 text-xs">
            {role}
          </span>

          {/* USER AVATAR */}
          <div className="relative">
            <button
              onClick={() => setOpen(!open)}
              className="
                h-10 w-10 rounded-full bg-indigo-600
                flex items-center justify-center font-semibold
                transition-all duration-300
                hover:scale-105 hover:ring-2 hover:ring-indigo-400
              "
            >
              {role.charAt(0)}
            </button>

            {/* DROPDOWN */}
            {open && (
              <div
                className="
                  absolute right-0 mt-3 w-44
                  bg-white dark:bg-slate-800
                  text-slate-900 dark:text-white
                  rounded-xl shadow-xl overflow-hidden z-50
                "
              >
                <button
                  onClick={() => {
                    navigate("/profile");
                    setOpen(false);
                  }}
                  className="w-full text-left px-4 py-2
                    hover:bg-slate-100 dark:hover:bg-slate-700 transition"
                >
                  Profile
                </button>

                {role === "ADMIN" && (
                  <button
                    onClick={() => {
                      navigate("/settings");
                      setOpen(false);
                    }}
                    className="w-full text-left px-4 py-2
                      hover:bg-slate-100 dark:hover:bg-slate-700 transition"
                  >
                    Settings
                  </button>
                )}

                <button
                  onClick={logout}
                  className="w-full text-left px-4 py-2
                    text-red-600 hover:bg-red-50
                    dark:hover:bg-red-900/20 transition"
                >
                  Logout
                </button>
              </div>
            )}
          </div>

          {/* DARK MODE TOGGLE */}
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

export default SystemNavbar;
