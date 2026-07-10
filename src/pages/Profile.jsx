import React, { useEffect, useState } from "react";
import styles from "./Profile.module.css";

import {
  getProfile,
  completeProfile,
  updateProfile,
} from "../services/profileService";

const initialState = {
  full_name: "",
  dob: "",
  gender: "",
  email: "",
  phone_number: "",
  state: "",
  city: "",
  pincode: "",
  address: "",
  account_holder_name: "",
  account_number: "",
  ifsc_code: "",
  bank_name: "",
  branch: "",

  aadhar_card: null,
  pan_card: null,
};

const Profile = () => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [profileExists, setProfileExists] = useState(false);

  const [formData, setFormData] = useState(initialState);

  // Existing uploaded files
  const [documentUrls, setDocumentUrls] = useState({
    aadhar_card: "",
    pan_card: "",
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getProfile();

      if (data) {
        setProfileExists(true);

        setFormData({
          full_name: data.full_name || "",
          dob: data.dob || "",
          gender: data.gender || "",
          email: data.email || "",
          phone_number: data.phone_number || "",
          state: data.state || "",
          city: data.city || "",
          pincode: data.pincode || "",
          address: data.address || "",
          account_holder_name: data.account_holder_name || "",
          account_number: data.account_number || "",
          ifsc_code: data.ifsc_code || "",
          bank_name: data.bank_name || "",
          branch: data.branch || "",

          // Browser file input me value set nahi hoti
          aadhar_card: null,
          pan_card: null,
        });

        setDocumentUrls({
          aadhar_card: data.aadhar_card || "",
          pan_card: data.pan_card || "",
        });
      }
    } catch (err) {
      console.log(err);

      setProfileExists(false);

      setFormData(initialState);

      setDocumentUrls({
        aadhar_card: "",
        pan_card: "",
      });
    } finally {
      setLoading(false);
    }
  };

  // Text Inputs
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // File Inputs
  const handleFileChange = (e) => {
    const { name, files } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: files?.length ? files[0] : null,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const payload = new FormData();

      Object.entries(formData).forEach(([key, value]) => {
        if (value !== null && value !== "") {
          payload.append(key, value);
        }
      });

      if (profileExists) {
        await updateProfile(payload);

        setSuccess("Profile updated successfully.");
      } else {
        await completeProfile(payload);

        setSuccess("Profile completed successfully.");

        setProfileExists(true);
      }

      await fetchProfile();
    } catch (err) {
      console.error(err);

      setError(
        err?.response?.data?.detail ||
          err?.response?.data?.message ||
          "Something went wrong."
      );
    } finally {
      setSaving(false);
    }
  };

  // ======================
// Personal Details
// ======================

const renderPersonalSection = () => (
  <div className={styles.formSection}>
    <h2 className={styles.sectionTitle}>Personal Details</h2>

    <div className={styles.formGrid}>
      <div className={styles.formGroup}>
        <label>Full Name</label>

        <input
          type="text"
          name="full_name"
          value={formData.full_name}
          onChange={handleChange}
          placeholder="Enter full name"
          required
        />
      </div>

      <div className={styles.formGroup}>
        <label>Date of Birth</label>

        <input
          type="date"
          name="dob"
          value={formData.dob}
          onChange={handleChange}
          required
        />
      </div>

      <div className={styles.formGroup}>
        <label>Gender</label>

        <select
          name="gender"
          value={formData.gender}
          onChange={handleChange}
          required
        >
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>
      </div>

      <div className={styles.formGroup}>
        <label>Email</label>

        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />
      </div>

      <div className={styles.formGroup}>
        <label>Phone Number</label>

        <input
          type="text"
          name="phone_number"
          value={formData.phone_number}
          onChange={handleChange}
          required
        />
      </div>

      <div className={styles.formGroup}>
        <label>State</label>

        <input
          type="text"
          name="state"
          value={formData.state}
          onChange={handleChange}
          required
        />
      </div>

      <div className={styles.formGroup}>
        <label>City</label>

        <input
          type="text"
          name="city"
          value={formData.city}
          onChange={handleChange}
          required
        />
      </div>

      <div className={styles.formGroup}>
        <label>Pincode</label>

        <input
          type="text"
          name="pincode"
          value={formData.pincode}
          onChange={handleChange}
          required
        />
      </div>
    </div>

    <div className={styles.formGroup}>
      <label>Address</label>

      <textarea
        rows={4}
        name="address"
        value={formData.address}
        onChange={handleChange}
        required
      />
    </div>
  </div>
);

// ======================
// Bank Details
// ======================

const renderBankSection = () => (
  <div className={styles.formSection}>
    <h2 className={styles.sectionTitle}>Bank Details</h2>

    <div className={styles.formGrid}>
      <div className={styles.formGroup}>
        <label>Account Holder Name</label>

        <input
          type="text"
          name="account_holder_name"
          value={formData.account_holder_name}
          onChange={handleChange}
          required
        />
      </div>

      <div className={styles.formGroup}>
        <label>Account Number</label>

        <input
          type="text"
          name="account_number"
          value={formData.account_number}
          onChange={handleChange}
          required
        />
      </div>

      <div className={styles.formGroup}>
        <label>IFSC Code</label>

        <input
          type="text"
          name="ifsc_code"
          value={formData.ifsc_code}
          onChange={handleChange}
          required
        />
      </div>

      <div className={styles.formGroup}>
        <label>Bank Name</label>

        <input
          type="text"
          name="bank_name"
          value={formData.bank_name}
          onChange={handleChange}
          required
        />
      </div>

      <div className={styles.formGroup}>
        <label>Branch</label>

        <input
          type="text"
          name="branch"
          value={formData.branch}
          onChange={handleChange}
          required
        />
      </div>
    </div>
  </div>
);

// ======================
// Documents
// ======================

const renderDocumentSection = () => (
  <div className={styles.formSection}>
    <h2 className={styles.sectionTitle}>Documents</h2>

    <div className={styles.formGrid}>
      <div className={styles.formGroup}>
        <label>Aadhaar Card</label>

        {documentUrls.aadhar_card && (
          <div style={{ marginBottom: 10 }}>
            <a
              href={documentUrls.aadhar_card}
              target="_blank"
              rel="noreferrer"
            >
              View Uploaded Aadhaar
            </a>
          </div>
        )}

        <input
          type="file"
          name="aadhar_card"
          accept=".jpg,.jpeg,.png,.pdf"
          onChange={handleFileChange}
        />

        {formData.aadhar_card && (
          <small>{formData.aadhar_card.name}</small>
        )}
      </div>

      <div className={styles.formGroup}>
        <label>PAN Card</label>

        {documentUrls.pan_card && (
          <div style={{ marginBottom: 10 }}>
            <a
              href={documentUrls.pan_card}
              target="_blank"
              rel="noreferrer"
            >
              View Uploaded PAN
            </a>
          </div>
        )}

        <input
          type="file"
          name="pan_card"
          accept=".jpg,.jpeg,.png,.pdf"
          onChange={handleFileChange}
        />

        {formData.pan_card && (
          <small>{formData.pan_card.name}</small>
        )}
      </div>
    </div>
  </div>
);

if (loading) {
  return (
    <div className={styles.dashboard}>
      <div className={styles.header}>
        <h1>My Profile</h1>
        <p>Loading profile...</p>
      </div>
    </div>
  );
}

return (
  <div className={styles.dashboard}>
    <div className={styles.header}>
      <div>
        <h1>My Profile</h1>
        <p>Manage your personal information and bank details.</p>
      </div>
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

    <div className={styles.profileCard}>
      <form
        onSubmit={handleSubmit}
        className={styles.profileForm}
        encType="multipart/form-data"
      >
        {renderPersonalSection()}

        {renderBankSection()}

        {renderDocumentSection()}

        <div className={styles.actionButtons}>
          <button
            type="submit"
            className={styles.saveButton}
            disabled={saving}
          >
            {saving
              ? "Saving..."
              : profileExists
              ? "Update Profile"
              : "Complete Profile"}
          </button>

          <button
            type="button"
            className={styles.resetButton}
            onClick={fetchProfile}
            disabled={saving}
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  </div>
);

};

export default Profile;