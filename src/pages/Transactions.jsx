import React, { useEffect, useMemo, useState } from "react";
import styles from "./Transactions.module.css";

import {
  ArrowsLeftRight,
  TrendUp,
  TrendDown,
  MagnifyingGlass,
} from "@phosphor-icons/react";

import { getTransactions } from "../services/walletService";

const Transactions = () => {
  const [transactions, setTransactions] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [search, setSearch] = useState("");

  const [currentPage, setCurrentPage] = useState(1);

  const rowsPerPage = 10;

  // =============================
  // Load Transactions
  // =============================

  useEffect(() => {
    loadTransactions();
  }, []);

  const loadTransactions = async () => {
    try {
      setLoading(true);

      const data = await getTransactions();

      setTransactions(data);
    } catch (err) {
      console.error(err);

      setError("Unable to load transactions.");
    } finally {
      setLoading(false);
    }
  };

  // =============================
  // Search
  // =============================

  const filteredTransactions = useMemo(() => {
    return transactions.filter((item) => {
      return (
        item.type
          ?.toLowerCase()
          .includes(search.toLowerCase()) ||
        item.description
          ?.toLowerCase()
          .includes(search.toLowerCase())
      );
    });
  }, [transactions, search]);

  // =============================
  // Pagination
  // =============================

  const totalPages = Math.ceil(
    filteredTransactions.length / rowsPerPage
  );

  const paginatedTransactions =
    filteredTransactions.slice(
      (currentPage - 1) * rowsPerPage,
      currentPage * rowsPerPage
    );

  if (loading) {
    return (
      <div className={styles.dashboard}>
        <div className={styles.header}>
          <h1>Transactions</h1>
          <p>Loading transactions...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.dashboard}>
      {/* Header */}

      <div className={styles.header}>
        <h1>Transactions</h1>

        <p>
          View your wallet transaction history.
        </p>
      </div>

      {error && (
        <div className={styles.errorMessage}>
          {error}
        </div>
      )}

      {/* Search */}

      <div className={styles.searchCard}>
        <div className={styles.searchBox}>
          <MagnifyingGlass
            size={22}
            color="#94a3b8"
          />

          <input
            type="text"
            placeholder="Search by type or description..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />
        </div>
      </div>

      {/* Table */}

      <div className={styles.tableCard}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Date</th>
              <th>Type</th>
              <th>Amount</th>
              <th>Before</th>
              <th>After</th>
              <th>Description</th>
            </tr>
          </thead>

          <tbody>

             {paginatedTransactions.length === 0 ? (
            <tr>
              <td
                colSpan="6"
                className={styles.noData}
              >
                No transactions found.
              </td>
            </tr>
          ) : (
            paginatedTransactions.map((item) => (
              <tr key={item.id}>
                <td>
                  {new Date(
                    item.created_at
                  ).toLocaleDateString()}
                </td>

                <td>
                  <span
                    className={
                      item.type === "credit"
                        ? styles.creditBadge
                        : styles.debitBadge
                    }
                  >
                    {item.type === "credit" ? (
                      <>
                        <TrendUp
                          size={16}
                          weight="fill"
                        />
                        Credit
                      </>
                    ) : (
                      <>
                        <TrendDown
                          size={16}
                          weight="fill"
                        />
                        Withdrawal
                      </>
                    )}
                  </span>
                </td>

                <td
                  className={
                    item.type === "credit"
                      ? styles.creditAmount
                      : styles.debitAmount
                  }
                >
                  {item.type === "credit"
                    ? "+"
                    : "-"}
                  ₹{item.amount.toLocaleString()}
                </td>

                <td>
                  ₹
                  {item.balance_before.toLocaleString()}
                </td>

                <td>
                  ₹
                  {item.balance_after.toLocaleString()}
                </td>

                <td>
                  {item.description || "-"}
                </td>
              </tr>
            ))
          )}
          </tbody>
        </table>

        {/* ==========================
            Pagination
        ========================== */}

        {totalPages > 1 && (
          <div className={styles.pagination}>
            <button
              disabled={currentPage === 1}
              onClick={() =>
                setCurrentPage((prev) =>
                  prev - 1
                )
              }
            >
              Previous
            </button>

            <span>
              Page {currentPage} of {totalPages}
            </span>

            <button
              disabled={
                currentPage === totalPages
              }
              onClick={() =>
                setCurrentPage((prev) =>
                  prev + 1
                )
              }
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Transactions;