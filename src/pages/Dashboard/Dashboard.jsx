import React, { useEffect, useState } from "react";
import {
  FaWallet,
  FaExchangeAlt,
  FaArrowCircleDown,
  FaArrowCircleUp,
} from "react-icons/fa";

import TransactionTable from "../../components/Dashboard/TransactionTable/TransactionTable";
import StatCard from "../../components/Dashboard/StatCard/StatCard";

import {
  getWalletBalance,
  getTransactions,
  getCreditRequests,
  getWithdrawalRequests,
} from "../../services/walletService";

import styles from "./Dashboard.module.css";

const Dashboard = () => {
  const [loading, setLoading] = useState(true);

  const [walletBalance, setWalletBalance] = useState(0);
  const [transactions, setTransactions] = useState([]);
  const [creditRequests, setCreditRequests] = useState([]);
  const [withdrawalRequests, setWithdrawalRequests] = useState([]);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        setLoading(true);

        // Run all requests in parallel.
        // If one API fails, the others will still load.
        const balancePromise = getWalletBalance().catch(() => null);
        const transactionPromise = getTransactions().catch(() => []);
        const creditPromise = getCreditRequests().catch(() => []);
        const withdrawalPromise = getWithdrawalRequests().catch(() => []);

        const [
          balanceRes,
          transactionRes,
          creditRes,
          withdrawalRes,
        ] = await Promise.all([
          balancePromise,
          transactionPromise,
          creditPromise,
          withdrawalPromise,
        ]);

        // Wallet Balance
        setWalletBalance(balanceRes?.balance ?? 0);

        // Transactions
        setTransactions(
          Array.isArray(transactionRes) ? transactionRes : []
        );

        // Credit Requests
        setCreditRequests(
          Array.isArray(creditRes)
            ? creditRes
            : creditRes
            ? [creditRes]
            : []
        );

        // Withdrawal Requests
        setWithdrawalRequests(
          Array.isArray(withdrawalRes)
            ? withdrawalRes
            : withdrawalRes
            ? [withdrawalRes]
            : []
        );
      } catch (error) {
        console.error("Dashboard API Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <div className={styles.dashboard}>
        <p>Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className={styles.dashboard}>
      <div className={styles.header}>
        <div>
          <h1>Welcome Back 👋</h1>
          <p>Here's what's happening with your account today.</p>
        </div>
      </div>

      <div className={styles.cards}>
        <StatCard
          title="Wallet Balance"
          value={`₹${Number(walletBalance).toFixed(2)}`}
          icon={<FaWallet />}
          color="#FC5B3F"
        />

        <StatCard
          title="Transactions"
          value={transactions.length}
          icon={<FaExchangeAlt />}
          color="#3B82F6"
        />

        <StatCard
          title="Credit Requests"
          value={creditRequests.length}
          icon={<FaArrowCircleDown />}
          color="#22C55E"
        />

        <StatCard
          title="Withdrawals"
          value={withdrawalRequests.length}
          icon={<FaArrowCircleUp />}
          color="#EF4444"
        />
      </div>

      <div className={styles.placeholder}>
        <h2>Recent Transactions</h2>

        <TransactionTable transactions={transactions} />
      </div>
    </div>
  );
};

export default Dashboard;