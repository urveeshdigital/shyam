import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  FaHome,
  FaUser,
  FaWallet,
  FaMoneyCheckAlt,
  FaHandHoldingUsd,
  FaExchangeAlt,
  FaSignOutAlt,
} from "react-icons/fa";

import styles from "./Sidebar.module.css";

// Agar backend logout API hai to uncomment kar dena
// import { logout } from "../services/authService";

const menuItems = [
  {
    title: "Dashboard",
    path: "/dashboard",
    icon: <FaHome />,
  },
  {
    title: "Profile",
    path: "/profile",
    icon: <FaUser />,
  },
  {
    title: "Wallet",
    path: "/wallet",
    icon: <FaWallet />,
  },
  {
    title: "Credit Request",
    path: "/credit-request",
    icon: <FaMoneyCheckAlt />,
  },
  {
    title: "Withdrawal",
    path: "/withdrawal-request",
    icon: <FaHandHoldingUsd />,
  },
  {
    title: "Transactions",
    path: "/transactions",
    icon: <FaExchangeAlt />,
  },

];

const Sidebar = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      // Agar backend logout endpoint hai to uncomment kar dena
      // await logout();

    } catch (error) {
      console.error("Logout Error:", error);
    } finally {
      // Remove all stored data
      localStorage.clear();
      sessionStorage.clear();

      // Redirect to login
      navigate("/login", { replace: true });

      // Prevent browser back button access
      window.location.reload();
    }
  };

  return (
    <aside className={styles.sidebar}>
      {/* Logo */}

      <div className={styles.logo}>
        <div className={styles.logoIcon}>FF</div>

        <div>
          <h2>Future Fund</h2>
          <span>Investment</span>
        </div>
      </div>

      {/* Menu */}

      <nav className={styles.menu}>
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              isActive
                ? `${styles.menuItem} ${styles.active}`
                : styles.menuItem
            }
          >
            <span className={styles.icon}>
              {item.icon}
            </span>

            <span>{item.title}</span>
          </NavLink>
        ))}
      </nav>

      {/* Logout */}

      <div className={styles.bottom}>
        <button
          className={styles.logoutBtn}
          onClick={handleLogout}
        >
          <FaSignOutAlt />

          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;