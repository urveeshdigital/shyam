import React, { useState } from 'react'
import styles from './Leverage.module.css'

const Leverage = () => {
  const [activeTab, setActiveTab] = useState('leverage')

  const tabs = [
    { id: 'leverage', label: 'Leverage' },
    { id: 'swaps', label: 'Swaps' },
    { id: 'dividends', label: 'Dividends & Corporate Actions' },
    { id: 'rollovers', label: 'Rollovers' },
    { id: 'notifications', label: 'Market Notifications' }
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
          <span className={styles.badge}>Conditions</span>
          <h1>Product Specifications</h1>
          <p>Here is detailed product information for all the instruments we offer. You can also find them in the trading platform in the 'specification' section of the instruments.</p>
        </div>
      </div>

      {/* Main Content */}
      <div className={styles.content}>
        {/* Tabs */}
        <div className={styles.tabsContainer}>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`${styles.tabBtn} ${activeTab === tab.id ? styles.tabBtnActive : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className={styles.tabContent}>
          {/* Leverage Tab */}
          {activeTab === 'leverage' && (
            <div className={styles.tabPanel}>
              <h2>Leverage</h2>
              <div className={styles.contentCard}>
                <p>
                  This concept enables you to place trades using a small amount of the value of the trade as a deposit, known as the margin. Leverage can prove to be an immensely useful tool for clients & take advantage of all the movements in the market over small amounts of capital.
                </p>
                <p>
                  However, there are certain risks that can magnify the losses. Thus, we recommended using effective risk mitigation tools (such as stop-loss orders) and money management while trading with leverage so as to mitigate the risks of trading.
                </p>
              </div>

              <div className={styles.leverageTable}>
                <h3>Leverage by Instrument</h3>
                <div className={styles.tableWrapper}>
                  <table>
                    <thead>
                      <tr>
                        <th>Instrument</th>
                        <th>Leverage</th>
                        <th>Margin</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr><td>Forex Major</td><td>1:500</td><td>0.20%</td></tr>
                      <tr><td>Forex Minor</td><td>1:200</td><td>0.50%</td></tr>
                      <tr><td>Forex Exotic</td><td>1:100</td><td>1.00%</td></tr>
                      <tr><td>Indices</td><td>1:200</td><td>0.50%</td></tr>
                      <tr><td>Commodities (Gold)</td><td>1:200</td><td>0.50%</td></tr>
                      <tr><td>Commodities (Oil)</td><td>1:100</td><td>1.00%</td></tr>
                      <tr><td>Equities</td><td>1:20</td><td>5.00%</td></tr>
                      <tr><td>Cryptocurrencies</td><td>1:10</td><td>10.00%</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Swaps Tab */}
          {activeTab === 'swaps' && (
            <div className={styles.tabPanel}>
              <h2>Swaps</h2>
              <div className={styles.contentCard}>
                <p>
                  When you hold a position overnight, you owe SWAP charges. It is actually the cost of borrowing between the value of one currency against the other in a Forex Pair or the outright finance charge of leverage on instruments. You may pay or even receive overnight fees.
                </p>
                <p>
                  To view, overnight fees are available in the 'Product Specifications' of each instrument in the trading platform. Just like a spread charge, they are quoted in points and applied to your trade overnight just like a spread charge.
                </p>
              </div>

              <div className={styles.infoBox}>
                <div className={styles.infoIcon}>💡</div>
                <div>
                  <h4>How Swap Works?</h4>
                  <p>When you hold a position past 5:00 PM (EST), you will either be credited or debited a swap fee depending on the direction of your trade and the interest rate differential between the two currencies.</p>
                </div>
              </div>
            </div>
          )}

          {/* Dividends Tab */}
          {activeTab === 'dividends' && (
            <div className={styles.tabPanel}>
              <h2>Dividends &amp; Corporate Actions</h2>
              <div className={styles.contentCard}>
                <p>
                  Equity-based instruments are subject to a number of Corporate Actions and Dividend Adjustments.
                </p>
                <p>
                  When a dividend is paid out, an Index price is re-valued to adjust for the dividend payment. This price adjustment means that a client should neither benefit nor be penalized. Thus, the difference i.e. the 'dividend' is adjusted to the P&amp;L of the trade.
                </p>
                <p>
                  <strong>Trading Equities (CFD) includes all &amp; is never limited to:</strong>
                </p>
              </div>

              <div className={styles.corporateGrid}>
                <div className={styles.corporateCard}>
                  <div className={styles.corporateIcon}>📊</div>
                  <h4>Stock Split</h4>
                  <p>Shareholders are issued new shares according to the ratio of their holding</p>
                </div>
                <div className={styles.corporateCard}>
                  <div className={styles.corporateIcon}>🎁</div>
                  <h4>Bonus Issue</h4>
                  <p>The unlikely event that a company may issue free shares to shareholders</p>
                </div>
                <div className={styles.corporateCard}>
                  <div className={styles.corporateIcon}>📋</div>
                  <h4>Rights Issue</h4>
                  <p>The option for existing shareholders to exercise an option to buy new shares on issue</p>
                </div>
                <div className={styles.corporateCard}>
                  <div className={styles.corporateIcon}>🔄</div>
                  <h4>Buyback</h4>
                  <p>When a company decides to buyback its own shares from shareholders</p>
                </div>
              </div>
            </div>
          )}

          {/* Rollovers Tab */}
          {activeTab === 'rollovers' && (
            <div className={styles.tabPanel}>
              <h2>Rollovers</h2>
              <div className={styles.contentCard}>
                <p>
                  A point where the contract expires and no delivery takes place of the asset is an expiry date which is set for all future contracts. At this point, FutureFund Investment Limited offers CFD Futures, which means our contracts don't expire but roll forward to the next period. This allows clients to keep trading and holding positions.
                </p>
                <p>
                  When a CFD Future contract is rolled, it is adjusted from the current month's expiry date to the next month's expiry date. To ensure that clients are not disadvantaged from these rollovers, the change in the two prices is adjusted to client accounts.
                </p>
              </div>

              <div className={styles.infoBox}>
                <div className={styles.infoIcon}>🔄</div>
                <div>
                  <h4>Rollover Process</h4>
                  <p>All open positions are automatically rolled to the next contract period without any manual intervention required from the client.</p>
                </div>
              </div>
            </div>
          )}

          {/* Market Notifications Tab */}
          {activeTab === 'notifications' && (
            <div className={styles.tabPanel}>
              <h2>Market Notifications</h2>
              <div className={styles.contentCard}>
                <p>
                  Financial Market Hours are often adjusted around Public Holidays and world events. FutureFund Investment Limited keeps you updated with market notifications that set out any changes to the 'normal market' hours.
                </p>
              </div>

              <div className={styles.notificationGrid}>
                <div className={styles.notificationCard}>
                  <div className={styles.notifIcon}>📅</div>
                  <h4>Holiday Hours</h4>
                  <p>Market hours may change during public holidays. Check our notifications for updated trading schedules.</p>
                </div>
                <div className={styles.notificationCard}>
                  <div className={styles.notifIcon}>🌍</div>
                  <h4>World Events</h4>
                  <p>Major global events can impact market hours and volatility. Stay informed with our real-time updates.</p>
                </div>
                <div className={styles.notificationCard}>
                  <div className={styles.notifIcon}>⏰</div>
                  <h4>Schedule Changes</h4>
                  <p>We provide timely notifications for any changes to normal market hours across all instruments.</p>
                </div>
              </div>
            </div>
          )}
        </div>

        
        </div>
      </div>
  )
}

export default Leverage