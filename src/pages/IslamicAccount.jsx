import React from 'react'
import styles from './IslamicAccount.module.css'

const IslamicAccount = () => {
  const accountTypes = [
    {
      name: 'ECN Islamic',
      spread: '0 pips',
      leverage: '1:500',
      minOrder: '0.01',
      features: ['Swap-free trading', 'Raw interbank spreads', 'Commission based', 'Free VPS', 'Shariah compliant'],
      color: '#00d4ff'
    },
    {
      name: 'Standard Islamic',
      spread: '0.5 pips',
      leverage: '1:500',
      minOrder: '0.01',
      features: ['Swap-free trading', 'No commission', 'MT5 platform', '24/5 support', 'Shariah compliant'],
      color: '#f59e0b'
    },
    {
      name: 'Pro Islamic',
      spread: '0.1 pips',
      leverage: '1:500',
      minOrder: '0.01',
      features: ['Swap-free trading', 'Priority support', 'VPS access', 'Advanced tools', 'Shariah compliant'],
      color: '#8b5cf6'
    },
    {
      name: 'Diamond Islamic',
      spread: '0.1 pips',
      leverage: '1:500',
      minOrder: '0.01',
      features: ['Swap-free trading', 'Dedicated manager', 'Custom spreads', 'Priority withdrawal', 'Shariah compliant'],
      color: '#ec4899'
    }
  ]

  const islamicBenefits = [
    {
      icon: '🕌',
      title: 'Shariah Compliant',
      description: 'All our Islamic accounts are fully compliant with Shariah law, ensuring your trading is halal and ethically sound.'
    },
    {
      icon: '💫',
      title: 'Swap-Free Trading',
      description: 'No swap or interest charges on overnight positions, making it ideal for Islamic traders who follow Shariah principles.'
    },
    {
      icon: '📜',
      title: 'Transparent Operations',
      description: 'Complete transparency in all operations with no hidden fees or charges, ensuring peace of mind for all traders.'
    },
    {
      icon: '🌍',
      title: 'Global Access',
      description: 'Trade global markets with the same benefits as our standard accounts, while maintaining Shariah compliance.'
    }
  ]

  return (
    <div className={styles.page}>
      {/* Hero Section */}
      <div className={styles.heroSection}>
        <div 
          className={styles.heroBg} 
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1582653291997-079a1c04e6a1?w=1400&q=80')" }} 
        />
        <div className={styles.heroOverlay} />
        <div className={styles.heroText}>
          <span className={styles.badge}>Islamic Accounts</span>
          <h1>Shariah Compliant Trading</h1>
          <p>Swap-free trading accounts designed for Muslim traders. Trade with confidence knowing your investments are fully Shariah compliant and ethically sound.</p>
        </div>
      </div>

      {/* Main Content */}
      <div className={styles.content}>
        <div className={styles.accountIntro}>
          <p>
            Islamic accounts, also known as swap-free accounts, are specially designed for Muslim traders 
            who wish to trade in accordance with Shariah law. These accounts do not charge or pay interest 
            (swap/rollover) on overnight positions, making them fully compliant with Islamic finance principles.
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

        {/* Islamic Benefits Section */}
        <div className={styles.benefitsSection}>
          <div className={styles.benefitsContent}>
            <h2>Why Choose an Islamic Account?</h2>
            <p>Trade with confidence and peace of mind</p>
            <div className={styles.benefitsGrid}>
              {islamicBenefits.map((benefit, index) => (
                <div key={index} className={styles.benefitCard}>
                  <div className={styles.benefitIcon}>{benefit.icon}</div>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        
        
      </div>
    </div>
  )
}

export default IslamicAccount