import { useState } from "react";
import { useNavigate } from "react-router-dom";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const res = await fetch(
      "http://localhost:8080/api/users/forgot-password",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      }
    );

    if (res.ok) {
      const data = await res.json();
      setMessage("Reset link generated (demo)");
      console.log("RESET TOKEN (demo):", data.resetToken);
      // In real apps → email link
    } else {
      setMessage("User not found");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow w-96"
      >
        <h2 className="text-xl font-semibold mb-4">Forgot Password</h2>

        <input
          type="email"
          required
          placeholder="Enter your email"
          className="w-full border px-3 py-2 rounded mb-4"
          value={email}
          onChange={(e) => setEmail(e.target.value.trim())}
        />

        <button className="w-full bg-blue-600 text-white py-2 rounded">
          Send Reset Link
        </button>

        {message && (
          <p className="text-sm mt-3 text-center">{message}</p>
        )}

        <p
          className="text-sm text-center mt-4 text-blue-600 cursor-pointer"
          onClick={() => navigate("/login")}
        >
          Back to Login
        </p>
      </form>
    </div>
  );
};

export default ForgotPassword;
