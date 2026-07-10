import React from "react";
import styles from "./StatCard.module.css";

const StatCard = ({ title, value, icon, color }) => {
  return (
    <div className={styles.card}>
      <div
        className={styles.icon}
        style={{ background: color }}
      >
        {icon}
      </div>

      <div className={styles.content}>
        <p>{title}</p>

        <h2>{value}</h2>
      </div>
    </div>
  );
};

export default StatCard;