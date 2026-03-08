import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const AdminNavbar: React.FC = () => {
  const navigate = useNavigate();

  const [dark, setDark] = useState(
    localStorage.getItem("theme") === "dark"
  );
  const [open, setOpen] = useState(false);

  // 🔐 EXTRA SAFETY: block if not ADMIN
  useEffect(() => {
    const role =
      localStorage.getItem("role") || sessionStorage.getItem("role");

    if (role !== "ADMIN") {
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
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("role");
    setOpen(false);
    navigate("/login", { replace: true });
  };

  return (
    <nav className="w-full bg-indigo-900 dark:bg-slate-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-10 py-4 flex justify-between items-center">

        {/* LOGO */}
        <h1
          onClick={() => navigate("/admin")}
          className="text-2xl font-semibold cursor-pointer"
        >
          Industrial Insights – Admin
        </h1>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-6 text-sm font-medium relative">

          <span
            onClick={() => navigate("/admin")}
            className="cursor-pointer hover:text-indigo-300"
          >
            Dashboard
          </span>

          <span
            onClick={() => navigate("/admin/monitoring")}
            className="cursor-pointer hover:text-indigo-300"
          >
            Monitoring
          </span>

          {/* CREATE USER */}
          <span
            onClick={() => navigate("/admin/create-user")}
            className="cursor-pointer hover:text-indigo-300"
          >
            Create User
          </span>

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
              A
            </button>

            {open && (
              <div className="absolute right-0 mt-2 w-44 bg-white dark:bg-slate-800
                text-slate-800 dark:text-slate-100 rounded-lg shadow-lg overflow-hidden">

                {/* PROFILE */}
                <p
                  onClick={() => {
                    navigate("/profile");
                    setOpen(false);
                  }}
                  className="px-4 py-2 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700"
                >
                  Profile
                </p>

                {/* ✅ ADMIN SETTINGS (ADDED) */}
                <p
                  onClick={() => {
                    navigate("/admin/settings");
                    setOpen(false);
                  }}
                  className="px-4 py-2 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700"
                >
                  Admin Settings
                </p>

                {/* LOGOUT */}
                <p
                  onClick={logout}
                  className="px-4 py-2 text-red-600 cursor-pointer
                    hover:bg-red-50 dark:hover:bg-red-900/30"
                >
                  Logout
                </p>
              </div>
            )}
          </div>

        </div>
      </div>
    </nav>
  );
};

export default AdminNavbar;
