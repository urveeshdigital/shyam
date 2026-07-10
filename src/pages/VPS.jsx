import React from 'react'
import styles from './VPS.module.css'

const VPS = () => {
  const vpsFeatures = [
    {
      icon: '⚡',
      title: 'Low Latency & Poly Connected',
      description: 'Direct connection to our trading servers with minimal latency. Experience lightning-fast trade execution and real-time data streaming without any delays.'
    },
    {
      icon: '🛡️',
      title: 'Highly Protected & Secured',
      description: 'Enterprise-grade security with advanced encryption, DDoS protection, and 24/7 monitoring to keep your trading environment safe and secure.'
    },
    {
      icon: '💬',
      title: 'Complete 24 hour Support',
      description: 'Round-the-clock technical support to assist you with any VPS-related issues. Our dedicated team is always available to help you.'
    }
  ]

  const benefits = [
    {
      icon: '🚀',
      title: 'Ultra-Fast Execution',
      description: 'Execute trades in milliseconds with direct market access and zero latency.'
    },
    {
      icon: '📊',
      title: '24/7 Trading',
      description: 'Keep your trading platforms running 24/7 without any interruptions or downtime.'
    },
    {
      icon: '🔒',
      title: 'Maximum Security',
      description: 'Advanced security protocols protect your trading activities and personal data.'
    },
    {
      icon: '🌐',
      title: 'Global Connectivity',
      description: 'Connect from anywhere in the world with stable and reliable network infrastructure.'
    }
  ]

  return (
    <div className={styles.page}>
      {/* Hero Section */}
      <div className={styles.heroSection}>
        <div 
          className={styles.heroBg} 
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1400&q=80')" }} 
        />
        <div className={styles.heroOverlay} />
        <div className={styles.heroText}>
          <span className={styles.badge}>VPS</span>
          <h1>Virtual Private Server</h1>
          <p>What other than connectivity can be an important factor?</p>
        </div>
      </div>

      {/* Main Content */}
      <div className={styles.content}>
        {/* VPS Info Section */}
        <div className={styles.vpsInfo}>
          <div className={styles.infoContent}>
            <p>
              FutureFund Investment Limited works in line with 4XSolutions that provides clients easy access to a VPS infrastructure. 
              This process ensures a direct connection to our trading servers.
            </p>
          </div>
        </div>

        {/* VPS Features Section */}
        <div className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionBadge}>Features</span>
            <h2>Why Choose Our VPS?</h2>
            <p>Experience the ultimate trading environment with our premium VPS solutions</p>
          </div>
          <div className={styles.featuresGrid}>
            {vpsFeatures.map((feature, index) => (
              <div key={index} className={styles.featureCard}>
                <div className={styles.featureIcon}>{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Benefits Section */}
        <div className={styles.benefitsSection}>
          <div className={styles.benefitsContent}>
            <h2>Benefits of Using VPS</h2>
            <p>Enhance your trading experience with our premium VPS services</p>
            <div className={styles.benefitsGrid}>
              {benefits.map((benefit, index) => (
                <div key={index} className={styles.benefitCard}>
                  <div className={styles.benefitIcon}>{benefit.icon}</div>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Why VPS Section */}
        <div className={styles.whySection}>
          <h2>Why You Need a VPS for Trading?</h2>
          <div className={styles.whyGrid}>
            <div className={styles.whyCard}>
              <div className={styles.whyNumber}>01</div>
              <h3>No Downtime</h3>
              <p>Your trading platforms stay online 24/7 without any interruptions, even if your local computer loses internet connection.</p>
            </div>
            <div className={styles.whyCard}>
              <div className={styles.whyNumber}>02</div>
              <h3>Speed & Performance</h3>
              <p>Ultra-fast execution speeds with minimal latency, giving you an edge in fast-moving markets.</p>
            </div>
            <div className={styles.whyCard}>
              <div className={styles.whyNumber}>03</div>
              <h3>Security & Stability</h3>
              <p>Enterprise-grade security with stable network connectivity ensures your trading is always protected.</p>
            </div>
            <div className={styles.whyCard}>
              <div className={styles.whyNumber}>04</div>
              <h3>Expert Support</h3>
              <p>24/7 technical support to assist you with any issues and ensure smooth trading operations.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default VPS