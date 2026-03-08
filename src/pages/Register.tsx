import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const Register: React.FC = () => {
  const navigate = useNavigate();

  // 🔹 Backend fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // 🌙 APPLY SAVED THEME (DARK MODE FIX)
  useEffect(() => {
    const theme = localStorage.getItem("theme");
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  // ✅ CHECK ADMIN ON PAGE LOAD
  useEffect(() => {
    const token =
      localStorage.getItem("token") || sessionStorage.getItem("token");

    const userRole =
      localStorage.getItem("role") || sessionStorage.getItem("role");

    if (!token || userRole !== "ADMIN") {
      setError("You must be logged in as Admin");
    }
  }, []);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name || !email || !password || !role) {
      setError("All required fields must be filled");
      return;
    }

    const safeRole = role.toUpperCase();
    if (!["ADMIN", "OPERATOR"].includes(safeRole)) {
      setError("Invalid role selected");
      return;
    }

    const token =
      localStorage.getItem("token") || sessionStorage.getItem("token");

    const userRole =
      localStorage.getItem("role") || sessionStorage.getItem("role");

    if (!token || userRole !== "ADMIN") {
      setError("You must be logged in as Admin");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch("http://localhost:8080/api/users/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          email,
          username: name,
          password,
          role: safeRole,
        }),
      });

      if (!res.ok) {
        const msg = await res.text();
        setError(msg || "Registration failed");
        return;
      }

      alert("Registration successful");
      navigate("/admin");

    } catch {
      setError("Server not reachable");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950
      text-slate-900 dark:text-slate-100">
      <Navbar />

      <div className="flex items-center justify-center py-20 px-6">
        <div className="w-full max-w-lg bg-white dark:bg-slate-900
          p-8 rounded-xl shadow">

          <h2 className="text-2xl font-semibold text-center mb-6">
            Create Account
          </h2>

          {error && (
            <p className="text-red-500 text-sm mb-4 text-center">{error}</p>
          )}

          <form onSubmit={handleRegister} className="space-y-4">

            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2 border rounded
                dark:bg-slate-800 dark:border-slate-700"
            />

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border rounded
                dark:bg-slate-800 dark:border-slate-700"
            />

            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full px-4 py-2 border rounded
                dark:bg-slate-800 dark:border-slate-700"
            >
              <option value="">Select Role</option>
              <option value="ADMIN">Admin</option>
              <option value="OPERATOR">Operator</option>
            </select>

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border rounded
                dark:bg-slate-800 dark:border-slate-700"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-700
                text-white py-2 rounded disabled:opacity-50"
            >
              {loading ? "Creating..." : "Register"}
            </button>

          </form>

          <p className="text-center text-sm mt-4">
            Already have an account?{" "}
            <span
              className="text-indigo-600 cursor-pointer hover:underline"
              onClick={() => navigate("/login")}
            >
              Login
            </span>
          </p>

        </div>
      </div>
    </div>
  );
};

export default Register;
