import React from "react";
import {
  FaBars,
  FaBell,
  FaSearch,
  FaUserCircle,
} from "react-icons/fa";

import styles from "./Navbar.module.css";

const Navbar = () => {
  return (
    <header className={styles.navbar}>
      {/* Left */}

      <div className={styles.left}>
        <button className={styles.menuBtn}>
          <FaBars />
        </button>

        <div className={styles.searchBox}>
          <FaSearch className={styles.searchIcon} />

          <input
            type="text"
            placeholder="Search..."
          />
        </div>
      </div>

      {/* Right */}

      <div className={styles.right}>
        <button className={styles.notification}>
          <FaBell />

          <span className={styles.badge}>3</span>
        </button>

        <div className={styles.wallet}>
          ₹ 0.00
        </div>

        <div className={styles.profile}>
          <FaUserCircle className={styles.avatar} />

          <div>
            <h4>Welcome</h4>
            <span>User</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;