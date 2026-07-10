import React from "react";
import styles from "./TransactionTable.module.css";

const TransactionTable = ({ transactions = [] }) => {
  const formatAmount = (amount) => {
    return `₹${Number(amount || 0).toLocaleString("en-IN")}`;
  };

  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const getTypeClass = (type) => {
    switch (type?.toLowerCase()) {
      case "credit":
        return styles.credit;

      case "withdrawal":
      case "withdraw":
      case "debit":
        return styles.withdraw;

      default:
        return "";
    }
  };

  const getStatusClass = (status) => {
    switch (status?.toLowerCase()) {
      case "completed":
      case "success":
      case "approved":
        return styles.completed;

      case "pending":
        return styles.pending;

      case "rejected":
      case "failed":
      case "cancelled":
        return styles.rejected;

      default:
        return "";
    }
  };

  return (
    <div className={styles.tableCard}>
      <div className={styles.header}>
        <h2>Recent Transactions</h2>
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>#</th>
              <th>Amount</th>
              <th>Type</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            {transactions.length > 0 ? (
              transactions.map((item, index) => (
                <tr key={item.id || index}>
                  <td>{index + 1}</td>

                  <td>{formatAmount(item.amount)}</td>

                  <td>
                    <span className={getTypeClass(item.type)}>
                      {item.type
                        ? item.type.charAt(0).toUpperCase() +
                          item.type.slice(1)
                        : "-"}
                    </span>
                  </td>

                  <td>
                    <span
                      className={`${styles.status} ${getStatusClass(
                        item.status
                      )}`}
                    >
                      {item.status
                        ? item.status.charAt(0).toUpperCase() +
                          item.status.slice(1)
                        : "-"}
                    </span>
                  </td>

                  <td>{formatDate(item.created_at)}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="5"
                  style={{
                    textAlign: "center",
                    padding: "30px",
                    color: "#6B7280",
                  }}
                >
                  No transactions found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionTable;