import React from "react";
import { Routes, Route } from "react-router-dom";

import PublicLayout from "../layouts/PublicLayout";
import DashboardLayout from "../layouts/DashboardLayout";
import ProtectedRoute from "./ProtectedRoute";

// Public Pages
import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import ForgotPassword from "../pages/ForgotPassword";
import ResetPassword from "../pages/ResetPassword";

import Forex from "../pages/Forex";
import Equities from "../pages/Equities";
import Indices from "../pages/Indices";
import Commodities from "../pages/Commodities";

import JointAccount from "../pages/JointAccount";
import CorporateAccount from "../pages/CorporateAccount";
import IslamicAccount from "../pages/IslamicAccount";

import Autochartist from "../pages/Autochartist";
import VPS from "../pages/VPS";
import Leverage from "../pages/Leverage";
import Platforms from "../pages/Platforms";

import {
  About,
  FAQ,
  Account,
  Contact,
} from "../pages/StaticPages";

// Dashboard
import Dashboard from "../pages/Dashboard/Dashboard";

// Temporary Pages
import Profile from "../pages/Profile";

import WalletPage from "../pages/Wallet"

import Transactions from "../pages/Transactions"

import CreditRequest from "../pages/CreditRequest"

import WithdrawalRequest from "../pages/WithdrawalRequest"

const AppRoutes = () => {
  return (
    <Routes>

      {/* ================= PUBLIC ================= */}

      <Route element={<PublicLayout />}>

        <Route path="/" element={<Home />} />

        <Route path="/about-us" element={<About />} />

        <Route path="/faq" element={<FAQ />} />

        <Route path="/account" element={<Account />} />

        <Route
          path="/joint-account"
          element={<JointAccount />}
        />

        <Route
          path="/corporate-account"
          element={<CorporateAccount />}
        />

        <Route
          path="/islamic-account"
          element={<IslamicAccount />}
        />

        <Route
          path="/trading-platforms"
          element={<Platforms />}
        />

        <Route path="/forex" element={<Forex />} />

        <Route
          path="/equities"
          element={<Equities />}
        />

        <Route path="/indices" element={<Indices />} />

        <Route
          path="/commodities"
          element={<Commodities />}
        />

        <Route
          path="/autochartist"
          element={<Autochartist />}
        />

        <Route path="/vps" element={<VPS />} />

        <Route
          path="/leverage"
          element={<Leverage />}
        />

        <Route
          path="/contact"
          element={<Contact />}
        />

        <Route
          path="/contact-us"
          element={<Contact />}
        />

      </Route>

      {/* ============ AUTH (NO NAVBAR) ============ */}

      <Route path="/login" element={<Login />} />

      <Route
        path="/register"
        element={<Register />}
      />

      <Route
        path="/forgot-password"
        element={<ForgotPassword />}
      />

      <Route
        path="/reset-password"
        element={<ResetPassword />}
      />

      {/* ========== PROTECTED DASHBOARD ========== */}

      <Route element={<ProtectedRoute />}>

        <Route element={<DashboardLayout />}>

          <Route
            path="/dashboard"
            element={<Dashboard />}
          />

          <Route
            path="/profile"
            element={<Profile />}
          />

          <Route
            path="/wallet"
            element={<WalletPage />}
          />

          <Route
            path="/transactions"
            element={<Transactions />}
          />

          <Route
            path="/credit-request"
            element={<CreditRequest />}
          />

          <Route
            path="/withdrawal-request"
            element={<WithdrawalRequest />}
          />

        </Route>

      </Route>

    </Routes>
  );
};

export default AppRoutes;