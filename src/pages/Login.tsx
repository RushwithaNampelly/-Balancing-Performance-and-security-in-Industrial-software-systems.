import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const Login: React.FC = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");

  // 🌙 APPLY SAVED THEME
  useEffect(() => {
    const theme = localStorage.getItem("theme");
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  // 🔁 AUTO REDIRECT IF TOKEN EXISTS
  useEffect(() => {
    const token =
      localStorage.getItem("token") || sessionStorage.getItem("token");
    const role =
      localStorage.getItem("role") || sessionStorage.getItem("role");

    if (token && role) {
      role === "ADMIN" ? navigate("/admin") : navigate("/operator");
    }
  }, [navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Email and password are required");
      return;
    }

    try {
      const res = await fetch("http://localhost:8080/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (!res.ok) {
        // 🔴 BETTER ERROR HANDLING
        if (res.status === 404) {
          setError("User not registered. Please contact admin.");
        } else if (res.status === 401) {
          setError("Incorrect password");
        } else {
          setError("Invalid email or password");
        }
        return;
      }

      const data = await res.json(); // { token, role, email }

      const storage = remember ? localStorage : sessionStorage;

      storage.setItem("token", data.token);
      storage.setItem("role", data.role);
      storage.setItem("email", data.email);

      // 🚀 Redirect based on role
      data.role === "ADMIN"
        ? navigate("/admin")
        : navigate("/operator");

    } catch {
      setError("Server error. Please try again later.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950
      text-slate-900 dark:text-slate-100">
      <Navbar />

      <div className="flex items-center justify-center px-6 py-20">
        <div className="w-full max-w-md bg-white dark:bg-slate-900
          p-8 rounded-xl shadow">

          <h2 className="text-2xl font-semibold mb-4">Log in</h2>

          {error && (
            <p className="text-red-500 text-sm mb-3">{error}</p>
          )}

          <form onSubmit={handleLogin} className="space-y-4">

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg
                dark:bg-slate-800 dark:border-slate-700"
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg
                dark:bg-slate-800 dark:border-slate-700"
            />

            {/* REMEMBER + FORGOT */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={() => setRemember(!remember)}
                />
                Remember Me
              </label>

              {/* ✅ FORGOT PASSWORD */}
              <span
                onClick={() => navigate("/forgot-password")}
                className="text-blue-600 cursor-pointer hover:underline"
              >
                Forgot password?
              </span>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700
                text-white py-2 rounded-lg"
            >
              Sign In
            </button>

          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
