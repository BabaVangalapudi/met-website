import React, { useEffect, useState } from 'react'
import {
  ArrowUpRight,
  BellRing,
  Check,
  ChevronDown,
  FileText,
  KeyRound,
  Lock,
  MailCheck,
  Menu,
  Repeat,
  ShieldCheck,
  Smartphone,
  X
} from 'lucide-react'
import {
  APP_RELEASE_DATE,
  APP_VERSION,
  CAPABILITIES,
  FAQS,
  INSTAGRAM_URL,
  PLAY_STORE_URL,
  PRIVACY_POINTS,
  PRIVACY_SECTIONS,
  RECENT_UPDATES,
  SCREENSHOTS,
  TERMS_SECTIONS,
  YOUTUBE_URL
} from './data/appContent'

const HERO_IDS = ['calendar', 'home', 'payments']

function GooglePlayIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M3.61 1.814L13.793 12 3.61 22.186a1.48 1.48 0 0 1-.61-1.2V3.014c0-.49.235-.93.61-1.2zM14.85 13.06l2.63 2.63-11.2 6.37 8.57-9zM18.69 8.71l2.58 1.47c.97.55.97 1.95 0 2.5l-2.58 1.47-2.89-2.89 2.89-2.55zM6.28 1.94l11.2 6.37-2.63 2.63-8.57-9z" />
    </svg>
  )
}

function InstagramIcon({ size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

function YouTubeIcon({ size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3z" fill="currentColor" stroke="none" />
    </svg>
  )
}

function UpdateIcon({ name }) {
  switch (name) {
    case 'mail':
      return <MailCheck size={20} strokeWidth={2} aria-hidden="true" />
    case 'key':
      return <KeyRound size={20} strokeWidth={2} aria-hidden="true" />
    default:
      return <GooglePlayIcon size={18} />
  }
}

function CapabilityIcon({ name }) {
  switch (name) {
    case 'bell':
      return <BellRing size={20} strokeWidth={2} aria-hidden="true" />
    case 'repeat':
      return <Repeat size={20} strokeWidth={2} aria-hidden="true" />
    case 'file':
      return <FileText size={20} strokeWidth={2} aria-hidden="true" />
    default:
      return <ShieldCheck size={20} strokeWidth={2} aria-hidden="true" />
  }
}

function LegalModal({ type, onClose }) {
  useEffect(() => {
    if (!type) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [type, onClose])

  if (!type) return null
  const isPrivacy = type === 'privacy'
  const sections = isPrivacy ? PRIVACY_SECTIONS : TERMS_SECTIONS

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="modal-card">
        <div className="modal-header">
          <div>
            <h3 id="legal-modal-title">
              {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
            </h3>
            <p>
              MET v{APP_VERSION} &bull; Updated {APP_RELEASE_DATE}
            </p>
          </div>
          <button
            type="button"
            className="modal-close"
            aria-label="Close modal"
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </div>
        <div className="modal-body">
          {sections.map((section) => (
            <div key={section.heading}>
              <h4>{section.heading}</h4>
              <p>{section.body}</p>
            </div>
          ))}
        </div>
        <div className="modal-footer">
          <button type="button" className="btn btn-primary btn-sm" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  )
}

export default function App() {
  const [heroCenter, setHeroCenter] = useState('home')
  const [activeTab, setActiveTab] = useState('home')
  const [openFaq, setOpenFaq] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [legalModal, setLegalModal] = useState(null)

  const heroScreens = HERO_IDS.map((id) => SCREENSHOTS.find((s) => s.id === id))
  const leftId = heroScreens.filter((s) => s.id !== heroCenter)[0].id
  const activeScreen = SCREENSHOTS.find((s) => s.id === activeTab) || SCREENSHOTS[0]

  useEffect(() => {
    const syncHash = () => {
      if (window.location.hash === '#privacy') setLegalModal('privacy')
      if (window.location.hash === '#terms') setLegalModal('terms')
    }
    syncHash()
    window.addEventListener('hashchange', syncHash)
    return () => window.removeEventListener('hashchange', syncHash)
  }, [])

  const openLegal = (type) => {
    setLegalModal(type)
    window.history.replaceState(null, '', `#${type}`)
  }

  const closeLegal = () => {
    setLegalModal(null)
    if (window.location.hash === '#privacy' || window.location.hash === '#terms') {
      window.history.replaceState(null, '', window.location.pathname)
    }
  }

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <a href="#top" className="brand-link">
            <img
              src="/brand/met-logo-rounded.png"
              alt="MET app icon"
              className="brand-logo"
              width="36"
              height="36"
            />
            <span>MET</span>
          </a>

          <nav className={`site-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Primary">
            <a href="#features" onClick={() => setMenuOpen(false)}>Features</a>
            <a href="#updates" onClick={() => setMenuOpen(false)}>Updates</a>
            <a href="#screens" onClick={() => setMenuOpen(false)}>Screens</a>
            <a href="#privacy-section" onClick={() => setMenuOpen(false)}>Privacy</a>
            <a href="#faq" onClick={() => setMenuOpen(false)}>FAQ</a>
            <div className="nav-mobile-socials" aria-label="Social links">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
                aria-label="Follow MET on Instagram"
                onClick={() => setMenuOpen(false)}
              >
                <InstagramIcon size={16} />
                <span>Instagram</span>
              </a>
              <a
                href={YOUTUBE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
                aria-label="Subscribe to MET on YouTube"
                onClick={() => setMenuOpen(false)}
              >
                <YouTubeIcon size={16} />
                <span>YouTube</span>
              </a>
            </div>
          </nav>

          <div className="header-actions">
            <div className="header-socials" aria-label="Social links">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="header-social-btn"
                aria-label="Follow MET on Instagram"
                title="Instagram"
              >
                <InstagramIcon size={18} />
              </a>
              <a
                href={YOUTUBE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="header-social-btn"
                aria-label="Subscribe to MET on YouTube"
                title="YouTube"
              >
                <YouTubeIcon size={18} />
              </a>
            </div>

            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm header-cta"
            >
              Get the app
            </a>
          </div>

          <button
            type="button"
            className="nav-toggle"
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <div className="hero-badge">
                <span className="badge-dot" aria-hidden="true" />
                <span>Android v{APP_VERSION} &bull; Now on Google Play</span>
              </div>
              <h1>Manage recurring bills. Never miss a due date.</h1>
              <p className="hero-copy">
                MET keeps rent, loan EMIs, utilities, and subscriptions organized with monthly settlement tracking, a color-coded calendar, and exact due-date reminders.
              </p>
              <div className="hero-actions">
                <a
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <GooglePlayIcon size={18} />
                  <span>Get it on Google Play</span>
                </a>
                <a href="#screens" className="btn btn-ghost">
                  <Smartphone size={18} aria-hidden="true" />
                  <span>Preview screens</span>
                </a>
              </div>
              <div className="hero-meta">
                <span>
                  <Lock size={15} aria-hidden="true" />
                  No bank login required
                </span>
                <span>
                  <BellRing size={15} aria-hidden="true" />
                  On-day reminders only
                </span>
              </div>
            </div>

            <div className="hero-stage" aria-label="Interactive app screen preview">
              <div className="stage-glow" aria-hidden="true" />
              {heroScreens.map((screen) => {
                const isCenter = screen.id === heroCenter
                const positionClass = isCenter
                  ? 'is-center'
                  : screen.id === leftId
                    ? 'is-left'
                    : 'is-right'

                return (
                  <button
                    key={screen.id}
                    type="button"
                    className={`phone-slot ${positionClass}`}
                    aria-label={`Preview ${screen.tab} screen`}
                    onClick={() => setHeroCenter(screen.id)}
                  >
                    <div className="phone-frame">
                      <div className="phone-screen">
                        <img src={screen.file} alt={screen.alt} />
                      </div>
                    </div>
                  </button>
                )
              })}
              <span className="stage-hint">Tap any screen to bring it forward</span>
            </div>
          </div>
        </section>

        {/* Capabilities Strip */}
        <section id="features" className="capabilities" aria-label="Core capabilities">
          <div className="container cap-grid">
            {CAPABILITIES.map((cap) => (
              <div key={cap.id} className="cap-item">
                <div className="cap-icon">
                  <CapabilityIcon name={cap.icon} />
                </div>
                <h3>{cap.title}</h3>
                <p>{cap.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Recent Updates */}
        <section id="updates" className="section updates-section">
          <div className="container">
            <div className="section-head">
              <div className="updates-kicker">
                <span className="badge-dot" aria-hidden="true" />
                <span>Updated {APP_RELEASE_DATE}</span>
              </div>
              <h2>What&apos;s new in MET</h2>
              <p>
                Recent security and experience upgrades shipped to the Android app, now live on Google Play.
              </p>
            </div>

            <div className="updates-grid">
              {RECENT_UPDATES.map((item) => (
                <article key={item.id} className="update-card">
                  <div className="update-card-top">
                    <div className="cap-icon">
                      <UpdateIcon name={item.icon} />
                    </div>
                    <span className="update-tag">{item.tag}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  {item.id === 'play-store' && (
                    <a
                      href={PLAY_STORE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="update-link"
                    >
                      <span>Open on Google Play</span>
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Screen Tour */}
        <section id="screens" className="section">
          <div className="container">
            <div className="section-head">
              <h2>Inside the app</h2>
              <p>
                Explore real screens from MET v{APP_VERSION}. Demo profile details are anonymized for privacy.
              </p>
            </div>

            <div className="showcase-tabs" role="tablist" aria-label="App screens">
              {SCREENSHOTS.map((screen) => (
                <button
                  key={screen.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === screen.id}
                  className={`tab-btn ${activeTab === screen.id ? 'is-active' : ''}`}
                  onClick={() => setActiveTab(screen.id)}
                >
                  {screen.tab}
                </button>
              ))}
            </div>

            <div className="showcase-panel" role="tabpanel">
              <div className="showcase-phone-wrap">
                <div className="phone-frame phone-frame-lg">
                  <div className="phone-screen">
                    <img src={activeScreen.file} alt={activeScreen.alt} />
                  </div>
                </div>
              </div>

              <div className="showcase-copy">
                <h3>{activeScreen.title}</h3>
                <p>{activeScreen.summary}</p>
                <ul className="highlight-list">
                  {activeScreen.highlights.map((item) => (
                    <li key={item}>
                      <span className="check-pill" aria-hidden="true">
                        <Check size={14} strokeWidth={3} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-blue btn-sm"
                >
                  <GooglePlayIcon size={16} />
                  <span>Install on Google Play</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Privacy Midnight Band */}
        <section id="privacy-section" className="privacy-band">
          <div className="container privacy-grid">
            <div>
              <h2>Your financial schedule stays private.</h2>
              <p className="privacy-lead">
                MET tracks recurring commitments manually—so your records belong strictly to you, with zero bank credentials, SMS scraping, or ad trackers.
              </p>
              <button
                type="button"
                className="btn btn-mint btn-sm"
                onClick={() => openLegal('privacy')}
              >
                Read Privacy Policy
              </button>
            </div>

            <div className="privacy-list">
              {PRIVACY_POINTS.map((point) => (
                <div key={point.title} className="privacy-row">
                  <h3>{point.title}</h3>
                  <p>{point.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Download & Install */}
        <section id="download" className="section">
          <div className="container">
            <div className="section-head">
              <h2>Get MET on Google Play</h2>
              <p>
                Available for Android 7.0 and higher. Install directly from the Play Store to stay on the latest release automatically.
              </p>
            </div>

            <div className="download-grid">
              <div className="download-card">
                <div className="download-brand">
                  <img src="/brand/met-logo-rounded.png" alt="MET logo" width="64" height="64" />
                  <div>
                    <h3>MET — Mandate Expense Tracker</h3>
                    <p className="tabular">
                      Version {APP_VERSION} &bull; {APP_RELEASE_DATE} &bull; Android 7.0+
                    </p>
                  </div>
                </div>
                <p className="download-note">
                  Now live on Google Play with email OTP verification, a customized password reset UI, exact due-date reminders, and offline-first sync.
                </p>
                <div className="hero-actions">
                  <a
                    href={PLAY_STORE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    <GooglePlayIcon size={18} />
                    <span>Get it on Google Play</span>
                  </a>
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() => openLegal('terms')}
                  >
                    View Terms
                  </button>
                </div>
              </div>

              <div className="steps-card">
                <h3>Quick setup</h3>
                <ol className="steps-list">
                  <li>
                    <span className="step-num">1</span>
                    <div>
                      <strong>Install from Google Play</strong>
                      <span>Open the MET listing on Google Play and tap Install on your Android phone.</span>
                    </div>
                  </li>
                  <li>
                    <span className="step-num">2</span>
                    <div>
                      <strong>Verify your email &amp; add mandates</strong>
                      <span>Confirm your account using the one-time OTP sent to your email, then add rent, EMIs, utilities, or subscriptions.</span>
                    </div>
                  </li>
                  <li>
                    <span className="step-num">3</span>
                    <div>
                      <strong>Allow due-date reminders</strong>
                      <span>Pick your preferred time so MET alerts you strictly on the day each bill is due.</span>
                    </div>
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="section" style={{ paddingTop: 0 }}>
          <div className="container faq-wrap">
            <div className="section-head">
              <h2>Frequently asked questions</h2>
            </div>

            <div className="faq-list">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx
                return (
                  <div key={item.q} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
                    <button
                      type="button"
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    >
                      <span>{item.q}</span>
                      <ChevronDown size={20} className="faq-chevron" aria-hidden="true" />
                    </button>
                    <div className="faq-body">
                      <div className="faq-body-inner">
                        <p>
                          {item.a}
                          {item.linkUrl && (
                            <>
                              {' '}
                              <a
                                href={item.linkUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="faq-inline-link"
                              >
                                {item.linkLabel}
                              </a>
                            </>
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div>
            <a href="#top" className="brand-link">
              <img
                src="/brand/met-logo-rounded.png"
                alt="MET logo"
                className="brand-logo"
                width="32"
                height="32"
              />
              <span>MET</span>
            </a>
            <p className="footer-copy">
              &copy; 2026 MET &ndash; Mandate Expense Tracker. Built for calm recurring bill management.
            </p>
          </div>

          <div className="footer-right">
            <div className="footer-socials" aria-label="Social links">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
                aria-label="Follow MET on Instagram"
              >
                <InstagramIcon size={17} />
                <span>Instagram</span>
              </a>
              <a
                href={YOUTUBE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="social-pill"
                aria-label="Subscribe to MET on YouTube"
              >
                <YouTubeIcon size={17} />
                <span>YouTube</span>
              </a>
            </div>

            <div className="footer-links">
              <button type="button" className="footer-link-btn" onClick={() => openLegal('privacy')}>
                Privacy Policy
              </button>
              <button type="button" className="footer-link-btn" onClick={() => openLegal('terms')}>
                Terms &amp; Conditions
              </button>
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link-btn"
                style={{ textDecoration: 'none' }}
              >
                Google Play
              </a>
            </div>
          </div>
        </div>
      </footer>

      <LegalModal type={legalModal} onClose={closeLegal} />
    </>
  )
}
