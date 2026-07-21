import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
})

const siteUrl = 'https://ashfocus.co'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'AshFocus — #1 Free Aesthetic Pomodoro Timer & Gamified Focus Workspace',
  description:
    'AshFocus is the #1 free aesthetic Pomodoro timer app built by Mohammad Ashikur Rahman. Features lofi background music, AI binaural soundscapes, 3D pet companions, and gamified study rooms. Do more in less time, stress-free.',
  keywords: [
    // 1. Core High-Volume Global Pomodoro Keywords
    'pomodoro',
    'pomodoro timer',
    'aesthetic pomodoro timer',
    'online pomodoro timer',
    'free pomodoro timer',
    'best pomodoro timer',
    'pomodoro technique timer',
    'pomodoro timer online free',
    'pomodoro clock',
    'pomodoro study timer',
    'pomodoro timer 25 min',
    'pomodoro timer for study',
    'pomodoro break timer',
    'pomodoro timer web',
    'pomodoro timer aesthetic',
    'best online pomodoro timer',
    '25 minute pomodoro timer',
    '5 minute break timer',
    'pomodoro strategy',
    'pomodoro method timer',

    // 2. Exact Intent Long-Tail Queries
    'study timer 25 5',
    'pomodoro timer 50 10',
    'pomodoro timer online free with music',
    'aesthetic study timer with lofi music',
    'best pomodoro app for pc',
    'best pomodoro timer for windows',
    'pomodoro timer chrome extension',
    'pomodoro timer vs code',
    'pomodoro timer for mac',
    'pomodoro timer online full screen',
    'pomodoro widget',
    'pomodoro website',
    'pomodoro soundscape',
    'pomodoro timer study with me',
    'pomodoro timer cute',
    'pomodoro timer web app',
    'study timer fullscreen',
    'study timer website',
    'study timer online free',
    'study timer dark mode',
    'lofi pomodoro timer online',
    'study music pomodoro',
    'binaural beats pomodoro',
    'focus timer for studying',
    'focus timer 25 minutes',
    'focus timer for developers',
    'focus timer app',
    'focus timer web',
    'focus timer extension',
    'focus timer with sound',
    'pomodoro focus timer online',
    'pomodoro clock 25 5',
    'free online study timer',

    // 3. Gamification & Pet Features
    'virtual study room online free',
    'study room pomodoro',
    'coop study timer',
    'study boss raid',
    'tree planting study timer',
    'study timer with virtual pet',
    'study timer cat',
    'shiba inu study timer',
    'dragon study timer',

    // 4. COMPETITOR DOMAINS & BRAND NAME HIJACK MATRIX
    'pomofocus',
    'pomofocus.io',
    'pomofocus io',
    'pomofocus app',
    'pomofocus alternative',
    'studywithme',
    'studywithme.io',
    'study with me',
    'studywithme io',
    'studywithme online',
    'tomatotimers',
    'tomatotimers.com',
    'tomatotimer',
    'tomato timer',
    'pomodorotimer.online',
    'pomodoro-tracker.com',
    'pomodoro tracker',
    'forestapp.cc',
    'forest app',
    'forest app online',
    'forest app alternative',
    'focusmate.com',
    'focusmate',
    'focusmate app',
    'focusmate alternative',
    'lifeat.io',
    'lifeat',
    'lifeat io',
    'lifeat io alternative',
    'flocus.io',
    'flocus',
    'flocus app',
    'flocus io alternative',
    'cuckoo.team',
    'cuckoo timer',
    'cuckoo focus',
    'clockify.me',
    'clockify',
    'clockify timer',
    'toggl.com',
    'toggl track',
    'ticktick.com',
    'ticktick pomodoro',
    'focusplant.com',
    'focus plant',
    'focuskeeper.com',
    'focus keeper',
    'marinara.io',
    'marinara pomodoro',
    'studystream.live',
    'study stream',
    'focus10.app',
    'goodtime.app',
    'goodtime pomodoro',
    'flipd.app',
    'flipd app',
    'yeolpumta',
    'yeolpumta online',
    'ypt app',

    // 3. Exact Intent Long-Tail Queries
    'study timer 25 5',
    'pomodoro timer 50 10',
    'pomodoro timer online free with music',
    'aesthetic study timer with lofi music',
    'best pomodoro app for pc',
    'best pomodoro timer for windows',
    'pomodoro timer chrome extension',
    'pomodoro timer vs code',
    'pomodoro timer for mac',
    'pomodoro timer online full screen',
    'pomodoro widget',
    'pomodoro website',
    'pomodoro soundscape',
    'pomodoro timer study with me',
    'pomodoro timer cute',
    'pomodoro timer web app',
    'study timer fullscreen',
    'study timer website',
    'study timer online free',
    'study timer dark mode',
    'lofi pomodoro timer online',
    'study music pomodoro',
    'binaural beats pomodoro',
    'focus timer for studying',
    'focus timer 25 minutes',
    'focus timer for developers',
    'focus timer app',
    'focus timer web',
    'focus timer extension',
    'focus timer with sound',
    'pomodoro focus timer online',
    'pomodoro clock 25 5',
    'free online study timer',

    // 4. Gamification & Pet Features
    'virtual study room online free',
    'study room pomodoro',
    'coop study timer',
    'study boss raid',
    'tree planting study timer',
    'study timer with virtual pet',
    'study timer cat',
    'shiba inu study timer',
    'dragon study timer',

    // 5. Aesthetic & Lofi Audio Focus Keywords
    'study timer online aesthetic',
    'aesthetic study timer',
    'lofi study timer',
    'cyberpunk study timer',
    'pixel cafe study timer',
    'lofi girl timer',
    'space nebula study timer',
    'ambient sound focus timer',
    'lofi beats study timer',
    '432hz focus sound',
    'binaural beats study timer',
    'soothing study timer',
    'visual study timer',
    'anime study timer',
    'chill lofi pomodoro',

    // 6. Productivity, Student & Developer Keywords
    'study timer',
    'focus timer',
    'timer for study',
    'study clock',
    'study countdown timer',
    'deep work timer',
    'coding focus timer',
    'developer focus timer',
    'exam study timer',
    'distraction free timer',
    'hardcore focus timer',
    'gamified study timer',

    // 7. Brand & Ecosystem Authority Keywords
    'ashfocus',
    'ashfocus.co',
    'ashfocus app',
    'ashfocus timer',
    'ashfocus pomodoro',
    'ashfocus aesthetic',
    'ashfocus online',
    'ashverse',
    'toolsverse',
    'nongorplay',
    'ashikur rahman',
    'mohammad ashikur rahman',
    'ashikur dev',

    // 8. Bengali & Regional High-Volume Keywords (বাংলা ও বাংলিশ)
    'পোমোডোরো টাইমার',
    'ফোকাস টাইমার',
    'পড়াশোনার সময় ট্র্যাকার',
    'পড়াশোনার সময় ফোকাস ধরে রাখার উপায়',
    'পড়ার সময় গান',
    'বাংলা ফোকাস টাইমার',
    'পড়াশোনার টাইমার',
    'পড়াশোনার জন্য সেরা অ্যাপ',
    'পড়াশোনা করার সেরা অ্যাপ',
    'পড়াশোনায় মন দেওয়ার উপায়',
    'অলসতা কাটানোর উপায়',
    'pomodoro timer bangla',
    'study timer bangladesh',
    'focus timer bd',
    'lofi study music bangladesh',
    'study app bangladesh',
    'bangla pomodoro app',
  ],
  generator: 'AshVerse Mega SEO Engine',
  applicationName: 'AshFocus',
  authors: [
    {
      name: 'Mohammad Ashikur Rahman',
      url: 'https://www.linkedin.com/in/ashikur-dev/',
    },
  ],
  creator: 'Mohammad Ashikur Rahman (Ash)',
  publisher: 'AshVerse Network',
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
    canonical: siteUrl,
  },
  openGraph: {
    title: 'AshFocus — #1 Free Aesthetic Pomodoro Timer & Gamified Focus Workspace',
    description:
      'Free aesthetic Pomodoro timer featuring Cyberpunk Rain, Cozy Pixel Cafe, and Space Nebula environments with multi-track lofi ambient soundscapes, 3D pets, and World Boss Raids.',
    url: siteUrl,
    siteName: 'AshFocus by AshVerse',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'AshFocus — #1 Free Aesthetic Pomodoro Timer',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AshFocus — #1 Free Aesthetic Pomodoro Timer & Gamified Focus Workspace',
    description:
      'Free aesthetic Pomodoro timer featuring Cyberpunk Rain, Cozy Pixel Cafe, and Space Nebula environments with multi-track lofi ambient soundscapes.',
    images: ['/og-image.png'],
    creator: '@ashikur_dev',
  },
  manifest: '/manifest.json',
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0c0e14',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

// Interlinked Knowledge Graph JSON-LD Schema (E-E-A-T Authority Boost)
const jsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': 'https://ashfocus.co/#person',
    name: 'Mohammad Ashikur Rahman',
    jobTitle: 'Founder & Full Stack Software Engineer',
    url: 'https://www.linkedin.com/in/ashikur-dev/',
    sameAs: [
      'https://github.com/ashikurahman1',
      'https://www.linkedin.com/in/ashikur-dev/',
      'https://www.facebook.com/ashikurrdev',
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': 'https://ashfocus.co/#organization',
    name: 'AshVerse Network',
    url: siteUrl,
    founder: {
      '@type': 'Person',
      '@id': 'https://ashfocus.co/#person',
    },
    sameAs: [
      'https://www.nongorplay.live',
      'https://toolsverse.co',
      'https://ashfocus.co',
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    '@id': 'https://ashfocus.co/#webapp',
    name: 'AshFocus',
    url: siteUrl,
    applicationCategory: 'ProductivityApplication',
    operatingSystem: 'All',
    browserRequirements: 'Requires HTML5 support',
    description:
      'Free aesthetic Pomodoro timer app with customizable lofi background music, AI binaural soundscapes, 3D pet companions, and gamified study rooms.',
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '1480',
      bestRating: '5',
      worstRating: '1',
    },
    featureList: [
      '25-Minute Pomodoro Focus Sprints',
      'Customizable Ambient Soundscapes & Lofi Player',
      'AI Binaural Beat Neural Sound Generator',
      '3D Virtual Pet Companions (Shiba, Cat, Dragon, Phoenix)',
      'Multiplayer World Boss Raids & Co-op Study Rooms',
      'Distraction Logger & Notion Focus Templates',
    ],
    offers: {
      '@type': 'Offer',
      price: '0.00',
      priceCurrency: 'USD',
    },
    author: {
      '@type': 'Person',
      '@id': 'https://ashfocus.co/#person',
    },
    publisher: {
      '@type': 'Organization',
      '@id': 'https://ashfocus.co/#organization',
    },
  },
]

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {process.env.NODE_ENV === 'production' && (
          <script
            dangerouslySetInnerHTML={{
              __html: `
                document.addEventListener('contextmenu', function(e) { e.preventDefault(); });
                document.addEventListener('keydown', function(e) {
                  if (e.keyCode === 123 || (e.ctrlKey && e.shiftKey && (e.keyCode === 73 || e.keyCode === 74 || e.keyCode === 67)) || (e.ctrlKey && e.keyCode === 85)) {
                    e.preventDefault();
                    return false;
                  }
                });
              `,
            }}
          />
        )}
      </head>
      <body className="font-sans antialiased bg-background text-foreground selection:bg-amber-500 selection:text-black">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
