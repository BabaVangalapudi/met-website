export const APP_VERSION = '1.2'
export const APP_RELEASE_DATE = 'December 2026'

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
    title: 'Quick private onboarding',
    summary:
      'Create an account with just your name and email. Your mandates stay synced privately to your account with offline persistence—no bank logins, OTPs, or card numbers needed.',
    highlights: [
      'Inline validation with clear password strength feedback',
      'Offline-accessible Terms & Conditions review before signup',
      'Email/password authentication powered by Firebase'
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
    detail: 'MET never asks for net-banking credentials, UPI PINs, OTPs, or card CVVs. You stay in complete control.'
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
    q: 'When will MET launch on Google Play Store?',
    a: 'MET v1.2 is prepared for Google Play review. You can install the verified local Android APK today while the store listing completes rollout.'
  }
]

export const TERMS_SECTIONS = [
  {
    heading: 'Your account',
    body: 'By creating an account, you accept these terms. MET uses Firebase Authentication for email and password sign-in. Use an email address you control, keep your password private, and use password reset if you lose access.'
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
