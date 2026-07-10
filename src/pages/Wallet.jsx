import React, { useEffect, useState } from "react";
import styles from "./Wallet.module.css";

import {
  Wallet,
  CurrencyCircleDollar,
  TrendUp,
  TrendDown,
  ArrowsLeftRight,
  ClockCounterClockwise,
} from "@phosphor-icons/react";

import { useNavigate } from "react-router-dom";

import {
  getWalletBalance,
  getTransactions,
  getCreditRequests,
  getWithdrawalRequests,
} from "../services/walletService";

const WalletPage = () => {
  const navigate = useNavigate();

  const [wallet, setWallet] = useState(null);

  const [transactions, setTransactions] = useState([]);

  const [creditRequests, setCreditRequests] = useState([]);

  const [withdrawalRequests, setWithdrawalRequests] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const fetchWallet = async () => {
    try {
      setLoading(true);

      const [
        walletData,
        transactionData,
        creditData,
        withdrawalData,
      ] = await Promise.all([
        getWalletBalance(),
        getTransactions(),
        getCreditRequests(),
        getWithdrawalRequests(),
      ]);

      setWallet(walletData);

      setTransactions(transactionData);

      setCreditRequests(creditData);

      setWithdrawalRequests(withdrawalData);
    } catch (err) {
      console.error(err);

      setError("Unable to load wallet.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWallet();
  }, []);

  const totalCredits = creditRequests
    .filter((item) => item.status === "approved")
    .reduce((sum, item) => sum + item.amount, 0);

  const totalWithdrawals = withdrawalRequests
    .filter(
      (item) =>
        item.status === "approved" ||
        item.status === "completed"
    )
    .reduce((sum, item) => sum + item.amount, 0);

  const totalTransactions = transactions.length;

  const activities = transactions
    .slice(0, 4)
    .map((item) => ({
      title: item.description || item.type,
      date: new Date(item.created_at).toLocaleDateString(),
      icon:
        item.type === "credit" ? (
          <TrendUp size={22} weight="fill" />
        ) : (
          <TrendDown size={22} weight="fill" />
        ),
    }));

  if (loading) {
    return (
      <div className={styles.dashboard}>
        <div className={styles.header}>
          <h1>Wallet</h1>
          <p>Loading wallet...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.dashboard}>
      <div className={styles.header}>
        <h1>Wallet</h1>
        <p>Manage your wallet balance, credits and withdrawals.</p>
      </div>

      {error && (
        <div className={styles.errorMessage}>
          {error}
        </div>
      )}

      {/* Wallet Card */}

      <div className={styles.walletCard}>
        <div className={styles.walletTop}>
          <div>
            <div className={styles.walletIcon}>
              <Wallet size={36} weight="fill" />
            </div>

            <h3>Available Balance</h3>

            <h2>
              ₹{" "}
              {wallet?.balance
                ? wallet.balance.toLocaleString()
                : "0"}
            </h2>

            <p>
              Daily Interest :
              <span>
                {" "}
                {wallet?.daily_interest_rate ?? "-"}%
              </span>
            </p>

            <p>
              Last Interest :
              <span>
                {" "}
                {wallet?.last_interest_applied_at
                  ? new Date(
                      wallet.last_interest_applied_at
                    ).toLocaleDateString()
                  : "-"}
              </span>
            </p>
          </div>

          <div className={styles.walletButtons}>
            <button
              className={styles.creditButton}
              onClick={() =>
                navigate("/credit-request")
              }
            >
              Add Credit
            </button>

            <button
              className={styles.withdrawButton}
              onClick={() =>
                navigate("/withdrawal-request")
              }
            >
              Withdraw
            </button>
          </div>
        </div>
      </div>

            {/* Stats */}

      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <div className={styles.statIcon}>
            <TrendUp size={30} />
          </div>

          <h4>Total Credits</h4>

          <h2>₹ {totalCredits.toLocaleString()}</h2>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon}>
            <TrendDown size={30} />
          </div>

          <h4>Total Withdrawals</h4>

          <h2>₹ {totalWithdrawals.toLocaleString()}</h2>
        </div>

        <div className={styles.statCard}>
          <div className={styles.statIcon}>
            <ArrowsLeftRight size={30} />
          </div>

          <h4>Total Transactions</h4>

          <h2>{totalTransactions}</h2>
        </div>
      </div>

      {/* Bottom Grid */}

      <div className={styles.bottomGrid}>
        {/* Wallet Information */}

        <div className={styles.infoCard}>
          <h3>Wallet Information</h3>

          <div className={styles.infoRow}>
            <span>Status</span>
            <strong>Active</strong>
          </div>

          <div className={styles.infoRow}>
            <span>Currency</span>
            <strong>INR (₹)</strong>
          </div>

          <div className={styles.infoRow}>
            <span>Account Type</span>
            <strong>Trading Wallet</strong>
          </div>

          <div className={styles.infoRow}>
            <span>User ID</span>
            <strong>{wallet?.user_id}</strong>
          </div>

          <div className={styles.infoRow}>
            <span>Interest Rate</span>
            <strong>
              {wallet?.daily_interest_rate ?? "-"}%
            </strong>
          </div>
        </div>

        {/* Recent Activity */}

        <div className={styles.activityCard}>
          <div className={styles.activityHeader}>
            <h3>Recent Activity</h3>

            <button
              onClick={() =>
                navigate("/dashboard/transactions")
              }
            >
              View All
            </button>
          </div>

          {activities.length === 0 ? (
            <div
              style={{
                textAlign: "center",
                color: "#94a3b8",
                padding: "40px 0",
              }}
            >
              No recent activity found.
            </div>
          ) : (
            activities.map((item, index) => (
              <div
                key={index}
                className={styles.activityItem}
              >
                <div className={styles.activityLeft}>
                  <div className={styles.activityIcon}>
                    {item.icon}
                  </div>

                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.date}</p>
                  </div>
                </div>

                <ClockCounterClockwise
                  size={18}
                  color="#fc5b3f"
                />
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default WalletPage;