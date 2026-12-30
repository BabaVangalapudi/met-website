export const APP_VERSION = '1.3'
export const APP_RELEASE_DATE = 'December 2026'

export const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.babav.met'
export const INSTAGRAM_URL = 'https://www.instagram.com/m_e_tracker/'
export const YOUTUBE_URL = 'https://www.youtube.com/@m_e_tracker'

export const RECENT_UPDATES = [
  {
    id: 'email-otp',
    icon: 'mail',
    tag: 'Security',
    title: 'Email validation with OTP',
    description:
      'New sign-ups now validate your email address using a one-time passcode (OTP) sent straight to your inbox before activating access.'
  },
  {
    id: 'password-reset',
    icon: 'key',
    tag: 'Experience',
    title: 'Custom password reset UI',
    description:
      'A redesigned, customized password reset screen makes account recovery clearer with inline validation and guided feedback.'
  },
  {
    id: 'play-store',
    icon: 'play',
    tag: 'Release',
    title: 'Available on Google Play',
    description:
      'Install and update MET directly from Google Play on Android 7.0+ without sideloading manual APK files.'
  }
]

export const SCREENSHOTS = [
  {
    id: 'home',
    tab: 'Home',
    file: '/screenshots/dashboard-home.png',
    alt: 'MET Home dashboard showing December 2026 monthly commitments of ₹39,302 and 100% settled progress bar',
    title: 'Monthly overview at a glance',
    summary:
      'See total commitments, paid amounts, pending bills, and overdue alerts the moment you open MET. Switch months right from the header chip to inspect past or upcoming settlements.',
    highlights: [
      'Interactive month picker with live settlement totals',
      'Animated completion bar with one-tap Mark paid',
      'Quick jumps to Add mandate, Calendar, and History'
    ]
  },
  {
    id: 'calendar',
    tab: 'Calendar',
    file: '/screenshots/payment-calendar.png',
    alt: 'MET Payment Calendar displaying color-coded due dates for December 2026 with Rent ₹7,125 paid on 3 Dec',
    title: 'Every due date on one calendar',
    summary:
      'Color-coded dots highlight paid, pending, overdue, and upcoming bills across the month. Tap any day to inspect scheduled mandates and settle them on the spot.',
    highlights: [
      'Instant status indicators for Paid, Pending, Overdue, and Upcoming',
      'One-tap Today button to snap back to the current date',
      'Tap any payment row to view renewal countdown and cycle history'
    ]
  },
  {
    id: 'payments',
    tab: 'Payments',
    file: '/screenshots/payments-history.png',
    alt: 'MET Payments screen with search, Year, Month, Status, and Category filters showing ₹39,302 paid',
    title: 'Search and filter every payment cycle',
    summary:
      'Filter your complete payment log by year, month, status, or category. Live filtered totals recalculate immediately so you always know where recurring money went.',
    highlights: [
      'Instant keyword search with dropdown filters for Year, Month, Status, and Category',
      'Compact dark summary bar showing Filtered total and Paid amount',
      'Undo a paid status or skip a cycle anytime from the item menu'
    ]
  },
  {
    id: 'settings',
    tab: 'Settings',
    file: '/screenshots/settings-controls.png',
    alt: 'MET Settings screen showing anonymized user Aarav Mehta, theme selector, and due-date reminder controls',
    title: 'Reminders, themes, and full data control',
    summary:
      'Choose Light, Dark, or System Default appearance, pick your preferred reminder hour, switch currencies, export PDF or JSON backups, or delete account records directly.',
    highlights: [
      'Exact due-date reminder scheduling with customizable time',
      'Light, Dark, and System Default themes with smooth transition',
      'Portable PDF financial reports and JSON backup/restore'
    ]
  },
  {
    id: 'signup',
    tab: 'Sign up',
    file: '/screenshots/create-account.png',
    alt: 'MET Join MET create account screen with password visibility toggle and Terms & Conditions card',
    title: 'Verified, private onboarding',
    summary:
      'Create an account with your name and email, validated with a one-time passcode (OTP) sent straight to your inbox. No bank logins, UPI PINs, or card numbers needed.',
    highlights: [
      'Email validation with one-time OTP verification sent to your email',
      'Customized password reset UI for smooth account recovery',
      'Inline validation with password strength feedback and Terms review'
    ]
  }
]

export const CAPABILITIES = [
  {
    id: 'reminders',
    icon: 'bell',
    title: 'On-day alerts only',
    description: 'Reminders fire on the exact payment due date at the hour you pick—no noisy advance spam.'
  },
  {
    id: 'cycles',
    icon: 'repeat',
    title: 'Flexible billing cycles',
    description: 'Track rent, EMIs, OTT plans, utilities, insurance, and custom intervals up to 24 months or ongoing.'
  },
  {
    id: 'reports',
    icon: 'file',
    title: 'PDF reports & backups',
    description: 'Generate clean PDF summaries to share or save portable JSON backups whenever you want.'
  },
  {
    id: 'offline',
    icon: 'shield',
    title: 'Private & offline-ready',
    description: 'Zero bank connections required. Updates save offline and sync strictly under your own user ID.'
  }
]

export const PRIVACY_POINTS = [
  {
    title: 'Isolated per user',
    detail: 'Every mandate, payment cycle, and preference is stored under your private authenticated user ID in Cloud Firestore.'
  },
  {
    title: 'Never touches your bank',
    detail: 'MET never asks for net-banking credentials, UPI PINs, bank OTPs, or card CVVs. Email OTPs are used strictly to verify your account email.'
  },
  {
    title: 'Offline durability',
    detail: 'Mark bills paid or add mandates even without internet. Changes queue safely and sync once reconnected.'
  },
  {
    title: 'Export or erase anytime',
    detail: 'Download PDF statements, export/restore JSON backups, clear all data, or permanently delete your account inside Settings.'
  }
]

export const FAQS = [
  {
    q: 'Does MET auto-debit money from my bank account?',
    a: 'No. MET is a private expense tracker and reminder app. Marking a bill paid or skipping a cycle only updates your personal records—it never moves money or modifies bank mandates.'
  },
  {
    q: 'When do payment reminders trigger?',
    a: 'Reminders are scheduled with Android AlarmManager to trigger strictly on the actual due date at your chosen time (default 9:00 AM). You can toggle or adjust the time anytime in Settings.'
  },
  {
    q: 'Can I use MET offline?',
    a: 'Yes. Cloud Firestore offline caching keeps your mandates and history accessible without a connection and synchronizes updates automatically when you are back online.'
  },
  {
    q: 'Is my data private and removable?',
    a: 'Every account is strictly isolated under its own user ID. You can export backups as JSON/PDF, delete all account data, or permanently erase your account right from Settings after password confirmation.'
  },
  {
    q: 'How does email verification and password reset work?',
    a: 'When you sign up, MET validates your email address by sending a one-time passcode (OTP) to your inbox. If you ever forget your password, the customized password reset screen guides you through recovering access securely.'
  },
  {
    q: 'Where can I download MET?',
    a: 'MET is available on the Google Play Store for Android 7.0 and higher. Use any Google Play button on this page to install it and receive future updates automatically.',
    linkLabel: 'Open Google Play Store',
    linkUrl: PLAY_STORE_URL
  }
]

export const TERMS_SECTIONS = [
  {
    heading: 'Your account',
    body: 'By creating an account, you accept these terms. MET uses Firebase Authentication with email OTP verification for sign-up and a customized password reset flow if you lose access. Use an email address you control and keep your password private.'
  },
  {
    heading: 'Expense tracking',
    body: 'MET helps you record recurring expenses, review payment history, and set reminders. Always verify amounts, due dates, and payment status against your provider records. Marking a bill paid, skipping a cycle, or deleting a mandate does not move money or alter bank instructions.'
  },
  {
    heading: 'Reminders',
    body: 'Device permissions, battery optimization, time changes, and system interruptions can delay or prevent alerts. Check critical deadlines independently and complete payments directly with your provider.'
  },
  {
    heading: 'Records, backups and deletion',
    body: 'MET stores account records and settings using Firebase services with local offline caching. Avoid placing passwords, PINs, or card security codes inside notes. You control exported PDF/JSON files and can clear data or permanently delete your account inside Settings.'
  }
]

export const PRIVACY_SECTIONS = [
  {
    heading: 'What MET stores',
    body: 'Your account email, display name, recurring mandate details (name, amount, category, frequency, due date, optional notes), payment status logs, and app preferences such as theme, currency, and reminder time.'
  },
  {
    heading: 'What MET never collects',
    body: 'MET does not access SMS messages, bank accounts, UPI apps, contacts, location, or card CVV/PIN data.'
  },
  {
    heading: 'Security and isolation',
    body: 'Records are stored in Firebase Cloud Firestore protected by per-user security rules so only your signed-in account can read or write your data.'
  },
  {
    heading: 'Data deletion and portability',
    body: 'You can export your complete records as PDF or JSON, erase all stored mandates and payment cycles, or permanently delete your account and cloud profile directly from Settings inside the app.'
  }
]
