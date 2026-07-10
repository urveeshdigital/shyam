import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import styles from "./Register.module.css";

const Register = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    full_name: "",
    email: "",
    phone: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

    setError("");
    setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const response = await api.post("/api/auth/signup", {
        full_name: form.full_name,
        email: form.email,
        phone: form.phone,
        password: form.password,
      });

      console.log(response.data);

      setSuccess("Account created successfully.");

      setTimeout(() => {
        navigate("/login");
      }, 1500);
    } catch (err) {
      console.log(err);

      setError(
        err.response?.data?.detail ||
          err.response?.data?.message ||
          "Registration failed."
      );
    } finally {
      setLoading(false);
    }
  };

  return (

<div className={styles.registerPage}>
  <div className={styles.registerBg}></div>
  <div className={styles.registerOverlay}></div>

  <div className={styles.registerBox}>
    <div className={styles.registerHeader}>
      <div className={styles.logoIcon}>FF</div>

      <h2>Create Account</h2>
      <p>Open your Future Fund account</p>
    </div>

    <form onSubmit={handleSubmit} className={styles.registerForm}>
      {error && <div className={styles.error}>{error}</div>}
      {success && <div className={styles.success}>{success}</div>}

      <div className={styles.formGroup}>
        <label>Full Name</label>

        <input
          type="text"
          name="full_name"
          placeholder="Enter your full name"
          value={form.full_name}
          onChange={handleChange}
          required
        />
      </div>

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
        <label>Phone Number</label>

        <input
          type="tel"
          name="phone"
          placeholder="Enter your phone number"
          value={form.phone}
          onChange={handleChange}
          required
        />
      </div>

      <div className={styles.formGroup}>
        <label>Password</label>

        <input
          type="password"
          name="password"
          placeholder="Create a password"
          value={form.password}
          onChange={handleChange}
          required
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className={styles.submitBtn}
      >
        {loading ? "Creating Account..." : "Create Account"}
      </button>
    </form>

    <div className={styles.registerFooter}>
      <p>
        Already have an account?{" "}
        <Link to="/login" className={styles.loginLink}>
          Login
        </Link>
      </p>
    </div>
  </div>
</div>
  );
};

export default Register;