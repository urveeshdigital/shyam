import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import styles from './Home.module.css'

const TICKER_ITEMS = [
  { label: 'EUR/USD', value: '1.14407', change: '+0.00 (+0.10%)', up: true, link: 'https://www.tradingview.com/symbols/EURUSD/' },
  { label: 'Bitcoin', value: '64,068', change: '+882.00 (+1.40%)', up: true, link: 'https://www.tradingview.com/symbols/BTCUSD/' },
  { label: 'Ethereum', value: '1,775.1', change: '+31.10 (+1.78%)', up: true, link: 'https://www.tradingview.com/symbols/ETHUSD/' },
  { label: 'S&P 500', value: '7,532.9', change: '-5.30 (-0.07%)', up: false, link: 'https://www.tradingview.com/symbols/SPX/' },
  { label: 'GBP/USD', value: '1.27183', change: '-0.002 (-0.08%)', up: false, link: 'https://www.tradingview.com/symbols/GBPUSD/' },
  { label: 'Gold', value: '2,341.50', change: '+12.30 (+0.56%)', up: true, link: 'https://www.tradingview.com/symbols/XAUUSD/' },
  { label: 'USD/JPY', value: '149.821', change: '+0.34 (+0.23%)', up: true, link: 'https://www.tradingview.com/symbols/USDJPY/' },
  { label: 'Nasdaq', value: '18,234', change: '+45.20 (+0.25%)', up: true, link: 'https://www.tradingview.com/symbols/NASDAQ-NDX/' },
]

const FEATURES = [
  { icon: '👨‍💼', title: 'Expert service', desc: 'Expert service signifies the delivery of high-level, specialized knowledge and skills by professionals in a particular field or industry.' },
  { icon: '📈', title: 'Financial strength', desc: "Financial strength refers to the robustness and stability of an individual, organization, or institution's financial position." },
  { icon: '🛠️', title: 'Integrated support', desc: 'Integrated support denotes a comprehensive and cohesive approach to providing assistance, services, or solutions.' },
]

const WHY_CARDS = [
  { img: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&q=80', title: 'Various assets', desc: 'Various assets encompass a wide range of financial instruments and investments, including stocks, bonds, real estate, and commodities.' },
  { img: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=400&q=80', title: 'Market analysis', desc: 'Market analysis involves a comprehensive examination of various factors that impact the supply and demand for goods or services within a specific industry or market.' },
  { img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&q=80', title: 'Enhanced tools', desc: 'Enhanced tools refer to advanced and improved instruments or software applications that offer greater functionality, efficiency, and capabilities compared to their standard counterparts.' },
]

const TABS = ['Forex', 'Metals', 'Indices', 'Crypto Pairs', 'Commodities', 'Stocks']

// Currency matrix data — rows are base currency, columns are quote currency
const CURRENCIES = [
  { code: 'EUR', flag: '🇪🇺', link: 'https://www.tradingview.com/symbols/EURUSD/' },
  { code: 'USD', flag: '🇺🇸', link: 'https://www.tradingview.com/symbols/EURUSD/' },
  { code: 'JPY', flag: '🇯🇵', link: 'https://www.tradingview.com/symbols/USDJPY/' },
  { code: 'GBP', flag: '🇬🇧', link: 'https://www.tradingview.com/symbols/GBPUSD/' },
  { code: 'CHF', flag: '🇨🇭', link: 'https://www.tradingview.com/symbols/USDCHF/' },
  { code: 'AUD', flag: '🇦🇺', link: 'https://www.tradingview.com/symbols/AUDUSD/' },
  { code: 'CAD', flag: '🇨🇦', link: 'https://www.tradingview.com/symbols/USDCAD/' },
  { code: 'NZD', flag: '🇳🇿', link: 'https://www.tradingview.com/symbols/NZDUSD/' },
  { code: 'CNY', flag: '🇨🇳', link: 'https://www.tradingview.com/symbols/USDCNH/' },
]

// Matrix values — null means same currency (diagonal)
const MATRIX_DATA = [
  [null,    '1.14401', '184.972', '0.85193', '0.920610', '1.64524', '1.61959', '1.980860', '7.7546'],
  ['0.8739', null,    '161.687', '0.74467', '0.80477',  '1.4377',  '1.41573', '1.7312',   '6.7785'],
  ['0.0054', '0.0062', null,     '0.00460', '0.004977', '0.00890', '0.00875', '0.010708', '0.04188'],
  ['1.1734', '1.3428', '217.111', null,     '1.080610', '1.93106', '1.90099', '2.325080', '9.1021'],
  ['1.0857', '1.2422', '200.897', '0.9250', null,       '1.7866',  '1.7585',  '2.1512',   '8.4224'],
  ['0.6070', '0.6953', '112.422', '0.5174', '0.559540', null,      '0.98429', '1.203960', '4.7129'],
  ['0.6172', '0.7059', '114.200', '0.5256', '0.56836',  '1.0154',  null,      '1.2222',   '4.7877'],
  ['0.5044', '0.5775', '93.368',  '0.4296', '0.46465',  '0.8301',  '0.81754', null,       '3.910'],
  ['0.1289', '0.1475', '23.832',  '0.1098', '0.1183',   '0.208',   '0.2085',  '0.251',    null],
]

// Cells that should be highlighted red (losing) or green (gaining)
const CELL_COLORS = [
  [null,   null,  null,   null,  null,   null,  null,  null,   null],
  [null,   null,  'red',  null,  null,   null,  null,  null,   null],
  [null,   null,  null,   null,  null,   null,  null,  null,   null],
  [null,   null,  'green',null,  null,   null,  null,  null,   null],
  [null,   null,  null,   null,  null,   null,  null,  null,   null],
  [null,   null,  'red',  null,  null,   null,  null,  'green',null],
  [null,   null,  null,   null,  null,   null,  null,  null,   null],
  [null,   null,  'green',null,  null,   null,  'green',null,  null],
  [null,   null,  null,   null,  null,   null,  null,  null,   null],
]

const LIVE_DATA = {
  Forex: [
    { pair: 'EUR/USD', bid: '1.08412', ask: '1.08425', spread: '1.3', change: '+0.12%', up: true, link: 'https://www.tradingview.com/symbols/EURUSD/' },
    { pair: 'GBP/USD', bid: '1.27183', ask: '1.27201', spread: '1.8', change: '-0.08%', up: false, link: 'https://www.tradingview.com/symbols/GBPUSD/' },
    { pair: 'USD/JPY', bid: '149.821', ask: '149.842', spread: '2.1', change: '+0.34%', up: true, link: 'https://www.tradingview.com/symbols/USDJPY/' },
    { pair: 'USD/CHF', bid: '0.90123', ask: '0.90145', spread: '2.2', change: '-0.15%', up: false, link: 'https://www.tradingview.com/symbols/USDCHF/' },
    { pair: 'AUD/USD', bid: '0.65234', ask: '0.65251', spread: '1.7', change: '+0.22%', up: true, link: 'https://www.tradingview.com/symbols/AUDUSD/' },
    { pair: 'USD/CAD', bid: '1.36012', ask: '1.36031', spread: '1.9', change: '-0.05%', up: false, link: 'https://www.tradingview.com/symbols/USDCAD/' },
  ],
  Metals: [
    { pair: 'XAU/USD', bid: '2341.50', ask: '2342.10', spread: '0.6', change: '+0.56%', up: true, link: 'https://www.tradingview.com/symbols/XAUUSD/' },
    { pair: 'XAG/USD', bid: '27.45', ask: '27.52', spread: '0.7', change: '+0.31%', up: true, link: 'https://www.tradingview.com/symbols/XAGUSD/' },
    { pair: 'XPT/USD', bid: '983.20', ask: '984.10', spread: '0.9', change: '-0.12%', up: false, link: 'https://www.tradingview.com/symbols/XPTUSD/' },
  ],
  Indices: [
    { pair: 'S&P 500', bid: '7,532.9', ask: '7,533.5', spread: '0.6', change: '-0.07%', up: false, link: 'https://www.tradingview.com/symbols/SPX/' },
    { pair: 'Nasdaq', bid: '18,234', ask: '18,238', spread: '4.0', change: '+0.25%', up: true, link: 'https://www.tradingview.com/symbols/NASDAQ-NDX/' },
    { pair: 'Dow Jones', bid: '43,120', ask: '43,126', spread: '6.0', change: '+0.11%', up: true, link: 'https://www.tradingview.com/symbols/DJ-30/' },
    { pair: 'DAX 40', bid: '18,890', ask: '18,895', spread: '5.0', change: '-0.18%', up: false, link: 'https://www.tradingview.com/symbols/XETR-DAX/' },
  ],
  'Crypto Pairs': [
    { pair: 'BTC/USD', bid: '67,412', ask: '67,438', spread: '26.0', change: '-1.24%', up: false, link: 'https://www.tradingview.com/symbols/BTCUSD/' },
    { pair: 'ETH/USD', bid: '1,775.1', ask: '1,775.8', spread: '0.7', change: '+1.78%', up: true, link: 'https://www.tradingview.com/symbols/ETHUSD/' },
    { pair: 'XRP/USD', bid: '0.5123', ask: '0.5131', spread: '0.008', change: '+0.45%', up: true, link: 'https://www.tradingview.com/symbols/XRPUSD/' },
  ],
  Commodities: [
    { pair: 'Crude Oil', bid: '82.45', ask: '82.52', spread: '0.07', change: '+0.34%', up: true, link: 'https://www.tradingview.com/symbols/NYMEX-CL1!/' },
    { pair: 'Natural Gas', bid: '2.134', ask: '2.141', spread: '0.007', change: '-0.92%', up: false, link: 'https://www.tradingview.com/symbols/NYMEX-NG1!/' },
    { pair: 'Coffee', bid: '185.40', ask: '185.70', spread: '0.30', change: '+1.12%', up: true, link: 'https://www.tradingview.com/symbols/ICEUS-KC1!/' },
  ],
  Stocks: [
    { pair: 'Apple', bid: '189.45', ask: '189.52', spread: '0.07', change: '+0.54%', up: true, link: 'https://www.tradingview.com/symbols/NASDAQ-AAPL/' },
    { pair: 'Google', bid: '175.23', ask: '175.31', spread: '0.08', change: '-0.22%', up: false, link: 'https://www.tradingview.com/symbols/NASDAQ-GOOGL/' },
    { pair: 'Tesla', bid: '245.10', ask: '245.25', spread: '0.15', change: '+1.34%', up: true, link: 'https://www.tradingview.com/symbols/NASDAQ-TSLA/' },
    { pair: 'Meta', bid: '512.30', ask: '512.45', spread: '0.15', change: '+0.78%', up: true, link: 'https://www.tradingview.com/symbols/NASDAQ-META/' },
  ],
}

const Home = () => {
  const [activeTab, setActiveTab] = useState('Forex')

  return (
    <div>

      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroLeft}>
          <h1>Successful trading is not about predicting the future, but managing the present with wisdom and discipline</h1>
          <p>FutureFund Investment Limited is highly successful to grow their business world wide. Now we are provide you best trading solutions. FutureFund Investment Limited can be described as future of Forex Trading.</p>
          <div className={styles.heroBtns}>
            <Link to="/login" className={styles.btnPrimary}>Get Started</Link>
            <Link to="/about-us" className={styles.btnOutline}>Learn More</Link>
          </div>
        </div>
        <div className={styles.heroRight}>
          <img src="https://images.unsplash.com/photo-1618044733300-9472054094ee?w=700&q=80" alt="Trading illustration" className={styles.heroImg} />
        </div>
      </section>

      {/* TICKER */}
      <div className={styles.ticker}>
        <div className={styles.tickerTrack}>
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
            <a key={i} href={item.link} target="_blank" rel="noopener noreferrer" className={styles.tickerItem}>
              <span className={styles.tickerLabel}>{item.label}</span>
              <span className={styles.tickerValue}>{item.value}</span>
              <span className={item.up ? styles.up : styles.down}>{item.change}</span>
            </a>
          ))}
        </div>
      </div>

      {/* WHY CHOOSE */}
      <section className={styles.whySection}>
        <div className={styles.whyTop}>
          <div className={styles.whyTopLeft}>
            <p className={styles.sectionLabel}>WHY CHOOSE FOREX TRADING WITH</p>
            <h2 className={styles.whyTitle}>FutureFund Investment Limited</h2>
          </div>
          <Link to="/about-us" className={styles.findMoreBtn}>FIND OUT MORE</Link>
        </div>
        <div className={styles.whyGrid}>
          {WHY_CARDS.map((card) => (
            <div key={card.title} className={styles.whyCard}>
              <div className={styles.whyCardImg}>
                <img src={card.img} alt={card.title} />
              </div>
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section className={styles.featuresSection}>
        <div className={styles.featuresGrid}>
          {FEATURES.map((f) => (
            <div key={f.title} className={styles.featureCard}>
              <div className={styles.featureIcon}>{f.icon}</div>
              <div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
                <a href="#" className={styles.learnMore}>LEARN MORE</a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SIMPLE STEPS */}
      <section className={styles.stepsSection}>
        <h2>Simple steps to start trade.</h2>
        <div className={styles.stepsRow}>
          <div className={styles.stepItem}>
            <div className={styles.stepNum}>1</div>
            <div className={styles.stepLine} />
            <p>Register account</p>
          </div>
          <div className={styles.stepItem}>
            <div className={styles.stepNum}>2</div>
            <div className={styles.stepLine} />
            <p>Fund your account</p>
          </div>
          <div className={styles.stepItem}>
            <div className={styles.stepNum}>3</div>
            <p>Start your trade</p>
          </div>
        </div>
      </section>

      {/* PLATFORM */}
      <section className={styles.platformSection}>
        <div className={styles.platformLeft}>
          <img src="https://images.unsplash.com/photo-1639762681057-408e52192e55?w=700&q=80"alt="Trading Platform" className={styles.platformImg} />
        </div>
        <div className={styles.platformRight}>
          <p className={styles.sectionLabel}>AVAILABLE ON MULTIPLE PLATFORM</p>
          <h2>World class platform trade without a doubt.</h2>
          <p>In an era where global commerce reigns supreme, having a world-class platform for trade is not just a luxury but an absolute necessity.</p>
          <div className={styles.platformBtns}>
            <a href="https://www.apple.com/macos" target="_blank" rel="noopener noreferrer" className={styles.platBtn}>MacOS</a>
            <a href="https://www.microsoft.com/windows" target="_blank" rel="noopener noreferrer" className={styles.platBtn}>Windows</a>
            <a href="https://play.google.com" target="_blank" rel="noopener noreferrer" className={styles.platBtn}>Android</a>
          </div>
        </div>
      </section>

      {/* LIVE FEEDS — Matrix Style */}
      <section className={styles.liveSection}>
        <h2 className={styles.liveTitle}>Live Feeds</h2>
        <div className={styles.tabRow}>
          {TABS.map((tab) => (
            <button key={tab} className={activeTab === tab ? styles.tabActive : styles.tabBtn} onClick={() => setActiveTab(tab)}>
              {tab}
            </button>
          ))}
        </div>

        {/* Forex tab shows matrix */}
        {activeTab === 'Forex' ? (
          <div className={styles.matrixWrap}>
            <table className={styles.matrixTable}>
              <thead>
                <tr>
                  <th className={styles.matrixCorner}></th>
                  {CURRENCIES.map((c) => (
                    <th key={c.code} className={styles.matrixHeader}>
                      <a href={c.link} target="_blank" rel="noopener noreferrer" className={styles.matrixHeaderLink}>
                        <span>{c.flag}</span>
                        <span>{c.code}</span>
                      </a>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {CURRENCIES.map((rowCurr, rowIdx) => (
                  <tr key={rowCurr.code}>
                    <td className={styles.matrixRowLabel}>
                      <a href={rowCurr.link} target="_blank" rel="noopener noreferrer" className={styles.matrixHeaderLink}>
                        <span>{rowCurr.flag}</span>
                        <span>{rowCurr.code}</span>
                      </a>
                    </td>
                    {CURRENCIES.map((colCurr, colIdx) => {
                      const val = MATRIX_DATA[rowIdx][colIdx]
                      const color = CELL_COLORS[rowIdx][colIdx]
                      const link = `https://www.tradingview.com/symbols/${rowCurr.code}${colCurr.code}/`
                      if (val === null) {
                        return <td key={colCurr.code} className={styles.matrixDiag}></td>
                      }
                      return (
                        <td key={colCurr.code} className={color === 'red' ? styles.matrixRed : color === 'green' ? styles.matrixGreen : styles.matrixCell}>
                          <a href={link} target="_blank" rel="noopener noreferrer" className={styles.matrixVal}>
                            {val}
                          </a>
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
            <div className={styles.matrixCredit}>
              <a href="https://www.tradingview.com" target="_blank" rel="noopener noreferrer">Exchange Rates by TradingView</a>
            </div>
          </div>
        ) : (
          // Other tabs show normal table
          <div className={styles.liveTable}>
            <table>
              <thead>
                <tr>
                  <th>Pair</th>
                  <th>Bid</th>
                  <th>Ask</th>
                  <th>Spread</th>
                  <th>Change</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {(LIVE_DATA[activeTab] || []).map((r) => (
                  <tr key={r.pair}>
                    <td>
                      <a href={r.link} target="_blank" rel="noopener noreferrer" className={styles.pairName}>{r.pair}</a>
                    </td>
                    <td>{r.bid}</td>
                    <td>{r.ask}</td>
                    <td>{r.spread}</td>
                    <td className={r.up ? styles.changeUp : styles.changeDown}>{r.up ? '▲' : '▼'} {r.change}</td>
                    <td>
                      <a href={r.link} target="_blank" rel="noopener noreferrer">
                        <button className={r.up ? styles.btnBuy : styles.btnSell}>{r.up ? 'Buy' : 'Sell'}</button>
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

    </div>
  )
}

export default Home