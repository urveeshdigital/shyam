import React, { useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import styles from "./Forgot.module.css";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const { data } = await api.post("/api/auth/forgot-password", {
        email: email.trim(),
      });

      setSuccess(
        data.message ||
          "Password reset link has been sent to your registered email."
      );

      setEmail("");
    } catch (err) {
      console.error(err);

      setError(
        err.response?.data?.detail ||
          err.response?.data?.message ||
          "Unable to send password reset link."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.forgotPage}>
      <div className={styles.forgotBg}></div>
      <div className={styles.forgotOverlay}></div>

      <div className={styles.forgotBox}>
        <div className={styles.forgotHeader}>
          <div className={styles.logoIcon}>FF</div>

          <h2>Forgot Password</h2>

          <p>
            Enter your registered email address and we'll send you a password
            reset link.
          </p>
        </div>

        <form onSubmit={handleSubmit} className={styles.forgotForm}>
          {error && <div className={styles.error}>{error}</div>}
          {success && <div className={styles.success}>{success}</div>}

          <div className={styles.formGroup}>
            <label>Email Address</label>

            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className={styles.submitBtn}
            disabled={loading}
          >
            {loading ? "Sending Link..." : "Send Reset Link"}
          </button>
        </form>

        <div className={styles.forgotFooter}>
          <p>
            Remember your password?{" "}
            <Link to="/login" className={styles.loginLink}>
              Back to Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;