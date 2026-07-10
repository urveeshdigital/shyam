import React, { useState } from 'react'
import styles from './StaticPage.module.css'

import { submitContactForm } from "../services/contactService";
import { toast } from "react-toastify";



export const About = () => (
  <div className={styles.page}>
    <div className={styles.heroSection}>
      <div className={styles.heroBg} style={{ backgroundImage: "url('https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=1400&q=80')" }} />
      <div className={styles.heroOverlay} />
      <div className={styles.heroText}>
        <span className={styles.badge}>About Us</span>
        <h1>Putting Our Clients First</h1>
        <p>We've been empowering clients by helping them take control of their financial lives.</p>
      </div>
    </div>

    <div className={styles.content}>
      <div className={styles.grid3}>
        <div className={styles.infoCard}>
          <div className={styles.cardIcon}>📜</div>
          <h3>Our Philosophy</h3>
          <p>Explore the profound world of philosophy on FutureFund Investment Limited website. Our philosophy section invites you to embark on a journey into the realm of thought and ideas, where timeless questions about existence, ethics, knowledge, and reality are pondered. Engage with the wisdom of the great philosophers from antiquity to the modern era, and dive deep into the philosophical inquiries that have shaped human understanding for centuries.</p>
        </div>
        <div className={styles.infoCard}>
          <div className={styles.cardIcon}>📈</div>
          <h3>Our History</h3>
          <p>Delve into the rich tapestry of human history with our History section. FutureFund Investment Limited historical exploration takes you on a captivating voyage through the annals of time, where you can uncover the stories, events, and individuals that have shaped our world. From ancient civilizations to pivotal moments in modern history, our content provides a fascinating window into the past, offering insights into the forces that have influenced the course of humanity.</p>
        </div>
        <div className={styles.infoCard}>
          <div className={styles.cardIcon}>🌍</div>
          <h3>Our Culture</h3>
          <p>Experience the diversity and vibrancy of global cultures in our Culture section. FutureFund Investment Limited celebrates the multifaceted nature of human culture, from art and music to traditions and customs. Discover the beauty of cultural expression, learn about different societies, and gain a deeper appreciation for the interconnectedness of our world. Our cultural content aims to inspire curiosity and appreciation for the rich tapestry of human experiences.</p>
        </div>
      </div>

      <div className={styles.statsRow}>
        <div className={styles.statBox}><div className={styles.statNum}>50+</div><div className={styles.statLbl}>Instruments</div></div>
        <div className={styles.statBox}><div className={styles.statNum}>30+</div><div className={styles.statLbl}>Countries</div></div>
        <div className={styles.statBox}><div className={styles.statNum}>1:500</div><div className={styles.statLbl}>Max Leverage</div></div>
        <div className={styles.statBox}><div className={styles.statNum}>24/5</div><div className={styles.statLbl}>Support</div></div>
      </div>
    </div>
  </div>
)

export const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null)

  const faqs = [
    {
      q: 'What is Forex?',
      a: 'Forex, short for foreign exchange, refers to the global marketplace for buying and selling currencies. It\'s the largest and most liquid financial market in the world, with a daily trading volume exceeding $6 trillion. Participants include banks, financial institutions, corporations, governments, and individual traders.'
    },
    {
      q: 'How does Forex trading work?',
      a: 'Forex trading involves buying one currency while simultaneously selling another. Currencies are traded in pairs, such as EUR/USD. Traders speculate on whether the value of one currency will rise or fall against another. Profits are made from the difference between the buying and selling price.'
    },
    {
      q: 'What are currency pairs?',
      a: 'Currency pairs are the quotation of two different currencies, with the value of one currency being quoted against the other. The first currency is the base currency, and the second is the quote currency. Major pairs include EUR/USD, GBP/USD, USD/JPY, and USD/CHF. Minor pairs exclude USD, and exotic pairs include emerging market currencies.'
    },
    {
      q: 'What are technical and fundamental analysis in Forex?',
      a: 'Technical analysis involves studying price charts, patterns, and indicators to predict future price movements. Traders use tools like moving averages, RSI, and Fibonacci retracements. Fundamental analysis focuses on economic, political, and social factors that affect currency values, such as interest rates, GDP, inflation, and employment data. Most successful traders use a combination of both approaches.'
    },
    {
      q: 'Who participates in the Forex market?',
      a: 'The Forex market has diverse participants including central banks (like the Federal Reserve and ECB), commercial banks, hedge funds, investment firms, multinational corporations, retail traders, and governments. Each participant has different objectives - from hedging currency risk to speculative trading and maintaining economic stability.'
    },
    {
      q: 'What is a pip?',
      a: 'A pip (Percentage in Point) is the smallest unit of price movement in Forex trading. For most major currency pairs, one pip equals 0.0001. For pairs involving the Japanese Yen, one pip equals 0.01. Pips are used to measure the profit or loss in a trade. For example, if EUR/USD moves from 1.1000 to 1.1001, that\'s a movement of 1 pip.'
    },
    {
      q: 'What is leverage in Forex trading?',
      a: 'Leverage allows traders to control larger positions with a smaller amount of capital. For example, with 1:500 leverage, you can control $500,000 with just $1,000. While leverage amplifies potential profits, it also magnifies potential losses. At FutureFund Investment Limited, we offer flexible leverage up to 1:500, allowing traders to choose the level that suits their risk tolerance.'
    },
    {
      q: 'What are the risks of Forex trading?',
      a: 'Forex trading involves significant risks including market volatility, leverage risk, interest rate risk, and geopolitical risk. Prices can move rapidly due to news events, economic data releases, and market sentiment. Traders can lose more than their initial investment. It\'s crucial to use risk management tools like stop-loss orders, position sizing, and proper money management to protect your capital.'
    },
    {
      q: 'Is Forex trading suitable for everyone?',
      a: 'Forex trading is not suitable for everyone. It requires knowledge, discipline, and risk tolerance. Beginners should start with a demo account to practice and learn before trading with real money. Success in Forex trading depends on education, experience, emotional control, and a well-defined trading strategy. We recommend that traders only invest money they can afford to lose.'
    },
    {
      q: 'What are some common trading strategies?',
      a: 'Common Forex trading strategies include: 1) Scalping - making numerous small profits on short-term price movements. 2) Day Trading - opening and closing positions within the same day. 3) Swing Trading - holding positions for several days to capture medium-term trends. 4) Position Trading - long-term trading based on fundamental analysis. 5) Breakout Trading - entering positions when price breaks through key support or resistance levels. 6) Trend Following - trading in the direction of the prevailing market trend.'
    },
    {
      q: 'What is the minimum deposit to start trading?',
      a: 'The minimum deposit to start trading with FutureFund Investment Limited is $100 for a Standard Account. We also offer ECN accounts starting at $500 and Pro accounts starting at $1,000, each with different features and benefits.'
    },
    {
      q: 'How do I withdraw my funds?',
      a: 'Withdrawals are processed within 1-3 business days. You can withdraw funds through various methods including bank wire transfer, credit/debit cards, and popular e-wallets. Simply log in to your account, navigate to the withdrawal section, and follow the instructions.'
    },
    {
      q: 'Do you offer a demo account?',
      a: 'Yes! We offer a free demo account with $10,000 virtual funds. It\'s perfect for beginners to practice trading without risking real money, and for experienced traders to test new strategies. You can open a demo account instantly with no documents required.'
    }
  ]

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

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
          <h1>Do you have any question?</h1>
          <p>Find answers to the most frequently asked questions about Forex trading and our services</p>
        </div>
      </div>

      {/* FAQ Content */}
      <div className={styles.content}>
        <div className={styles.faqContainer}>
          <div className={styles.faqIntro}>
            <h2>Frequently Asked Questions</h2>
            <p>Everything you need to know about trading with FutureFund Investment Limited</p>
          </div>

          <div className={styles.faqStats}>
            <div className={styles.faqStatItem}>
              <span className={styles.faqStatNum}>13+</span>
              <span className={styles.faqStatLabel}>Questions Answered</span>
            </div>
            <div className={styles.faqStatItem}>
              <span className={styles.faqStatNum}>24/5</span>
              <span className={styles.faqStatLabel}>Support Available</span>
            </div>
            <div className={styles.faqStatItem}>
              <span className={styles.faqStatNum}>100%</span>
              <span className={styles.faqStatLabel}>Client Satisfaction</span>
            </div>
          </div>

          <div className={styles.faqList}>
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className={`${styles.faqItem} ${openIndex === index ? styles.faqItemActive : ''}`}
                onClick={() => toggleFAQ(index)}
              >
                <div className={styles.faqQuestion}>
                  <span className={styles.faqNumber}>0{index + 1}</span>
                  <h4>{faq.q}</h4>
                  <span className={styles.faqToggle}>
                    {openIndex === index ? '−' : '+'}
                  </span>
                </div>
                <div className={`${styles.faqAnswer} ${openIndex === index ? styles.faqAnswerOpen : ''}`}>
                  <p>{faq.a}</p>
                </div>
              </div>
            ))}
          </div>

         
        </div>
      </div>
    </div>
  )
}


export const Account = () => {
  const accounts = [
    { name: 'ECN Account', spread: '0.0 pips', leverage: '1:500', min: '$500', features: ['Raw interbank spreads', 'Commission based', 'Free VPS', 'Autochartist'] },
    { name: 'Standard Account', spread: '0.5 pips', leverage: '1:500', min: '$100', features: ['No commission', 'MT5 platform', '24/5 support', 'Demo account'] },
    { name: 'Pro Account', spread: '0.1 pips', leverage: '1:500', min: '$1,000', features: ['Priority support', 'Autochartist', 'VPS access', 'Advanced tools'] },
    { name: 'Diamond Account', spread: '0.1 pips', leverage: '1:500', min: '$5,000', features: ['Dedicated manager', 'Custom spreads', 'All features', 'Priority withdrawal'] },
  ]

  return (
    <div className={styles.page}>
      <div className={styles.heroSection}>
        <div className={styles.heroBg} style={{ backgroundImage: "url('https://images.unsplash.com/photo-1642790551116-18e4f019dd8d?w=1400&q=80')" }} />
        <div className={styles.heroOverlay} />
        <div className={styles.heroText}>
          <span className={styles.badge}>Account Types</span>
          <h1>Choose the Right Account</h1>
          <p>Flexible trading accounts designed for every level of trader</p>
        </div>
      </div>
      <div className={styles.content}>
        <div className={styles.accountsGrid}>
          {accounts.map((a) => (
            <div key={a.name} className={styles.accountCard}>
              <h3>{a.name}</h3>
              <div className={styles.spreadVal}>{a.spread}</div>
              <div className={styles.accountMeta}>
                <span>Leverage: <strong>{a.leverage}</strong></span>
                <span>Min: <strong>{a.min}</strong></span>
              </div>
              <ul className={styles.featureList}>
                {a.features.map((f) => <li key={f}>{f}</li>)}
              </ul>
              <button className={styles.openBtn}>Open Account</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}


export const Platforms = () => (
  <div className={styles.page}>
    <div className={styles.heroSection}>
      <div className={styles.heroBg} style={{ backgroundImage: "url('https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1400&q=80')" }} />
      <div className={styles.heroOverlay} />
      <div className={styles.heroText}>
        <span className={styles.badge}>Platforms</span>
        <h1>World-class Trading Platforms</h1>
        <p>Trade from anywhere with our powerful, feature-rich platforms</p>
      </div>
    </div>
    <div className={styles.content}>
      <div className={styles.platGrid}>
        <div className={styles.platBig}>
          <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=700&q=80" alt="Web Platform" />
          <div className={styles.platInfo}>
            <h3>Web Platform</h3>
            <p>Trade directly from any browser. No downloads, no installation. Access full charting, order management, and your trading history from any device.</p>
            <button className={styles.openBtn}>Launch Platform</button>
          </div>
        </div>
        <div className={styles.platBig}>
          <img src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=700&q=80" alt="MetaTrader 5" />
          <div className={styles.platInfo}>
            <h3>MetaTrader 5</h3>
            <p>The industry-leading trading platform with Expert Advisors, custom indicators, and MQL5 scripting for advanced algorithmic trading strategies.</p>
            <button className={styles.openBtn}>Download MT5</button>
          </div>
        </div>
      </div>
    </div>
  </div>
)

// ============================================
// ✅ CONTACT COMPONENT - YAHAN SE ADD HUA HAI
// ============================================

export const Contact = () => {

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    subject: '',
    message: ''
  })
  const [loading, setLoading] = useState(false);
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

const handleSubmit = async (e) => {
  e.preventDefault();

  const payload = {
    full_name: formData.fullName.trim(),
    email: formData.email.trim(),
    subject: formData.subject.trim(),
    message: formData.message.trim(),
  };

  try {
    setLoading(true);

    await submitContactForm(payload);

    toast.success("Your message has been sent successfully!");

    setFormData({
      fullName: "",
      email: "",
      subject: "",
      message: "",
    });

  } catch (err) {
    const error =
      err?.response?.data?.detail ||
      err?.response?.data?.message ||
      "Unable to submit your request.";

    toast.error(typeof error === "string" ? error : JSON.stringify(error));
  } finally {
    setLoading(false);
  }
};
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
          <span className={styles.badge}>Contact Us</span>
          <h1>Do not hesitate to reach out.</h1>
          <p>Just fill in the contact form here and we'll be sure to reply as fast as possible</p>
        </div>
      </div>

      {/* Main Content */}
      <div className={styles.content}>
        <div className={styles.contactWrapper}>
          {/* Contact Form */}
          <div className={styles.contactFormSection}>
            <form onSubmit={handleSubmit} className={styles.contactForm}>
              <div className={styles.formGroup}>
                <label htmlFor="fullName">Full name</label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="John Doe"
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="email">Email address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="subject">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="How can we help you?"
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  required
                />
              </div>
<button
  type="submit"
  className={styles.sendBtn}
  disabled={loading}
>
  {loading ? "SENDING..." : "SEND MESSAGE"}
</button>
            </form>
          </div>

          {/* Contact Info Sidebar */}
          <div className={styles.contactInfoSection}>
            <div className={styles.infoCard}>
              <div className={styles.infoIcon}>📍</div>
              <h4>Registered Address</h4>
              <p>Ground floor, the Sotheby building, Rodney Village, Rodney Bay, Gros-Islet, Saint Lucia</p>
              <span className={styles.regNumber}>Registered Number: 2025-00359</span>
            </div>

            <div className={styles.infoCard}>
              <div className={styles.infoIcon}>🏢</div>
              <h4>Physical Address</h4>
              <p>House No. 370/1, Village No. 4, Ban Khlong Subdistrict, Mueang District, Phitsanulok Province</p>
            </div>

            <div className={styles.infoCard}>
              <div className={styles.infoIcon}>✉️</div>
              <h4>Email</h4>
              <a href="mailto:support@futurefundinvestmentlimited.com" className={styles.emailLink}>
                support@futurefundinvestmentlimited.com
              </a>
            </div>

            <div className={styles.infoCard}>
              <div className={styles.infoIcon}>📞</div>
              <h4>Phone</h4>
              <a href="tel:+6655008899" className={styles.phoneLink}>
                +66 5500 8899
              </a>
            </div>
          </div>
        </div>

        {/* Business Submissions */}
        <div className={styles.businessSection}>
          <div className={styles.businessCard}>
            <h3>Business Submissions</h3>
            <p>For business inquiries, partnership proposals, or investment opportunities, please reach out to us at:</p>
            <div className={styles.businessContact}>
              <span className={styles.businessEmail}>business@futurefundinvestmentlimited.com</span>
            </div>
          </div>
        </div>

       
        </div>
      </div>
    
  )
}