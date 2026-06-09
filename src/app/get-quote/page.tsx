import Image from 'next/image';
import { Metadata } from 'next';
import CTABanner from '@/components/CTABanner';
import Footer from '@/components/Footer';
import QuoteContent from './QuoteContent';
import shared from '@/styles/inner-page.module.css';

export const metadata: Metadata = {
  title: 'Get a Free Quote – Venolikkaran Traders',
  description: 'Request a free customised quote for solar or electrical projects. We respond within 24 hours.',
};

export default function GetQuote() {
  return (
    <main>
      <section className={shared.hero}>
        <Image src="/venolikkaranz_landing.webp" alt="Get a free quote" fill className={shared.heroBg} priority sizes="100vw" />
        <div className={shared.heroOverlay} />
        <div className={shared.heroContent}>
          <p className={shared.label}>FREE QUOTE</p>
          <h1 className={shared.heroHeading}>Get Your Free<br />Custom Quote</h1>
          <p className={shared.heroSub}>Tell us about your project and we&apos;ll send a detailed proposal within 24 hours — no obligations.</p>
        </div>
      </section>
      <QuoteContent />
      <CTABanner />
      <Footer />
    </main>
  );
}
