import React, { useEffect, useState } from 'react'
import {
  BellRing,
  Check,
  ChevronDown,
  Download,
  FileText,
  Lock,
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
  PRIVACY_POINTS,
  PRIVACY_SECTIONS,
  SCREENSHOTS,
  TERMS_SECTIONS
} from './data/appContent'

const HERO_IDS = ['calendar', 'home', 'payments']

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
  const [toast, setToast] = useState(null)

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

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 3200)
    return () => clearTimeout(timer)
  }, [toast])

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

  const handleDownloadClick = () => {
    setToast('Scroll to install instructions or replace link with your Play Store / APK URL')
    document.getElementById('download')?.scrollIntoView({ behavior: 'smooth' })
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
            <a href="#screens" onClick={() => setMenuOpen(false)}>Screens</a>
            <a href="#privacy-section" onClick={() => setMenuOpen(false)}>Privacy</a>
            <a href="#faq" onClick={() => setMenuOpen(false)}>FAQ</a>
          </nav>

          <a href="#download" className="btn btn-primary btn-sm header-cta">
            Get the app
          </a>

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
                <span>Android v{APP_VERSION} &bull; Preparing for Google Play</span>
              </div>
              <h1>Manage recurring bills. Never miss a due date.</h1>
              <p className="hero-copy">
                MET keeps rent, loan EMIs, utilities, and subscriptions organized with monthly settlement tracking, a color-coded calendar, and exact due-date reminders.
              </p>
              <div className="hero-actions">
                <button type="button" className="btn btn-primary" onClick={handleDownloadClick}>
                  <Download size={18} aria-hidden="true" />
                  <span>Get MET v{APP_VERSION}</span>
                </button>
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
                <a href="#download" className="btn btn-blue btn-sm">
                  Install MET on Android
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
              <h2>Get MET on Android</h2>
              <p>
                Ready for Android 7.0 and higher. Install directly with the v{APP_VERSION} APK or link your Google Play Store release URL here once live.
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
                  Google Play Store listing is coming soon. To serve direct APK downloads from this site, drop <code>MET-v{APP_VERSION}-debug.apk</code> into <code>public/downloads/</code> and link the button below.
                </p>
                <div className="hero-actions">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() =>
                      setToast('Host your signed APK or Play Store URL to enable one-tap downloads')
                    }
                  >
                    <Download size={18} aria-hidden="true" />
                    <span>Download APK (v{APP_VERSION})</span>
                  </button>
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
                      <strong>Download & install</strong>
                      <span>Open the APK on your Android phone and allow installation when prompted.</span>
                    </div>
                  </li>
                  <li>
                    <span className="step-num">2</span>
                    <div>
                      <strong>Add your recurring mandates</strong>
                      <span>Enter rent, loan EMIs, utilities, or OTT plans with their monthly due day.</span>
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
                        <p>{item.a}</p>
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

          <div className="footer-links">
            <button type="button" className="footer-link-btn" onClick={() => openLegal('privacy')}>
              Privacy Policy
            </button>
            <button type="button" className="footer-link-btn" onClick={() => openLegal('terms')}>
              Terms &amp; Conditions
            </button>
            <a href="#download" className="footer-link-btn" style={{ textDecoration: 'none' }}>
              Download
            </a>
          </div>
        </div>
      </footer>

      <LegalModal type={legalModal} onClose={closeLegal} />

      {toast && (
        <div className="web-toast" role="status" aria-live="polite">
          <Check size={16} color="#40EEA7" aria-hidden="true" />
          <span>{toast}</span>
        </div>
      )}
    </>
  )
}
