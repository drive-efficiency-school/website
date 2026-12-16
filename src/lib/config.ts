export const config = {
  // "Last updated" dates for the legal/help pages. Single source of
  // truth — bump the relevant entry when that page's CONTENT changes
  // (these are content-change dates, not build/deploy dates).
  lastUpdated: {
    help: 'December 16, 2026',
    privacy: 'December 16, 2026',
    terms: 'December 16, 2026',
    accessibility: 'August 23, 2026'
  },
  contact: {
    email: import.meta.env.VITE_CONTACT_EMAIL || 'contact@efficiver.com',
    phone: import.meta.env.VITE_CONTACT_PHONE || '', // Default to empty to hide
    website: import.meta.env.VITE_CONTACT_WEBSITE || 'https://www.efficiver.com'
  },
  socials: {
    instagram: import.meta.env.VITE_SOCIAL_INSTAGRAM || '',
    tiktok: import.meta.env.VITE_SOCIAL_TIKTOK || '',
    linkedin: import.meta.env.VITE_SOCIAL_LINKEDIN || ''
  },
  features: {
    newsletter: import.meta.env.VITE_SHOW_NEWSLETTER !== 'false', // Default to true
    contact: import.meta.env.VITE_SHOW_CONTACT !== 'false' // Default to true
  },
  app: {
    ios: import.meta.env.VITE_APP_STORE_LINK || 'https://apps.apple.com/app/efficiver/id6754255974',
    // Google Play production access granted 2026-08-23 — the listing is live, so the
    // link defaults on. Every Android surface on the site is gated on this being
    // non-empty, which is what kept "(soon)" honest until now.
    android:
      import.meta.env.VITE_PLAY_STORE_LINK ||
      'https://play.google.com/store/apps/details?id=school.efficiency.drive.efficiver',
    // Retained (unused) 2026-07-27: the Android app no longer ships an Android
    // Auto surface — Google Play ruled a phone-sensor driving dashboard outside
    // the Car App Library's permitted categories, so the footer entry was
    // removed. Kept here so the key is ready if a future category ever fits.
    androidAuto: import.meta.env.VITE_ANDROID_AUTO_LINK || '',
    watch: {
      apple: import.meta.env.VITE_APPLE_WATCH_LINK || '',
      // Wear OS went LIVE on Play 2026-09-12 (wear vCode 10054 / 1.5.4, published
      // 12:59). It is delivered from the SAME listing as the phone app — Play
      // routes by form factor, there is no separate Wear URL — so this defaults
      // to the phone listing rather than staying empty. Footer.vue's gate then
      // renders a real link instead of "(soon)".
      android:
        import.meta.env.VITE_ANDROID_WATCH_LINK ||
        'https://play.google.com/store/apps/details?id=school.efficiency.drive.efficiver'
    },
    dashboard: import.meta.env.VITE_DASHBOARD_LINK || ''
  },
  api: {
    baseUrl: import.meta.env.VITE_EMAIL_API_BASE_URL || 'https://email.efficiency.school/api/v1'
  },
  turnstile: {
    // Public Cloudflare Turnstile site key — safe to commit (it's embedded in
    // the page HTML anyway). Local dev can override with the always-pass dummy
    // key `1x00000000000000000000AA` via VITE_TURNSTILE_SITE_KEY.
    siteKey: import.meta.env.VITE_TURNSTILE_SITE_KEY || '0x4AAAAAADvTYLRHCZaufXVy'
  },
  share: {
    x: import.meta.env.VITE_SHARE_ON_X !== 'false',
    linkedin: import.meta.env.VITE_SHARE_ON_LINKEDIN !== 'false',
    reddit: import.meta.env.VITE_SHARE_ON_REDDIT !== 'false',
    native: import.meta.env.VITE_SHARE_NATIVE !== 'false'
  },
  pricing: {
    // The Efficiver Pro card's pre-billing state. Default OFF since 1.7.0 (plan item H,
    // owner-approved 2026-11-06): only the exact value 'true' brings back "Coming soon", so a
    // missing or stale local .env can never hide Pro once billing is live.
    launchOffer: import.meta.env.VITE_LAUNCH_OFFER_ECO_MASTER === 'true'
  }
}
