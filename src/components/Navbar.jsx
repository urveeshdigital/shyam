import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import styles from './Navbar.module.css'
import logo from "../assets/logo.webp";

const Navbar = () => {
  const [openDropdown, setOpenDropdown] = useState(null)
  const location = useLocation()
  const [mobileMenu, setMobileMenu] = useState(false);
  const toggleDropdown = (name) => {
    setOpenDropdown(openDropdown === name ? null : name)
  }

  return (
    <nav className={styles.nav}>
      {/* Logo */}
      <Link to="/" className={styles.logo}>
  <img
    src={logo}
    alt="FutureFund Investment Limited"
    className={styles.logoImage}
  />
</Link>
<button
  className={styles.menuBtn}
  onClick={() => setMobileMenu(!mobileMenu)}
>
  ☰
</button>

      {/* Nav Links */}
<div
  className={`${styles.navLinks} ${
    mobileMenu ? styles.active : ""
  }`}
>

       <Link
  to="/"
  className={styles.navLink}
  onClick={() => setMobileMenu(false)}
>
  Home
</Link>

        {/* Company Dropdown */}
        <div className={styles.navItem}>
          <button className={styles.navLink} onClick={() => toggleDropdown('company')}>
            Company <span className={styles.arrow}>▾</span>
          </button>
          {openDropdown === 'company' && (
            <div className={styles.dropdown}>
              <Link to="/about-us" className={styles.dropLink} onClick={() => setOpenDropdown(null)}>About Us</Link>
              <Link to="/contact-us" className={styles.dropLink} onClick={() => setOpenDropdown(null)}>Contact Us</Link>
              <Link to="/faq" className={styles.dropLink} onClick={() => setOpenDropdown(null)}>FAQ</Link>
            </div>
          )}
        </div>

        {/* Trading Dropdown */}
<div className={styles.navItem}>
  <button
    className={styles.navLink}
    onClick={() => toggleDropdown("trading")}
  >
    Trading <span className={styles.arrow}>▾</span>
  </button>

  {openDropdown === "trading" && (
    <div className={styles.megaDropdown}>

      <div className={styles.dropdownColumn}>
        <h4>Trading Instruments</h4>

        <Link to="/forex" className={styles.dropLink} onClick={() => setOpenDropdown(null)}>Forex</Link>
        <Link to="/equities" className={styles.dropLink} onClick={() => setOpenDropdown(null)}>Equities</Link>
        <Link to="/indices" className={styles.dropLink} onClick={() => setOpenDropdown(null)}>Indices</Link>
        <Link to="/commodities" className={styles.dropLink} onClick={() => setOpenDropdown(null)}>Commodities</Link>
      </div>

      <div className={styles.dropdownColumn}>
        <h4>Account Types</h4>

        <Link to="/account" className={styles.dropLink} onClick={() => setOpenDropdown(null)}>Standard Account</Link>
        <Link to="/joint-account" className={styles.dropLink} onClick={() => setOpenDropdown(null)}>Joint Account</Link>
        <Link to="/corporate-account" className={styles.dropLink} onClick={() => setOpenDropdown(null)}>Corporate Account</Link>
        <Link to="/islamic-account" className={styles.dropLink} onClick={() => setOpenDropdown(null)}>Islamic Account</Link>
      </div>

      <div className={styles.dropdownColumn}>
        <h4>Trading Tools</h4>

        <Link to="/autochartist" className={styles.dropLink} onClick={() => setOpenDropdown(null)}>Autochartist</Link>
        <Link to="/vps" className={styles.dropLink} onClick={() => setOpenDropdown(null)}>VPS Hosting</Link>
        <Link to="/mql5" className={styles.dropLink} onClick={() => setOpenDropdown(null)}>MQL5</Link>
        <Link to="/leverage" className={styles.dropLink} onClick={() => setOpenDropdown(null)}>Leverage & Swaps</Link>
      </div>


    </div>
  )}
</div>
        
        <Link to="/trading-platforms" className={styles.navLink}>Platforms</Link>

        <Link to="/faq" className={styles.navLink}>FAQ</Link>
        <Link to="/profile" className={styles.navLink}>Profile</Link>
        <Link to="/login" className={styles.navLink}>Login</Link>
      </div>
    </nav>
  )
}

export default Navbar