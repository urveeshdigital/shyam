import React, { useEffect, useState } from "react";
import styles from "./WithdrawalRequest.module.css";

import {
  Bank,
  Wallet,
  ArrowCircleUp,
} from "@phosphor-icons/react";

import {
  getWalletBalance,
  createWithdrawalRequest,
} from "../services/walletService";

const WithdrawalRequest = () => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [wallet, setWallet] = useState(null);

  const [formData, setFormData] = useState({
    amount: "",
    remarks: "",
  });

  // ==========================
  // Load Wallet
  // ==========================

  useEffect(() => {
    loadWallet();
  }, []);

  const loadWallet = async () => {
    try {
      setLoading(true);

      const data = await getWalletBalance();

      setWallet(data);
    } catch (err) {
      console.error(err);

      setError("Unable to load wallet balance.");
    } finally {
      setLoading(false);
    }
  };

  // ==========================
  // Inputs
  // ==========================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ==========================
  // Submit
  // ==========================

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!formData.amount) {
      return setError("Please enter withdrawal amount.");
    }

    if (Number(formData.amount) <= 0) {
      return setError("Amount should be greater than zero.");
    }

    if (
      wallet &&
      Number(formData.amount) > wallet.balance
    ) {
      return setError(
        "Withdrawal amount exceeds available balance."
      );
    }

    try {
      setSaving(true);

      await createWithdrawalRequest({
        amount: Number(formData.amount),
        remarks: formData.remarks,
      });

      setSuccess(
        "Withdrawal request submitted successfully."
      );

      setFormData({
        amount: "",
        remarks: "",
      });

      loadWallet();
    } catch (err) {
      console.error(err);

      setError(
        err?.response?.data?.detail ||
          "Something went wrong."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className={styles.dashboard}>
        <div className={styles.header}>
          <h1>Withdrawal Request</h1>
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.dashboard}>

      <div className={styles.header}>
        <h1>Withdrawal Request</h1>

        <p>
          Withdraw money from your trading wallet.
        </p>
      </div>

      {error && (
        <div className={styles.errorMessage}>
          {error}
        </div>
      )}

      {success && (
        <div className={styles.successMessage}>
          {success}
        </div>
      )}

      <div className={styles.withdrawCard}>

        <form onSubmit={handleSubmit}>
                      {/* ==========================
              Available Balance
          ========================== */}

          <div className={styles.balanceCard}>
            <div className={styles.balanceIcon}>
              <Wallet
                size={34}
                weight="fill"
                color="#fc5b3f"
              />
            </div>

            <div>
              <h3>Available Balance</h3>

              <h2>
                ₹{" "}
                {wallet?.balance
                  ? wallet.balance.toLocaleString()
                  : "0"}
              </h2>

              <p>
                Daily Interest :
                <strong>
                  {" "}
                  {wallet?.daily_interest_rate ?? 0}%
                </strong>
              </p>
            </div>
          </div>

          {/* ==========================
              Withdrawal Form
          ========================== */}

          <div className={styles.formSection}>
            <h2 className={styles.sectionTitle}>
              Withdrawal Details
            </h2>

            <div className={styles.formGrid}>
              <div className={styles.formGroup}>
                <label>Amount *</label>

                <input
                  type="number"
                  name="amount"
                  min="1"
                  step="0.01"
                  placeholder="Enter withdrawal amount"
                  value={formData.amount}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label>Remarks</label>

                <input
                  type="text"
                  name="remarks"
                  placeholder="Remarks (Optional)"
                  value={formData.remarks}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Warning */}

            <div className={styles.warningBox}>
              <Bank
                size={26}
                weight="fill"
                color="#f59e0b"
              />

              <div>
                <h4>Important</h4>

                <p>
                  Withdrawal amount will be transferred
                  to your registered bank account after
                  admin approval. Make sure your profile
                  and bank details are up to date.
                </p>
              </div>
            </div>

            {/* Submit */}

            <div className={styles.actionButtons}>
              <button
                type="submit"
                disabled={saving}
                className={styles.submitButton}
              >
                <ArrowCircleUp
                  size={22}
                  weight="fill"
                />

                {saving
                  ? "Submitting..."
                  : "Submit Withdrawal Request"}
              </button>
            </div>
          </div>

        </form>

      </div>

    </div>
  );
};

export default WithdrawalRequest;