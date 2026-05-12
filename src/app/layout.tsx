import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { seo, siteUrl } from '@/lib/seo';
import { SEOJsonLd } from '@/components/seo/SEOJsonLd';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: seo.title,
  description: seo.description,
  keywords: seo.keywords,
  alternates: { canonical: '/' },
  robots: { index: true, follow: true },
  openGraph: { title: seo.title, description: seo.description, url: siteUrl, siteName: 'Caminhos da Eternidade', type: 'website' },
  twitter: { card: 'summary_large_image', title: seo.title, description: seo.description }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="pt-BR"><body><Header /><SEOJsonLd />{children}<Footer /></body></html>;
}
