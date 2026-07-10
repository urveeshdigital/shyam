import React, { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import api from "../services/api";
import styles from "./ResetPassword.module.css";

const ResetPassword = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // Get token from URL
  const token = searchParams.get("token");

  const [form, setForm] = useState({
    new_password: "",
    confirm_password: "",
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
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!token) {
      setError("Invalid or expired reset link.");
      return;
    }

    if (form.new_password !== form.confirm_password) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const { data } = await api.post("/api/auth/reset-password", {
        token,
        new_password: form.new_password,
      });

      setSuccess(
        data.message || "Password reset successfully."
      );

      setTimeout(() => {
        navigate("/login");
      }, 2000);
    } catch (err) {
      setError(
        err.response?.data?.detail ||
          err.response?.data?.message ||
          "Unable to reset password."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.resetPage}>
      <div className={styles.resetBg}></div>
      <div className={styles.resetOverlay}></div>

      <div className={styles.resetBox}>
        <div className={styles.resetHeader}>
          <div className={styles.logoIcon}>FF</div>

          <h2>Reset Password</h2>

          <p>Create your new password.</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className={styles.resetForm}
        >
          {error && (
            <div className={styles.error}>
              {error}
            </div>
          )}

          {success && (
            <div className={styles.success}>
              {success}
            </div>
          )}

          <div className={styles.formGroup}>
            <label>New Password</label>

            <input
              type="password"
              name="new_password"
              placeholder="Enter new password"
              value={form.new_password}
              onChange={handleChange}
              required
            />
          </div>

          <div className={styles.formGroup}>
            <label>Confirm Password</label>

            <input
              type="password"
              name="confirm_password"
              placeholder="Confirm password"
              value={form.confirm_password}
              onChange={handleChange}
              required
            />
          </div>

          <button
            className={styles.submitBtn}
            disabled={loading}
          >
            {loading
              ? "Updating..."
              : "Reset Password"}
          </button>
        </form>

        <div className={styles.resetFooter}>
          <p>
            Back to{" "}
            <Link
              to="/login"
              className={styles.loginLink}
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;