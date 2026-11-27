/** Current SEO page paths (Filipino / Tagalog slugs for .ph) */
export const ROUTES = {
  home: "/",
  download: "/i-download-ang-delta-executor",
  ios: "/delta-executor-para-sa-ios",
  pc: "/delta-executor-para-sa-pc",
  mac: "/delta-executor-para-sa-mac",
  discord: "/delta-executor-sa-discord",
  howToUse: "/paano-gamitin-ang-delta-executor",
  troubleshooting: "/ayos-ng-problema-sa-delta-executor",
  vng: "/delta-executor-para-sa-vng",
  comparison: "/paghahambing-ng-delta-executor",
  about: "/tungkol-sa-amin",
  contact: "/makipag-ugnayan",
  blog: "/gabay",
  privacy: "/patakaran-sa-privacy",
  disclaimer: "/paunawa",
  featuresAnchor: "/",
  /** SERP: paano kumuha ng delta executor key */
  keySystem: "/gabay/paano-kumuha-ng-delta-executor-key",
  /** SERP: ligtas ba ang delta executor */
  safety: "/gabay/ligtas-ba-ang-delta-executor",
  /** SERP: ano ang delta executor */
  whatIs: "/gabay/ano-ang-delta-executor",
  /** SERP: hindi gumagana ang delta key */
  keyNotWorking: "/gabay/hindi-gumagana-ang-delta-executor-key",
  /** SERP: robux to php / converter */
  robuxToUsd: "/robux-sa-php",
} as const;

/**
 * Retired paths that must 301 to current URLs (keep in sync with legacyRedirects.js).
 */
export const LEGACY_ROUTE_REDIRECTS: Array<{ source: string; destination: string }> = [
  // Previous English SEO slugs → Filipino
  { source: "/download-delta-executor", destination: ROUTES.download },
  { source: "/delta-executor-ios", destination: ROUTES.ios },
  { source: "/delta-executor-pc", destination: ROUTES.pc },
  { source: "/delta-executor-mac", destination: ROUTES.mac },
  { source: "/delta-executor-discord", destination: ROUTES.discord },
  { source: "/how-to-use-delta-executor", destination: ROUTES.howToUse },
  { source: "/delta-executor-troubleshooting", destination: ROUTES.troubleshooting },
  { source: "/delta-executor-vng", destination: ROUTES.vng },
  { source: "/delta-executor-comparison", destination: ROUTES.comparison },
  { source: "/about-us", destination: ROUTES.about },
  { source: "/contact-us", destination: ROUTES.contact },
  { source: "/blog", destination: ROUTES.blog },
  { source: "/privacy", destination: ROUTES.privacy },
  { source: "/disclaimer", destination: ROUTES.disclaimer },
  { source: "/robux-to-usd", destination: ROUTES.robuxToUsd },
  { source: "/blog/how-to-get-delta-executor-key", destination: ROUTES.keySystem },
  { source: "/blog/is-delta-executor-safe", destination: ROUTES.safety },
  { source: "/blog/what-is-delta-executor", destination: ROUTES.whatIs },
  { source: "/blog/delta-executor-key-not-working", destination: ROUTES.keyNotWorking },
  // Short paths
  { source: "/download", destination: ROUTES.download },
  { source: "/ios", destination: ROUTES.ios },
  { source: "/pc", destination: ROUTES.pc },
  { source: "/pc-version", destination: ROUTES.pc },
  { source: "/mac", destination: ROUTES.mac },
  { source: "/discord", destination: ROUTES.discord },
  { source: "/how-to-use", destination: ROUTES.howToUse },
  { source: "/troubleshooting", destination: ROUTES.troubleshooting },
  { source: "/vng", destination: ROUTES.vng },
  { source: "/comparison", destination: ROUTES.comparison },
  { source: "/features", destination: ROUTES.featuresAnchor },
  // Old Delta Roblox brand slugs → Delta Executor
  { source: "/download-delta-roblox", destination: ROUTES.download },
  { source: "/delta-roblox-ios", destination: ROUTES.ios },
  { source: "/delta-roblox-pc", destination: ROUTES.pc },
  { source: "/delta-roblox-mac", destination: ROUTES.mac },
  { source: "/delta-roblox-discord", destination: ROUTES.discord },
  { source: "/how-to-use-delta-roblox", destination: ROUTES.howToUse },
  { source: "/delta-roblox-troubleshooting", destination: ROUTES.troubleshooting },
  { source: "/delta-roblox-vng", destination: ROUTES.vng },
  { source: "/delta-roblox-comparison", destination: ROUTES.comparison },
  { source: "/delta-roblox-download", destination: ROUTES.download },
  { source: "/delta-roblox-how-to-use", destination: ROUTES.howToUse },
  { source: "/ios-delta-roblox", destination: ROUTES.ios },
  { source: "/pc-delta-roblox", destination: ROUTES.pc },
  { source: "/mac-delta-roblox", destination: ROUTES.mac },
  { source: "/discord-delta-roblox", destination: ROUTES.discord },
  { source: "/troubleshooting-delta-roblox", destination: ROUTES.troubleshooting },
  { source: "/vng-delta-roblox", destination: ROUTES.vng },
  { source: "/comparison-delta-roblox", destination: ROUTES.comparison },
  // Retired blogs → SERP replacements
  { source: "/blog/delta-executor-key-system", destination: ROUTES.keySystem },
  { source: "/blog/delta-executor-scripts-hub", destination: ROUTES.howToUse },
  { source: "/blog/fake-delta-executor-websites", destination: ROUTES.safety },
  // Legacy WordPress / root slugs still in Google Search Console
  { source: "/privacy-policy", destination: ROUTES.privacy },
  { source: "/delta-executor-free-roblox-script-executor-download", destination: ROUTES.download },
  { source: "/delta-executor-honest-review-tools-speed-stability", destination: ROUTES.comparison },
  { source: "/delta-executor-security-privacy-guide-stay-safe", destination: ROUTES.safety },
  // Robux converter aliases
  { source: "/robux-converter", destination: ROUTES.robuxToUsd },
  { source: "/robux-to-usd-calculator", destination: ROUTES.robuxToUsd },
  { source: "/usd-to-robux", destination: ROUTES.robuxToUsd },
];
