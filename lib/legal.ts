// The handful of facts the legal pages need that live outside the code:
// who publishes the app, how to reach them, and when the current text took
// effect. Both /privacy and /terms read from here so there is exactly one
// place to edit before submitting to Google Play.
//
// Anything still marked FILL_IN renders as a loud placeholder on the public
// page — Play reviewers read these pages, so an unfilled field is meant to be
// impossible to miss.

const FILL_IN = (what: string) => `[[ ${what} — edit lib/legal.ts ]]`;

export const LEGAL = {
  appName: "Collage Studio",
  /// Play Console listing → App information. Also the LGPD "controlador".
  publisher: FILL_IN("your legal name or company"),
  /// Shown on both pages and used as the Play Console support email.
  contactEmail: FILL_IN("support email"),
  /// Postal address. Required by Google Play's EU trader declaration (DSA)
  /// and expected by LGPD/GDPR for a controller contact.
  address: FILL_IN("postal address, city, country"),
  /// Whose law governs the Terms, and where disputes are heard.
  jurisdiction: FILL_IN("country/state of jurisdiction, e.g. Brazil"),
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
