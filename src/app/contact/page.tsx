import Image from 'next/image';
import { Metadata } from 'next';
import CTABanner from '@/components/CTABanner';
import Footer from '@/components/Footer';
import ContactContent from './ContactContent';
import shared from '@/styles/inner-page.module.css';

export const metadata: Metadata = {
  title: 'Contact Us – Venolikkaran Traders',
  description: 'Get in touch with Venolikkaran Traders for solar and electrical solutions across Kerala. Call, email or visit us.',
};

export default function Contact() {
  return (
    <main>
      <section className={shared.hero}>
        <Image src="/venolikkaranz_landing.webp" alt="Contact us" fill className={shared.heroBg} priority sizes="100vw" />
        <div className={shared.heroOverlay} />
        <div className={shared.heroContent}>
          <p className={shared.label}>CONTACT US</p>
          <h1 className={shared.heroHeading}>Let&apos;s Work Together</h1>
          <p className={shared.heroSub}>Get in touch for a free consultation on any solar or electrical project — big or small.</p>
        </div>
      </section>
      <ContactContent />
      <CTABanner />
      <Footer />
    </main>
  );
}
