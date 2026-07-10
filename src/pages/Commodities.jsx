import React from 'react'
import styles from './Commodities.module.css'

const Commodities = () => {
  const features = [
    {
      icon: '🛢️',
      title: 'Highly Relevant',
      description: 'Commodities being familiar with routine lives make it easy to understand. From oil and gold to wheat and coffee, these are products we use every day.'
    },
    {
      icon: '🌍',
      title: 'Global Effect',
      description: 'The demand & supply of commodities is highly influenced by global events. Geopolitical tensions, weather conditions, and economic policies directly impact commodity prices.'
    },
    {
      icon: '📊',
      title: 'Risk but Profit Market',
      description: 'People who invest/speculate generally flock to commodities in uncertain times. Commodities often act as a hedge against inflation and market volatility.'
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
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1400&q=80')" }} 
        />
        <div className={styles.heroOverlay} />
        <div className={styles.heroText}>
          <h1> Commodities Trading</h1>
          <p>Global events have a significant impact on the pricing of commodities, prompting speculation on shifts in supply and demand for these resources. Traders engage in market activity centered on the prices of valuable metals, energy sources, and other similar commodities.</p>
        </div>
      </div>

      {/* Main Content */}
      <div className={styles.content}>
        {/* Commodities Info Section */}
        <div className={styles.commoditiesInfo}>
          <div className={styles.commoditiesInfoText}>
            <p>
              A commodity is a fundamental product utilized in trade, interchangeable with other goods of its kind. From an investor's perspective, commodities represent a valuable means to expand and diversify their portfolios beyond conventional securities.
            </p>
          </div>
        </div>

        {/* Features Section */}
        <div className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionBadge}>Features</span>
            <h2>Why Trade Commodities with Us?</h2>
            <p>Experience the benefits of trading in global commodity markets</p>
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

      </div>
    </div>
  )
}

export default Commodities