import React from 'react'
import styles from './CorporateAccount.module.css'

const CorporateAccount = () => {
  const accountTypes = [
    {
      name: 'ECN Account',
      spread: '0 pips',
      leverage: '1:500',
      minOrder: '0.01',
      features: ['Raw interbank spreads', 'Commission based', 'Free VPS', 'Autochartist', 'Corporate Tier 1'],
      color: '#00d4ff'
    },
    {
      name: 'Standard Account',
      spread: '0.5 pips',
      leverage: '1:500',
      minOrder: '0.01',
      features: ['No commission', 'MT5 platform', '24/5 support', 'Demo account', 'Corporate Tier 2'],
      color: '#f59e0b'
    },
    {
      name: 'Pro Account',
      spread: '0.1 pips',
      leverage: '1:500',
      minOrder: '0.01',
      features: ['Priority support', 'Autochartist', 'VPS access', 'Advanced tools', 'Corporate Tier 3'],
      color: '#8b5cf6'
    },
    {
      name: 'Diamond Account',
      spread: '0.1 pips',
      leverage: '1:500',
      minOrder: '0.01',
      features: ['Dedicated manager', 'Custom spreads', 'All features', 'Priority withdrawal', 'Corporate Tier 4'],
      color: '#ec4899'
    }
  ]

  const corporateBenefits = [
    {
      icon: '🏢',
      title: 'Multi-User Access',
      description: 'Allow multiple team members to access and manage the account with customized permission levels.'
    },
    {
      icon: '📊',
      title: 'Advanced Reporting',
      description: 'Get detailed reports, analytics, and insights to track your corporate trading performance.'
    },
    {
      icon: '🛡️',
      title: 'Enhanced Security',
      description: 'Enterprise-grade security with multi-factor authentication and dedicated compliance support.'
    },
    {
      icon: '💼',
      title: 'Dedicated Account Manager',
      description: 'A dedicated relationship manager to assist with all your corporate trading needs.'
    }
  ]

  return (
    <div className={styles.page}>
      {/* Hero Section */}
      <div className={styles.heroSection}>
        <div 
          className={styles.heroBg} 
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1400&q=80')" }} 
        />
        <div className={styles.heroOverlay} />
        <div className={styles.heroText}>
          <span className={styles.badge}>Corporate Accounts</span>
          <h1>Corporate Trading Solutions</h1>
          <p>Tailored trading accounts designed for businesses, institutions, and professional traders. Manage your corporate portfolio with ease and efficiency.</p>
        </div>
      </div>

      {/* Main Content */}
      <div className={styles.content}>
        <div className={styles.accountIntro}>
          <p>
            Corporate accounts are designed specifically for businesses and institutions.
            Our corporate trading solutions offer flexible account structures, 
            advanced reporting, multi-user access, and dedicated support to help 
            you manage your corporate trading activities effectively.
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

export default CorporateAccount