import React from 'react'
import styles from './Platforms.module.css'

const Platforms = () => {
  const features = [
    {
      icon: '📊',
      title: 'Advanced Charting',
      description: 'Access professional-grade charting tools with multiple timeframes, indicators, and drawing tools for comprehensive technical analysis.'
    },
    {
      icon: '⚡',
      title: 'Single-Click Trading',
      description: 'Execute trades instantly with one click. Fast and efficient trading for capturing market opportunities in real-time.'
    },
    {
      icon: '📈',
      title: 'Technically Analyzed',
      description: 'Built-in technical analysis tools including 30+ indicators, 24 analytical objects, and multiple chart types for informed trading decisions.'
    }
  ]

  const mobileFeatures = [
    {
      icon: '📱',
      title: 'Interactive UI',
      description: 'User-friendly interface designed for seamless mobile trading with intuitive navigation and real-time market data.'
    },
    {
      icon: '⚡',
      title: 'Single-Click Trading',
      description: 'Trade with a single tap on your mobile device. Fast, efficient, and convenient trading on the go.'
    }
  ]

  const downloadOptions = [
    {
      icon: '💻',
      title: 'Desktop Terminal',
      description: 'Full-featured trading platform for Windows, Mac, and Linux. Download the complete MetaTrader 5 desktop application.'
    },
    {
      icon: '📱',
      title: 'Mobile iOS',
      description: 'Trade on the go with our iOS app. Available on the App Store for iPhone and iPad.'
    },
    {
      icon: '📱',
      title: 'Mobile Android',
      description: 'Trade anytime, anywhere with our Android app. Available on Google Play Store.'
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
          <span className={styles.badge}>Platforms</span>
          <h1>Trading Platforms</h1>
          <p>Trade forex, indices, gold, equities, commodities, ETFs, and much more on a single & popular trading platform. It is designed to give traders all the tools and charting to take advantage of market opportunities with ease.</p>
        </div>
      </div>

      {/* Main Content */}
      <div className={styles.content}>
        {/* Features Section */}
        <div className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionBadge}>Features</span>
            <h2>Trading made convenient at FutureFund Investment Limited</h2>
            <p>Harness the power of the MT5 platform, start mobile trading.</p>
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

        {/* ✅ MOBILE SECTION - "Find us on iOS and Android" YAHAN AAYEGA */}
        <div className={styles.mobileSection}>
          <div className={styles.mobileHeader}>
            <span className={styles.mobileBadge}>📱 Mobile Trading</span>
            <h2>Find us on iOS and Android</h2>
            <p>Harness the power of the MT5 platform, start mobile trading.</p>
          </div>
          <div className={styles.mobileGrid}>
            {mobileFeatures.map((feature, index) => (
              <div key={index} className={styles.mobileCard}>
                <div className={styles.mobileIcon}>{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Platform Info Section */}
        <div className={styles.platformInfo}>
          <h2>FutureFund Investment Limited</h2>
          <p className={styles.platformSubtitle}>
            FutureFund Investment Limited is an advanced version of the widely used platform with several improvements and additional features. It is one trading platform, with unlimited opportunities.
          </p>
          
          <div className={styles.infoGrid}>
            <div className={styles.infoItem}>
              <div className={styles.infoNumber}>01</div>
              <p>It allows you to start trading on the Forex, exchange, and futures markets from any browser and operating system, including Windows, Mac, and Linux.</p>
            </div>
            <div className={styles.infoItem}>
              <div className={styles.infoNumber}>02</div>
              <p>You can access the rich set of functions that are available in the FutureFund Investment Limited desktop platform directly on the web.</p>
            </div>
            <div className={styles.infoItem}>
              <div className={styles.infoNumber}>03</div>
              <p>You can analyze financial quotes & trade without downloading or installing any application.</p>
            </div>
            <div className={styles.infoItem}>
              <div className={styles.infoNumber}>04</div>
              <p>You can access your account and start trading in just a couple of clicks where any transmitted information is securely encrypted.</p>
            </div>
          </div>

          <div className={styles.platformTags}>
            <span>MetaQuotes</span>
            <span>MetaTrader 5</span>
            <span>FINTEZA</span>
          </div>
        </div>

        {/* Download Section */}
        <div className={styles.downloadSection}>
          <h2>Download FutureFund Investment Limited</h2>
          <div className={styles.downloadGrid}>
            {downloadOptions.map((option, index) => (
              <div key={index} className={styles.downloadCard}>
                <div className={styles.downloadIcon}>{option.icon}</div>
                <h3>{option.title}</h3>
                <p>{option.description}</p>
                <button className={styles.downloadBtn}>Download →</button>
              </div>
            ))}
          </div>
        </div>

        
      </div>
    </div>
  )
}

export default Platforms