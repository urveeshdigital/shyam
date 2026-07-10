import React, { useEffect, useState } from "react";
import styles from "./CreditRequest.module.css";

import {
  CurrencyCircleDollar,
  UploadSimple,
  QrCode,
} from "@phosphor-icons/react";

import {
  getAdminQR,
  createCreditRequest,
} from "../services/walletService";

const CreditRequest = () => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [qrCode, setQrCode] = useState("");

  const [formData, setFormData] = useState({
    amount: "",
    description: "",
    payment_proof: null,
  });

  //==========================
  // Load QR Code
  //==========================

  useEffect(() => {
    loadQRCode();
  }, []);

  const loadQRCode = async () => {
    try {
      setLoading(true);

      const data = await getAdminQR();

      setQrCode(data.qr_code_url);
    } catch (err) {
      console.error(err);

      setError("Unable to load payment QR.");
    } finally {
      setLoading(false);
    }
  };

  //==========================
  // Text Inputs
  //==========================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  //==========================
  // File Upload
  //==========================

  const handleFileChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const allowed = [
      "image/jpeg",
      "image/png",
      "application/pdf",
    ];

    if (!allowed.includes(file.type)) {
      setError("Only JPG, PNG and PDF files are allowed.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Maximum file size is 5 MB.");
      return;
    }

    setError("");

    setFormData((prev) => ({
      ...prev,
      payment_proof: file,
    }));
  };

  //==========================
  // Submit
  //==========================

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.amount) {
      return setError("Please enter amount.");
    }

    try {
      setSaving(true);

      setError("");
      setSuccess("");

      const payload = new FormData();

      payload.append("amount", formData.amount);

      payload.append(
        "description",
        formData.description
      );

      if (formData.payment_proof) {
        payload.append(
          "payment_proof",
          formData.payment_proof
        );
      }

      await createCreditRequest(payload);

      setSuccess(
        "Credit request submitted successfully."
      );

      setFormData({
        amount: "",
        description: "",
        payment_proof: null,
      });

      document.getElementById(
        "paymentProof"
      ).value = "";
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
          <h1>Credit Request</h1>

          <p>Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.dashboard}>

      <div className={styles.header}>
        <h1>Credit Request</h1>

        <p>
          Add funds to your trading wallet.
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

      <div className={styles.creditCard}>

        <form
          onSubmit={handleSubmit}
          encType="multipart/form-data"
        >

                  {/* ==========================
              Payment QR
          ========================== */}

          <div className={styles.qrCard}>
            <div className={styles.qrHeader}>
              <QrCode
                size={34}
                weight="fill"
                color="#fc5b3f"
              />

              <div>
                <h2>Admin Payment QR</h2>

                <p>
                  Scan this QR using any UPI app and
                  complete your payment before submitting
                  the request.
                </p>
              </div>
            </div>

            <div className={styles.qrImageWrapper}>
              {qrCode ? (
                <img
                  src={qrCode}
                  alt="Admin QR"
                  className={styles.qrImage}
                />
              ) : (
                <div className={styles.noQr}>
                  QR Code Not Available
                </div>
              )}
            </div>
          </div>

          {/* ==========================
              Request Form
          ========================== */}

          <div className={styles.formSection}>
            <h2 className={styles.sectionTitle}>
              Credit Details
            </h2>

            <div className={styles.formGrid}>
              <div className={styles.formGroup}>
                <label>
                  Amount <span>*</span>
                </label>

                <input
                  type="number"
                  min="1"
                  step="0.01"
                  name="amount"
                  placeholder="Enter Amount"
                  value={formData.amount}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label>Description</label>

                <input
                  type="text"
                  name="description"
                  placeholder="Payment Remarks (Optional)"
                  value={formData.description}
                  onChange={handleChange}
                />
              </div>
            </div>

            {/* Upload */}

            <div className={styles.formGroup}>
              <label>
                Payment Proof <span>*</span>
              </label>

              <label
                htmlFor="paymentProof"
                className={styles.uploadBox}
              >
                <UploadSimple
                  size={38}
                  color="#fc5b3f"
                />

                <h4>
                  Click to upload payment proof
                </h4>

                <p>
                  JPG, PNG or PDF (Maximum 5MB)
                </p>

                <input
                  id="paymentProof"
                  type="file"
                  accept=".jpg,.jpeg,.png,.pdf"
                  onChange={handleFileChange}
                  hidden
                />
              </label>

              {formData.payment_proof && (
                <div className={styles.filePreview}>
                  <CurrencyCircleDollar
                    size={20}
                    weight="fill"
                    color="#22c55e"
                  />

                  <span>
                    {formData.payment_proof.name}
                  </span>
                </div>
              )}
            </div>

            <div className={styles.actionButtons}>
              <button
                type="submit"
                className={styles.submitButton}
                disabled={saving}
              >
                {saving
                  ? "Submitting..."
                  : "Submit Credit Request"}
              </button>
            </div>
          </div>

        </form>
      </div>
    </div>
  );
};

export default CreditRequest;