import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api"; // Adjust the path if needed
import styles from "./Login.module.css";

const Login = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));

    // Clear error while typing
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      setError("Please fill in all fields.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await api.post("/api/auth/login", {
        email: form.email.trim(),
        password: form.password,
      });

      const data = response.data;

      console.log("Login Success:", data);

      // Store JWT Token
      const token = data.access_token || data.token;

      if (token) {
        localStorage.setItem("access_token", token);
      }

      // Store User Data (if available)
      if (data.user) {
        localStorage.setItem("user", JSON.stringify(data.user));
      }

      // Redirect after successful login
      navigate("/dashboard");
    } catch (err) {
      console.error(err);

      setError(
        err.response?.data?.detail ||
          err.response?.data?.message ||
          "Invalid email or password."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.loginPage}>
      <div className={styles.loginBg}></div>
      <div className={styles.loginOverlay}></div>

      <div className={styles.loginBox}>
        <div className={styles.loginHeader}>
          <div className={styles.logoIcon}>FF</div>

          <h2>Welcome Back</h2>

          <p>Sign in to your account</p>
        </div>

        <form className={styles.loginForm} onSubmit={handleSubmit}>
          {error && <div className={styles.error}>{error}</div>}

          <div className={styles.formGroup}>
            <label>Email Address</label>

            <input
              type="email"
              name="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label>Password</label>

            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          <div className={styles.forgotRow}>
            <Link
              to="/forgot-password"
              className={styles.forgotLink}
            >
              Forgot password?
            </Link>
          </div>

          <button
            type="submit"
            className={styles.submitBtn}
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <div className={styles.loginFooter}>
          <p>
            Don't have an account?{" "}
            <Link to="/register" className={styles.regLink}>
              Open Account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;