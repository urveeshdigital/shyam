import React from 'react'
import styles from './Equities.module.css'

const Equities = () => {
  const features = [
    {
      icon: '🏢',
      title: 'Known Brands',
      description: 'Trade with the shares of world-famous companies. Access global stock markets and invest in industry leaders like Apple, Microsoft, Amazon, and more.'
    },
    {
      icon: '🚀',
      title: 'Easy Access',
      description: 'Availability of small margins makes it efficient. Start trading with minimal capital and enjoy the flexibility of fractional shares.'
    },
    {
      icon: '📈',
      title: 'Long/Short Both',
      description: 'Trade in bull/bear, both the markets. Profit from rising markets with long positions or falling markets with short positions.'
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
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1400&q=80')" }} 
        />
        <div className={styles.heroOverlay} />
        <div className={styles.heroText}>
         
          <h1>Equities Trading</h1>
          <p>Gain access to global stock markets and execute trades based on real-time data reflecting the fluctuations in share prices. Engage in trading with some of the largest and most prominent companies in the world.</p>
        </div>
      </div>

      {/* Main Content */}
      <div className={styles.content}>
        {/* Equities Info Section */}
        <div className={styles.equitiesInfo}>
          <div className={styles.equitiesInfoText}>
            <p>
              This represents a fundamental pillar of a market economy, offering investors the invaluable chance to acquire a stake in a company's ownership. This ownership share carries the potential for future gains, dependent on the company's performance.
            </p>
          </div>
        </div>

        {/* Features Section */}
        <div className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionBadge}>Features</span>
            <h2>Why Trade Equities with Us?</h2>
            <p>Experience the benefits of trading in global stock markets</p>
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
            <h2>Why FutureFund Investment Limited</h2>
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

export default Equities