import { Geist, Geist_Mono, Baloo_2, Dancing_Script } from "next/font/google";
import "./globals.css";
import Cursor from "@/components/ui/Cursor";
import { SITE_URL } from '@/lib/siteConfig';
import { Analytics } from "@vercel/analytics/next";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const baloo = Baloo_2({
  variable: "--font-baloo",
  subsets: ["latin"],
  weight: ["400", "600", "800"],
});

const dancing = Dancing_Script({
  variable: "--font-dancing",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const description =
  'Backend engineer with 3+ years building distributed production systems at JPMorgan Chase, now focused on the intersection of backend engineering and LLM applications — building agents, RAG pipelines, and inference systems that work reliably in production.';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Venkata Sai Krishna Aditya Vatturi | Backend Engineer',
    template: '%s | Venkata Sai Krishna Aditya Vatturi',
  },
  description,
  keywords: [
    'Venkata Sai Krishna Aditya Vatturi',
    'Backend Engineer',
    'Distributed Systems',
    'LLM Applications',
    'AI Agents',
    'RAG Pipeline',
    'JPMorgan Chase',
    'Kubernetes',
    'FastAPI',
    'San Francisco',
  ],
  authors: [{ name: 'Venkata Sai Krishna Aditya Vatturi', url: SITE_URL }],
  creator: 'Venkata Sai Krishna Aditya Vatturi',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: 'Venkata Sai Krishna Aditya Vatturi',
    title: 'Venkata Sai Krishna Aditya Vatturi | Backend Engineer',
    description,
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Venkata Sai Krishna Aditya Vatturi | Backend Engineer Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Venkata Sai Krishna Aditya Vatturi | Backend Engineer',
    description,
    images: ['/opengraph-image'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: SITE_URL,
  },
  icons: {
    icon: [
      { url: '/favicons/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicons/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicons/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/favicons/favicon.ico', sizes: 'any' },
    ],
    apple: [
      { url: '/favicons/apple-touch-icon.png' },
      { url: '/favicons/apple-touch-icon-180x180.png', sizes: '180x180', type: 'image/png' },
    ],
    other: [
      { rel: 'icon', url: '/favicons/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
      { rel: 'icon', url: '/favicons/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
  },
  manifest: '/favicons/manifest.webmanifest',
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${baloo.variable} ${dancing.variable} h-full antialiased`}
    >
      <body suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable} ${baloo.variable} ${dancing.variable} h-full antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'Venkata Sai Krishna Venkata Sai Krishna Aditya Vatturi',
              url: SITE_URL,
              email: 'vvskad1@gmail.com',
              jobTitle: 'Backend Engineer',
              sameAs: [
                'https://github.com/vvskad1',
                'https://www.linkedin.com/in/vvs-krishna-aditya-2002vvsk',
              ],
            }),
          }}
        />
        <Cursor />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
