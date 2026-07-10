import React from 'react'
import styles from './JointAccount.module.css'

const JointAccount = () => {
  const accountTypes = [
    {
      name: 'ECN Account',
      spread: '0 pips',
      leverage: '1:500',
      minOrder: '0.01',
      features: ['Raw interbank spreads', 'Commission based', 'Free VPS', 'Autochartist'],
      color: '#00d4ff'
    },
    {
      name: 'Standard Account',
      spread: '0.5 pips',
      leverage: '1:500',
      minOrder: '0.01',
      features: ['No commission', 'MT5 platform', '24/5 support', 'Demo account'],
      color: '#f59e0b'
    },
    {
      name: 'Pro Account',
      spread: '0.1 pips',
      leverage: '1:500',
      minOrder: '0.01',
      features: ['Priority support', 'Autochartist', 'VPS access', 'Advanced tools'],
      color: '#8b5cf6'
    },
    {
      name: 'Diamond Account',
      spread: '0.1 pips',
      leverage: '1:500',
      minOrder: '0.01',
      features: ['Dedicated manager', 'Custom spreads', 'All features', 'Priority withdrawal'],
      color: '#ec4899'
    }
  ]

  return (
    <div className={styles.page}>
      {/* Hero Section */}
      <div className={styles.heroSection}>
        <div 
          className={styles.heroBg} 
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1642790551116-18e4f019dd8d?w=1400&q=80')" }} 
        />
        <div className={styles.heroOverlay} />
        <div className={styles.heroText}>
         
          <h1>Choose the Right Account</h1>
          <p>Flexible trading accounts designed for every level of trader</p>
        </div>
      </div>

      {/* Main Content */}
      <div className={styles.content}>
        <div className={styles.accountIntro}>
          <p>
            Open a joint trading account and enjoy the benefits of trading together. 
            Our joint accounts offer flexibility, transparency, and shared control 
            over your trading activities.
          </p>
        </div>

        {/* Account Grid */}
        <div className={styles.accountsGrid}>
          {accountTypes.map((account, index) => (
            <div key={index} className={styles.accountCard}>
              <div 
                className={styles.accountBadge} 
                style={{ background: account.color }}
              >
                {account.name}
              </div>
              
              <div className={styles.accountDetails}>
                <div className={styles.detailItem}>
                  <span className={styles.detailLabel}>Spread From</span>
                  <span className={styles.detailValue}>{account.spread}</span>
                </div>
                <div className={styles.detailItem}>
                  <span className={styles.detailLabel}>Leverage Up To</span>
                  <span className={styles.detailValue}>{account.leverage}</span>
                </div>
                <div className={styles.detailItem}>
                  <span className={styles.detailLabel}>Min. Order Size</span>
                  <span className={styles.detailValue}>{account.minOrder}</span>
                </div>
              </div>

              <ul className={styles.featureList}>
                {account.features.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>

              <button className={styles.getStartedBtn}>
                Get started →
              </button>
            </div>
          ))}
        </div>

        

        
        </div>
      </div>
   
  )
}

export default JointAccount