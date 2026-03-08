import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const OperatorNavbar: React.FC = () => {
  const navigate = useNavigate();
  const [dark, setDark] = useState(localStorage.getItem("theme") === "dark");
  const [open, setOpen] = useState(false);

  // 🔐 BLOCK ACCESS IF NOT OPERATOR
  useEffect(() => {
    const role = localStorage.getItem("role");
    if (role !== "OPERATOR") {
      navigate("/login", { replace: true });
    }
  }, [navigate]);

  // 🌙 THEME HANDLER
  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [dark]);

  // 🔐 LOGOUT
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/login", { replace: true });
  };

  return (
    <nav className="w-full bg-indigo-900 dark:bg-slate-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-10 py-4 flex justify-between items-center">

        {/* LOGO */}
        <Link
          to="/operator/dashboard"
          className="text-2xl font-semibold"
        >
          Industrial Insights – Operator
        </Link>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-6 text-sm font-medium relative">

          <Link
            to="/operator/dashboard"
            className="hover:text-indigo-300"
          >
            Dashboard
          </Link>

          {/* DARK MODE */}
          <button
            onClick={() => setDark(!dark)}
            className="p-2 rounded-full hover:bg-white/10"
          >
            {dark ? "☀️" : "🌙"}
          </button>

          {/* AVATAR */}
          <div className="relative">
            <button
              onClick={() => setOpen(!open)}
              className="w-9 h-9 rounded-full bg-indigo-600 flex items-center justify-center font-semibold"
            >
              O
            </button>

            {open && (
              <div className="absolute right-0 mt-2 w-36 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 rounded-lg shadow-lg">
                <Link
                  to="/operator/profile"
                  onClick={() => setOpen(false)}
                  className="block px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-700"
                >
                  Profile
                </Link>

                <button
                  onClick={logout}
                  className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30"
                >
                  Logout
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </nav>
  );
};

export default OperatorNavbar;
