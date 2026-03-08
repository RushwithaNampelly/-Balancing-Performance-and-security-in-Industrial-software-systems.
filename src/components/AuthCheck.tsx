import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const AuthCheck = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    if (token && role) {
      if (role === "ADMIN") navigate("/admin");
      else if (role === "OPERATOR") navigate("/operator");
    } else {
      navigate("/login");
    }
  }, [navigate]);

  return null;
};

export default AuthCheck;
