// The handful of facts the legal pages need that live outside the code:
// who publishes the app, how to reach them, and when the current text took
// effect. Both /privacy and /terms read from here so there is exactly one
// place to edit before submitting to Google Play.

export const LEGAL = {
  appName: "Layer",
  /// Play Console listing → App information. Also the LGPD "controlador".
  publisher: "IS Dev",
  /// Shown on both pages and used as the Play Console support email.
  contactEmail: "devforge4@gmail.com",
  /// Postal address, or null to publish only the email as the contact channel.
  /// Deliberately null: email alone is an adequate controller contact under
  /// LGPD/GDPR. Note this does NOT cover Google Play's EU trader declaration
  /// (DSA), which demands a full address and publishes it on the store
  /// listing — that is filled in the Play Console, not here.
  address: null as string | null,
  /// Whose law governs the Terms, and where disputes are heard.
  jurisdiction: "Brazil",
  /// Bump whenever the text below changes materially.
  effectiveDate: "August 4, 2026",
  androidPackage: "studio.collage.collageapp",
  /// Must match SITE_BASE in collageapp/env/prod.json.
  siteUrl: "https://uselayer.online",
  /// Fill in once the listing is live. While it is null the hero says
  /// "coming soon" instead of offering a button that leads nowhere.
  playStoreUrl: null as string | null,
} as const;

export const PRIVACY_URL = `${LEGAL.siteUrl}/privacy`;
export const TERMS_URL = `${LEGAL.siteUrl}/terms`;
