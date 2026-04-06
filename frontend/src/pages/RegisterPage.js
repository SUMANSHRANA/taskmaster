import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const RegisterPage = () => {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });
  const [errors, setErrors] = useState({});

  const { register, loading, error, isAuthenticated, clearError } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) navigate("/dashboard");
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    return () => clearError();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: "" }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name || formData.name.length < 2)
      newErrors.name = "Name must be at least 2 characters";
    if (!formData.email || !/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Enter a valid email";
    if (!formData.password || formData.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";
    if (formData.password !== formData.confirmPassword)
      newErrors.confirmPassword = "Passwords do not match";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    const { confirmPassword, ...userData } = formData;
    const result = await register(userData);
    if (result.success) navigate("/dashboard");
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.header}>
          <h1 style={styles.logo}>⚡ TaskMaster</h1>
          <h2 style={styles.title}>Create account</h2>
          <p style={styles.subtitle}>Start managing your tasks today</p>
        </div>

        {error && <div style={styles.errorBanner}>⚠️ {error}</div>}

        <form onSubmit={handleSubmit} style={styles.form}>
          {[
            { name: "name", label: "Full Name", type: "text", placeholder: "John Doe" },
            { name: "email", label: "Email", type: "email", placeholder: "you@example.com" },
            { name: "password", label: "Password", type: "password", placeholder: "Min 6 characters" },
            { name: "confirmPassword", label: "Confirm Password", type: "password", placeholder: "Repeat password" }
          ].map(field => (
            <div key={field.name} style={styles.inputGroup}>
              <label style={styles.label}>{field.label}</label>
              <input
                type={field.type}
                name={field.name}
                value={formData[field.name]}
                onChange={handleChange}
                placeholder={field.placeholder}
                style={{ ...styles.input, ...(errors[field.name] ? styles.inputError : {}) }}
              />
              {errors[field.name] && <span style={styles.errorText}>{errors[field.name]}</span>}
            </div>
          ))}

          <button
            type="submit"
            disabled={loading}
            style={{ ...styles.submitBtn, opacity: loading ? 0.7 : 1 }}
          >
            {loading ? "Creating account..." : "Create Account →"}
          </button>
        </form>

        <p style={styles.switchText}>
          Already have an account?{" "}
          <Link to="/login" style={styles.link}>Sign in</Link>
        </p>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh", display: "flex", alignItems: "center",
    justifyContent: "center", background: "linear-gradient(135deg, #0f0f1a 0%, #1a1a2e 50%, #16213e 100%)",
    padding: "20px"
  },
  card: {
    background: "rgba(255,255,255,0.05)", backdropFilter: "blur(20px)",
    border: "1px solid rgba(167,139,250,0.2)", borderRadius: "20px",
    padding: "40px", width: "100%", maxWidth: "420px"
  },
  header: { textAlign: "center", marginBottom: "30px" },
  logo: { fontSize: "28px", color: "#a78bfa", margin: "0 0 10px" },
  title: { fontSize: "22px", color: "#fff", margin: "0 0 8px", fontWeight: "600" },
  subtitle: { color: "#9ca3af", margin: 0, fontSize: "14px" },
  errorBanner: {
    background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)",
    color: "#fca5a5", padding: "12px", borderRadius: "8px", marginBottom: "20px", fontSize: "14px"
  },
  form: { display: "flex", flexDirection: "column", gap: "16px" },
  inputGroup: { display: "flex", flexDirection: "column", gap: "6px" },
  label: { color: "#d1d5db", fontSize: "14px", fontWeight: "500" },
  input: {
    background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "10px", padding: "12px 16px", color: "#fff", fontSize: "15px",
    outline: "none", width: "100%", boxSizing: "border-box"
  },
  inputError: { borderColor: "rgba(239,68,68,0.5)" },
  errorText: { color: "#fca5a5", fontSize: "12px" },
  submitBtn: {
    background: "linear-gradient(135deg, #7c3aed, #a78bfa)", color: "#fff",
    border: "none", borderRadius: "10px", padding: "14px", fontSize: "16px",
    fontWeight: "600", cursor: "pointer"
  },
  switchText: { textAlign: "center", color: "#9ca3af", marginTop: "20px", fontSize: "14px" },
  link: { color: "#a78bfa", textDecoration: "none" }
};

export default RegisterPage;
