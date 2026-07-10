import React from 'react'
import { Link } from 'react-router-dom'
import styles from './Footer.module.css'

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerGrid}>
        {/* About */}
        <div className={styles.footerAbout}>
          <div className={styles.footerLogo}>
            <div className={styles.logoIcon}>FF</div>
            <div className={styles.logoText}>
              FutureFund
              <span>Investment Limited</span>
            </div>
          </div>
          <p>Empowering clients by helping them take control of their financial lives through transparent and innovative trading solutions.</p>
        </div>

        {/* Markets */}
        <div className={styles.footerCol}>
          <h4>Markets</h4>
          <Link to="/forex">Forex</Link>
          <Link to="/equities">Equities</Link>
          <Link to="/indices">Indices</Link>
          <Link to="/commodities">Commodities</Link>
        </div>

        {/* Platforms */}
        <div className={styles.footerCol}>
          <h4>Platforms</h4>
          <Link to="/trading-platforms">Web Platform</Link>
          <Link to="/trading-platforms">MetaTrader 5</Link>
          <Link to="/trading-platforms">Mobile Apps</Link>
          <Link to="/trading-platforms">Compare Features</Link>
        </div>

        {/* Company */}
        <div className={styles.footerCol}>
          <h4>Company</h4>
          <Link to="/about-us">About Us</Link>
          <Link to="/contact-us">Contact Us</Link>
          <Link to="/faq">FAQ</Link>
          <Link to="/login">Login</Link>
        </div>
      </div>

      {/* Risk Note */}
      <div className={styles.riskNote}>
        <strong>Risk Warning:</strong> Trading in financial markets carries a high level of risk and may not be suitable for all investors.
        You may lose more than your initial investment. Ensure you fully understand the risks involved before trading.
        Restricted Regions: FutureFund Investment Limited does not provide services for citizens/residents of the
        United States, Cuba, Iraq, Myanmar, North Korea, Sudan, India, UAE.
      </div>

      {/* Bottom */}
      <div className={styles.footerBottom}>
        <p>© 2024 FutureFund Investment Limited. All Rights Reserved.</p>
        <p>Registered No: 2025-00359 · Saint Lucia</p>
      </div>
    </footer>
  )
}

export default Footer
