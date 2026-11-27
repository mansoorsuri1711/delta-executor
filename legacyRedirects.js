/**
 * All retired / alternate paths → current SEO URLs (Filipino slugs).
 * Used by next.config.js so old bookmarks never 404.
 */
const CURRENT = {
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
  keySystem: "/gabay/paano-kumuha-ng-delta-executor-key",
  safety: "/gabay/ligtas-ba-ang-delta-executor",
  whatIs: "/gabay/ano-ang-delta-executor",
  keyNotWorking: "/gabay/hindi-gumagana-ang-delta-executor-key",
  robuxToUsd: "/robux-sa-php",
  home: "/",
  features: "/",
};

/** [sourceWithoutSlash, destination] */
const PAIRS = [
  // Previous English SEO slugs → Filipino
  ["/download-delta-executor", CURRENT.download],
  ["/delta-executor-ios", CURRENT.ios],
  ["/delta-executor-pc", CURRENT.pc],
  ["/delta-executor-mac", CURRENT.mac],
  ["/delta-executor-discord", CURRENT.discord],
  ["/how-to-use-delta-executor", CURRENT.howToUse],
  ["/delta-executor-troubleshooting", CURRENT.troubleshooting],
  ["/delta-executor-vng", CURRENT.vng],
  ["/delta-executor-comparison", CURRENT.comparison],
  ["/about-us", CURRENT.about],
  ["/contact-us", CURRENT.contact],
  ["/blog", CURRENT.blog],
  ["/privacy", CURRENT.privacy],
  ["/disclaimer", CURRENT.disclaimer],
  ["/robux-to-usd", CURRENT.robuxToUsd],
  ["/blog/how-to-get-delta-executor-key", CURRENT.keySystem],
  ["/blog/is-delta-executor-safe", CURRENT.safety],
  ["/blog/what-is-delta-executor", CURRENT.whatIs],
  ["/blog/delta-executor-key-not-working", CURRENT.keyNotWorking],

  // Short paths
  ["/download", CURRENT.download],
  ["/ios", CURRENT.ios],
  ["/pc", CURRENT.pc],
  ["/pc-version", CURRENT.pc],
  ["/mac", CURRENT.mac],
  ["/discord", CURRENT.discord],
  ["/how-to-use", CURRENT.howToUse],
  ["/troubleshooting", CURRENT.troubleshooting],
  ["/vng", CURRENT.vng],
  ["/comparison", CURRENT.comparison],
  ["/features", CURRENT.features],

  // Previous Delta Roblox brand slugs
  ["/download-delta-roblox", CURRENT.download],
  ["/delta-roblox-ios", CURRENT.ios],
  ["/delta-roblox-pc", CURRENT.pc],
  ["/delta-roblox-mac", CURRENT.mac],
  ["/delta-roblox-discord", CURRENT.discord],
  ["/how-to-use-delta-roblox", CURRENT.howToUse],
  ["/delta-roblox-troubleshooting", CURRENT.troubleshooting],
  ["/delta-roblox-vng", CURRENT.vng],
  ["/delta-roblox-comparison", CURRENT.comparison],
  ["/delta-roblox-download", CURRENT.download],
  ["/delta-roblox-how-to-use", CURRENT.howToUse],
  ["/ios-delta-roblox", CURRENT.ios],
  ["/pc-delta-roblox", CURRENT.pc],
  ["/mac-delta-roblox", CURRENT.mac],
  ["/discord-delta-roblox", CURRENT.discord],
  ["/troubleshooting-delta-roblox", CURRENT.troubleshooting],
  ["/vng-delta-roblox", CURRENT.vng],
  ["/comparison-delta-roblox", CURRENT.comparison],

  // Retired blog posts → SERP replacements
  ["/blog/delta-executor-key-system", CURRENT.keySystem],
  ["/blog/delta-executor-scripts-hub", CURRENT.howToUse],
  ["/blog/fake-delta-executor-websites", CURRENT.safety],

  // Legacy WordPress / root slugs still in Google Search Console
  ["/privacy-policy", CURRENT.privacy],
  ["/delta-executor-free-roblox-script-executor-download", CURRENT.download],
  ["/delta-executor-honest-review-tools-speed-stability", CURRENT.comparison],
  ["/delta-executor-security-privacy-guide-stay-safe", CURRENT.safety],

  // Robux converter aliases
  ["/robux-converter", CURRENT.robuxToUsd],
  ["/robux-to-usd-calculator", CURRENT.robuxToUsd],
  ["/usd-to-robux", CURRENT.robuxToUsd],
];

function withTrailingSlashVariants(pairs) {
  const out = [];
  for (const [source, destination] of pairs) {
    out.push({ source, destination, permanent: true });
    out.push({ source: `${source}/`, destination, permanent: true });
  }
  return out;
}

module.exports = {
  CURRENT,
  LEGACY_REDIRECTS: withTrailingSlashVariants(PAIRS),
};
