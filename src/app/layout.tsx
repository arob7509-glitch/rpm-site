import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import { SITE_CONFIG } from '@/data/content'

// ─── Fonts ────────────────────────────────────────────────────────────────────
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  preload: true,
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  weight: ['400', '600', '700', '800'],
  style: ['normal', 'italic'],
  preload: true,
})

// ─── Default Metadata ─────────────────────────────────────────────────────────
export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    template: '%s | Robertson Pro Media',
    default: 'Robertson Pro Media — Brand Films & Fundraising Campaigns | Northwest Arkansas',
  },
  description:
    'Robertson Pro Media produces brand films, fundraising campaigns, and documentary-style videos for Fortune 500 brands, Walmart suppliers, and mission-driven nonprofits. Based in Fayetteville, AR.',
  keywords: [
    'video production company Northwest Arkansas',
    'brand film production Arkansas',
    'fundraising video production',
    'corporate video Fayetteville AR',
    'Walmart supplier brand film',
    'documentary video production Arkansas',
    'nonprofit fundraising video',
    'Robertson Pro Media',
    'Todd Robertson videographer',
  ],
  authors: [{ name: 'Todd Robertson', url: SITE_CONFIG.url }],
  creator: 'Robertson Pro Media',
  publisher: 'Robertson Pro Media',
  category: 'video production',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_CONFIG.url,
    siteName: 'Robertson Pro Media',
    title: 'Robertson Pro Media — Brand Films & Fundraising Campaigns',
    description:
      'Brand films and fundraising campaigns rooted in twenty years of broadcast journalism. Fayetteville, AR.',
    images: [
      {
        url: '/og-image.jpg', // 1200×630 — generate from reel poster frame
        width: 1200,
        height: 630,
        alt: 'Robertson Pro Media — Brand Films & Fundraising Campaigns',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@rpmvideo',
    creator: '@rpmvideo',
    title: 'Robertson Pro Media — Brand Films & Fundraising Campaigns',
    description:
      'Brand films and fundraising campaigns rooted in twenty years of broadcast journalism. Fayetteville, AR.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: SITE_CONFIG.url,
  },
  verification: {
    // Add Google Search Console verification token after connecting
    // google: 'your-verification-token',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
}

// ─── Global Structured Data (JSON-LD) ────────────────────────────────────────
// LocalBusiness + Person entity declarations for GEO (AI search engines)
const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${SITE_CONFIG.url}/#organization`,
  name: 'Robertson Pro Media',
  alternateName: 'RPM',
  url: SITE_CONFIG.url,
  logo: `${SITE_CONFIG.url}/logo.svg`,
  image: `${SITE_CONFIG.url}/og-image.jpg`,
  description:
    'Robertson Pro Media produces brand films, fundraising campaigns, and documentary-style videos for Fortune 500 brands, Walmart suppliers, and nonprofits. Based in Fayetteville, Arkansas.',
  telephone: SITE_CONFIG.phone,
  email: SITE_CONFIG.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: SITE_CONFIG.address.street,
    addressLocality: SITE_CONFIG.address.city,
    addressRegion: SITE_CONFIG.address.state,
    postalCode: SITE_CONFIG.address.zip,
    addressCountry: 'US',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 36.0737, // Fayetteville, AR approximate
    longitude: -94.1569,
  },
  areaServed: [
    { '@type': 'State', name: 'Arkansas' },
    { '@type': 'Country', name: 'United States' },
  ],
  founder: {
    '@type': 'Person',
    '@id': `${SITE_CONFIG.url}/#founder`,
    name: 'Todd Robertson',
    jobTitle: 'Founder & Director',
    url: `${SITE_CONFIG.url}/about`,
    sameAs: [
      SITE_CONFIG.social.linkedin,
      SITE_CONFIG.social.vimeo,
    ],
  },
  sameAs: [
    SITE_CONFIG.social.facebook,
    SITE_CONFIG.social.linkedin,
    SITE_CONFIG.social.instagram,
    SITE_CONFIG.social.vimeo,
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Video Production Services',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Brand & Corporate Films',
          url: `${SITE_CONFIG.url}/services/brand-films`,
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Fundraising & Cause Campaigns',
          url: `${SITE_CONFIG.url}/services/fundraising-campaigns`,
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Documentary & Awareness Films',
          url: `${SITE_CONFIG.url}/services/documentary-awareness`,
        },
      },
    ],
  },
  // Approximate founding year — confirm with Todd
  foundingDate: '2011',
  knowsAbout: [
    'Brand storytelling',
    'Corporate video production',
    'Fundraising campaign videos',
    'Documentary film production',
    'Nonprofit communications',
    'Broadcast journalism',
  ],
}

// ─── Root Layout ─────────────────────────────────────────────────────────────
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        {/* Global structured data — rendered on every page */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        {/* Preconnect to Google Fonts CDN (already fetched by next/font, but belt+suspenders) */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Sanity CDN for images */}
        <link rel="preconnect" href="https://cdn.sanity.io" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
