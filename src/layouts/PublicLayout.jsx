import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import Home from '../pages/Home'
import Login from '../pages/Login'
import Register from '../pages/Register'
import ResetPassword from "../pages/ResetPassword";
import Forex from '../pages/Forex'
import ForgotPassword from "../pages/ForgotPassword";
import Equities from '../pages/Equities'
import Indices from '../pages/Indices'
import Commodities from '../pages/Commodities'
import JointAccount from '../pages/JointAccount'
import CorporateAccount from '../pages/CorporateAccount'
import IslamicAccount from '../pages/IslamicAccount'
import Autochartist from '../pages/Autochartist'
import VPS from '../pages/VPS'
import Leverage from '../pages/Leverage'
import Platforms from '../pages/Platforms'
import Profile from '../pages/Profile'
import DashboardLayout from "../layouts/DashboardLayout";
import Dashboard from "../pages/Dashboard/Dashboard";
import { About, FAQ, Account, Contact } from '../pages/StaticPages'

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/about-us" element={<About />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/account" element={<Account />} />
        <Route path="/joint-account" element={<JointAccount />} />
        <Route path="/dashboard" element={<DashboardLayout />}>
  <Route index element={<Dashboard />} />
</Route>
        <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route
      path="/reset-password"
      element={<ResetPassword />}
  />
        <Route path="/forex" element={<Forex />} />
        <Route path="/equities" element={<Equities />} />
        <Route path="/indices" element={<Indices />} />
        <Route path="/commodities" element={<Commodities />} />
        <Route path="/trading-platforms" element={<Platforms />} />
        <Route path="/corporate-account" element={<CorporateAccount />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/islamic-account" element={<IslamicAccount />} />
        <Route path="/autochartist" element={<Autochartist />} />
        <Route path="/vps" element={<VPS />} />
        <Route path="/leverage" element={<Leverage />} />
        <Route path="/profile" element={<Profile />} /> 

        <Route path="/contact-us" element={<Contact />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
