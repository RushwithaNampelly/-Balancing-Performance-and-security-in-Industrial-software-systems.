import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

const OAuthSuccess = () => {
  const [params] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    const token = params.get("token");
    const role = params.get("role");

    if (token && role) {
      localStorage.setItem("token", token);
      localStorage.setItem("role", role);

      role === "ADMIN" ? navigate("/admin") : navigate("/operator");
    } else {
      navigate("/login");
    }
  }, []);

  return <p>Signing you in…</p>;
};

export default OAuthSuccess;
