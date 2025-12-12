import type { Metadata, Viewport } from 'next';
import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/ui/sonner';
import './globals.css';

// Metadata
export const metadata: Metadata = {
  title: {
    default: 'AMASI Event Platform',
    template: '%s | AMASI Event Platform',
  },
  description:
    'Association of Minimal Access Surgeons of India - Event Management Platform for medical skill courses, convocations, certificates, and dispatch management.',
  keywords: [
    'AMASI',
    'Medical Events',
    'Skill Courses',
    'FMAS',
    'MMAS',
    'DiPMAS',
    'Convocation',
    'Certificate',
    'Laparoscopic Surgery',
    'Minimal Access Surgery',
  ],
  authors: [
    {
      name: 'AMASI',
      url: 'https://amasi.org',
    },
  ],
  creator: 'AMASI',
  publisher: 'Association of Minimal Access Surgeons of India',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'),
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: '/',
    title: 'AMASI Event Platform',
    description:
      'Event Management Platform for Association of Minimal Access Surgeons of India',
    siteName: 'AMASI Event Platform',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'AMASI Event Platform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AMASI Event Platform',
    description:
      'Event Management Platform for Association of Minimal Access Surgeons of India',
    images: ['/og-image.png'],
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
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
};

// Viewport configuration
export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0f172a' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head />
      <body className="font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {/* Main content */}
          {children}
          
          {/* Toast notifications */}
          <Toaster
            position="top-right"
            expand={true}
            richColors
            closeButton
            duration={4000}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
