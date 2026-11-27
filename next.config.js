const { LEGACY_REDIRECTS, CURRENT } = require('./legacyRedirects');

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  compress: true,
  allowedDevOrigins: ['127.0.0.1', 'localhost'],

  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },

  images: {
    formats: ['image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    qualities: [65, 70, 75, 80, 90, 100],
    minimumCacheTTL: 0,
  },

  async redirects() {
    return [
      ...LEGACY_REDIRECTS,

      // Legacy niche routes → Delta Executor IA
      { source: '/funciones', destination: CURRENT.home, permanent: true },
      { source: '/como-usar', destination: CURRENT.download, permanent: true },
      { source: '/how-it-works', destination: CURRENT.download, permanent: true },
      { source: '/nasil-kullanilir', destination: CURRENT.download, permanent: true },
      { source: '/yazi-stilleri-nedir', destination: CURRENT.home, permanent: true },
      { source: '/instagram-yazi-tipleri', destination: CURRENT.download, permanent: true },
      { source: '/sekilli-nick', destination: CURRENT.home, permanent: true },
      { source: '/whatsapp-yazi-stilleri', destination: CURRENT.home, permanent: true },
      { source: '/about', destination: '/tungkol-sa-amin', permanent: true },
      { source: '/pricing', destination: CURRENT.home, permanent: true },
      { source: '/uk', destination: CURRENT.home, permanent: true },
      { source: '/da', destination: CURRENT.home, permanent: true },
      { source: '/br', destination: CURRENT.home, permanent: true },
      { source: '/de', destination: CURRENT.home, permanent: true },
      { source: '/blog/estetik-yazi-stilleri', destination: '/gabay', permanent: true },
      { source: '/blog/instagram-bio-yazi-stilleri', destination: '/gabay', permanent: true },
      { source: '/blog/sekilli-nick-rehberi', destination: '/gabay', permanent: true },
      { source: '/blog/tiktok-whatsapp-yazi-tipi', destination: '/gabay', permanent: true },
      { source: '/blog/how-to-solve-anagrams', destination: '/gabay', permanent: true },
      { source: '/blog/anagram-examples', destination: '/gabay', permanent: true },
      { source: '/blog/anagram-vs-permutation', destination: '/gabay', permanent: true },
      { source: '/blog/blox-fruits-trading-guide', destination: '/gabay', permanent: true },
      { source: '/blog/how-demand-and-value-work', destination: '/gabay', permanent: true },
      { source: '/blog/blox-fruits-trading-scams', destination: '/gabay', permanent: true },
      { source: '/blog/wordle-strategy-tips', destination: '/gabay', permanent: true },
      { source: '/blog/how-wordle-colors-work', destination: '/gabay', permanent: true },
      { source: '/blog/wordle-hard-mode-guide', destination: '/gabay', permanent: true },
      { source: '/blog/best-second-wordle-guesses', destination: '/gabay', permanent: true },

      // Catch-all retired niche routes
      { source: '/compound-interest-calculator', destination: '/', permanent: true },
      { source: '/expense-ratio-calculator', destination: '/', permanent: true },
      { source: '/investment-growth-calculator', destination: '/', permanent: true },
      { source: '/bmi-chart-women', destination: '/', permanent: true },
      { source: '/healthy-bmi', destination: '/', permanent: true },
      { source: '/bmi-by-age', destination: '/', permanent: true },
      { source: '/parlay-odds-calculator', destination: '/', permanent: true },
      { source: '/parlay-payout-calculator', destination: '/', permanent: true },
      { source: '/parlay-bet-calculator', destination: '/', permanent: true },
      { source: '/nfl-parlay-calculator', destination: '/', permanent: true },
      { source: '/moneyline-parlay-calculator', destination: '/', permanent: true },
      { source: '/round-robin-calculator', destination: '/', permanent: true },
      { source: '/how-to-convert-salary-to-hourly', destination: '/', permanent: true },
      { source: '/hourly-to-salary-calculator', destination: '/', permanent: true },
      { source: '/salary-conversion-chart', destination: '/', permanent: true },
      { source: '/blog/salary-vs-hourly-pay', destination: '/gabay', permanent: true },
      { source: '/blog/how-many-work-hours-in-a-year', destination: '/gabay', permanent: true },
      { source: '/blog/monthly-salary-to-hourly', destination: '/gabay', permanent: true },
      { source: '/blog/part-time-salary-to-hourly', destination: '/gabay', permanent: true },

      // Legacy asset paths
      {
        source: '/og-image.webp',
        destination: '/feature/og-image-1200x630.webp',
        permanent: true,
      },
      {
        source: '/og-image.png',
        destination: '/feature/og-image-1200x630.webp',
        permanent: true,
      },
      {
        source: '/twitter-card.webp',
        destination: '/feature/twitter-card-1200x600.webp',
        permanent: true,
      },
      {
        source: '/twitter-card.png',
        destination: '/feature/twitter-card-1200x600.webp',
        permanent: true,
      },
      {
        source: '/feature/twitter-card-1200x675.png',
        destination: '/feature/twitter-card-1200x600.webp',
        permanent: true,
      },
      {
        source: '/logo-icon-512.png',
        destination: '/android-chrome-512x512.png',
        permanent: true,
      },
      {
        source: '/logo-mark-512.png',
        destination: '/android-chrome-512x512.png',
        permanent: true,
      },
      {
        source: '/logo-512.png',
        destination: '/android-chrome-512x512.png',
        permanent: true,
      },
      {
        source: '/favicon-512x512.png',
        destination: '/android-chrome-512x512.png',
        permanent: true,
      },
      {
        source: '/maskable-icon-512x512.png',
        destination: '/android-chrome-512x512.png',
        permanent: true,
      },
    ];
  },

  async rewrites() {
    return [
      {
        source: '/.well-known/:path*',
        destination: '/public/.well-known/:path*',
      },
    ];
  },

  turbopack: {
    resolveAlias: {
      '../build/polyfills/polyfill-module': './src/lib/empty-polyfill.js',
      'next/dist/build/polyfills/polyfill-module': './src/lib/empty-polyfill.js',
      'next/dist/esm/build/polyfills/polyfill-module': './src/lib/empty-polyfill.js',
    },
  },

  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.alias = {
        ...config.resolve.alias,
        '../build/polyfills/polyfill-module': false,
        'next/dist/build/polyfills/polyfill-module': false,
        'next/dist/esm/build/polyfills/polyfill-module': false,
      };
    }
    return config;
  },

  async headers() {
    return [
      {
        source: '/((?!_next/static|_next/image).*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=0, must-revalidate',
          },
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          {
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com",
              "style-src 'self' 'unsafe-inline'",
              "img-src 'self' data: https:",
              "font-src 'self' data:",
              "connect-src 'self' https://www.google-analytics.com https://analytics.google.com https://www.googletagmanager.com",
              "frame-ancestors 'none'",
              "base-uri 'self'",
              "form-action 'self'",
            ].join('; '),
          },
        ],
      },
      {
        source: '/:path*.webp',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=0, must-revalidate',
          },
        ],
      },
      {
        source: '/:path*.png',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=0, must-revalidate',
          },
        ],
      },
      {
        source: '/:path*.svg',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=0, must-revalidate',
          },
        ],
      },
      {
        source: '/data/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=86400, stale-while-revalidate=604800',
          },
        ],
      },
      {
        source: '/css/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
          {
            key: 'Content-Type',
            value: 'text/css',
          },
        ],
      },
      {
        source: '/favicon.ico',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=0, must-revalidate',
          },
        ],
      },
    ];
  },

  experimental: {
    optimizeCss: true,
    inlineCss: true,
    scrollRestoration: true,
    optimizePackageImports: ['react-icons'],
  },

  modularizeImports: {
    'react-icons': {
      transform: 'react-icons/{{member}}',
    },
  },
}

module.exports = nextConfig
