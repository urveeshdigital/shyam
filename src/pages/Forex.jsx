import React from 'react'
import styles from './Forex.module.css'

const Forex = () => {
  const features = [
    {
      icon: '💧',
      title: 'Most Liquid Market',
      description: 'The forex market is the largest and most liquid financial market in the world, with over $6 trillion traded daily.'
    },
    {
      icon: '📈',
      title: 'Long or Short, Both Trades',
      description: 'Trade in both directions - profit from rising markets with long positions or falling markets with short positions.'
    },
    {
      icon: '📊',
      title: 'Tight Spreads',
      description: 'Enjoy competitive spreads starting from 0.0 pips on major currency pairs, maximizing your trading potential.'
    }
  ]

  const reasons = [
    {
      icon: '🌐',
      title: 'Multilingual Support',
      description: 'Our support team speaks multiple languages to assist you in your preferred language, anytime you need help.'
    },
    {
      icon: '⭐',
      title: 'Optimum Client Service',
      description: 'Dedicated account managers and 24/5 customer support ensure your trading experience is smooth and hassle-free.'
    },
    {
      icon: '🏆',
      title: 'Experts in the Industry',
      description: 'With years of experience in financial markets, our team brings professional expertise to guide your trading journey.'
    }
  ]

  const steps = [
    {
      number: '01',
      title: 'Login & Open Your Account',
      description: 'Complete the formalities, register & verify your account. Get started in minutes with our simple onboarding process.'
    },
    {
      number: '02',
      title: 'Deposit your Funds',
      description: 'Add the funds in your capacity, get ready for the final stage. Choose from multiple payment methods for your convenience.'
    },
    {
      number: '03',
      title: 'Enjoy Trading',
      description: 'Reap the benefits & trade smart to enjoy profits. Access advanced tools and start trading with confidence.'
    }
  ]

  return (
    <div className={styles.page}>
      {/* Hero Section */}
      <div className={styles.heroSection}>
        <div 
          className={styles.heroBg} 
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1600&q=80'" }} 
        />
        <div className={styles.heroOverlay} />
        <div className={styles.heroText}>
         
          <h1>Forex Trading</h1>
          <p>Forex trading stands out as a highly favored and potentially profitable venture due to its distinction as the most liquid market. It provides an excellent avenue for speculating on geopolitical and economic developments, given the market's responsiveness to these factors.</p>
        </div>
      </div>

      {/* Main Content */}
      <div className={styles.content}>
        {/* Forex Info Section */}
        <div className={styles.forexInfo}>
          <div className={styles.forexInfoText}>
            <p>
              Forex operates as a decentralized market that runs around the clock, tracking international banking activities as they shift from one global market to another. One of the notable advantages of forex trading is the ability for traders to set automatic stop-loss and profit levels once they open a position.
            </p>
            <p>
              Due to the expansive reach of trade, commerce, and finance on a global scale, the forex market ranks among the largest and most liquid asset markets globally.
            </p>
          </div>
        </div>

        {/* Features Section */}
        <div className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionBadge}>Features</span>
            <h2>Why Trade Forex with Us?</h2>
            <p>Experience the benefits of trading in the world's most dynamic market</p>
          </div>
          <div className={styles.featuresGrid}>
            {features.map((feature, index) => (
              <div key={index} className={styles.featureCard}>
                <div className={styles.featureIcon}>{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Why FutureFund Section */}
        <div className={`${styles.section} ${styles.darkSection}`}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionBadge}>Why Choose Us</span>
            <h2>Why FutureFund Investment Limited?</h2>
            <p>Discover what sets us apart from the competition</p>
          </div>
          <div className={styles.reasonsGrid}>
            {reasons.map((reason, index) => (
              <div key={index} className={styles.reasonCard}>
                <div className={styles.reasonIcon}>{reason.icon}</div>
                <h3>{reason.title}</h3>
                <p>{reason.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Steps Section */}
        <div className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionBadge}>Get Started</span>
            <h2>Get Started in 3 Simple Steps</h2>
            <p>Start your trading journey with FutureFund Investment Limited today</p>
          </div>
          <div className={styles.stepsContainer}>
            {steps.map((step, index) => (
              <div key={index} className={styles.stepCard}>
                <div className={styles.stepNumber}>{step.number}</div>
                <div className={styles.stepContent}>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Info */}
        <div className={styles.footerInfo}>
          <div className={styles.footerGrid}>
            <div className={styles.footerItem}>
              <h4>Company News</h4>
              <ul>
                <li>Latest Market Updates</li>
                <li>Quarterly Reports</li>
                <li>Company Announcements</li>
              </ul>
            </div>
            <div className={styles.footerItem}>
              <h4>Partnership</h4>
              <ul>
                <li>Become a Partner</li>
                <li>IB Program</li>
                <li>Affiliate Program</li>
              </ul>
            </div>
            <div className={styles.footerItem}>
              <h4>FUTUREFUND</h4>
              <ul>
                <li>INVESTMENT LIMITED</li>
                <li>Equities</li>
                <li>Web platform</li>
                <li>Demo account</li>
                <li>News and trade ideas</li>
                <li>Forex</li>
                <li>Trading apps</li>
                <li>Standard account</li>
                <li>Trading strategy</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Forex