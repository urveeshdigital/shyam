import React from 'react'
import styles from './Autochartist.module.css'

const Autochartist = () => {
  const features = [
    {
      icon: '📊',
      title: 'MT5, Web-Based, App-Based',
      description: 'Access Autochartist across all platforms - MetaTrader 5, Web Platform, and Mobile App. Trade from anywhere with seamless integration.'
    },
    {
      icon: '📈',
      title: 'Analyze a wide range of chart patterns',
      description: 'Identify emerging patterns including triangles, wedges, channels, and head & shoulders. Get real-time alerts on pattern formations.'
    },
    {
      icon: '🎯',
      title: 'Accurate direction with friendly interface',
      description: 'User-friendly interface with clear indications on price movements. Make informed trading decisions with confidence.'
    }
  ]

  const vpsFeatures = [
    {
      icon: '⚡',
      title: 'Low Latency & Poly Connected',
      description: 'Direct connection to our trading servers with minimal latency. Experience lightning-fast trade execution and real-time data streaming.'
    },
    {
      icon: '🛡️',
      title: 'Highly Protected & Secured',
      description: 'Enterprise-grade security with advanced encryption, DDoS protection, and 24/7 monitoring to keep your trading environment safe.'
    },
    {
      icon: '💬',
      title: 'Complete 24 hour Support',
      description: 'Round-the-clock technical support to assist you with any VPS-related issues. Our dedicated team is always available to help.'
    }
  ]

  return (
    <div className={styles.page}>
      {/* Hero Section */}
      <div className={styles.heroSection}>
        <div 
          className={styles.heroBg} 
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1400&q=80')" }} 
        />
        <div className={styles.heroOverlay} />
        <div className={styles.heroText}>
          <span className={styles.badge}>Autochartist</span>
          <h1>World's Leading Chart Pattern Recognition</h1>
          <p>Autochartist being the world's leading chart pattern recognition software makes technical tools easy & effective to implement.</p>
        </div>
      </div>

      {/* Main Content */}
      <div className={styles.content}>
        {/* Autochartist Info Section */}
        <div className={styles.autochartistInfo}>
          <div className={styles.infoContent}>
            <p>
              Its functionality helps to scan through the markets & identify emerging patterns. With this ready data in hand, you can have clear indications on the prices of where they are moving, enabling you to set up right for your next trade.
            </p>
          </div>
        </div>

        {/* Features Section */}
        <div className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionBadge}>Features</span>
            <h2> Autochartist</h2>
            <p>Empower your trading with advanced chart pattern recognition</p>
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

        {/* VPS Section */}
        <div className={styles.vpsSection}>
          <div className={styles.vpsHeader}>
            <span className={styles.vpsBadge}>VPS</span>
            <h2>Virtual Private Server</h2>
            <p>What other than connectivity can be an important factor?</p>
          </div>

          <div className={styles.vpsInfo}>
            <p>
              FutureFund Investment Limited works in line with 4XSolutions that provides clients easy access to a VPS infrastructure. 
              This process ensures a direct connection to our trading servers.
            </p>
          </div>

          <div className={styles.vpsGrid}>
            {vpsFeatures.map((vps, index) => (
              <div key={index} className={styles.vpsCard}>
                <div className={styles.vpsIcon}>{vps.icon}</div>
                <h3>{vps.title}</h3>
                <p>{vps.description}</p>
              </div>
            ))}
          </div>
        </div>

       

      </div>
    </div>
  )
}

export default Autochartist