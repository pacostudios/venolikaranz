import AboutHero from '@/components/AboutHero';
import AboutPartner from '@/components/AboutPartner';
import AboutTimeline from '@/components/AboutTimeline';
import AboutCertifications from '@/components/AboutCertifications';
import CTABanner from '@/components/CTABanner';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'About Us – Venolikkaran Traders',
  description: 'Learn about Venolikkaran Traders — Kerala\'s trusted solar and electrical solutions provider since 2019.',
};

export default function About() {
  return (
    <main>
      <AboutHero />
      <AboutPartner />
      <AboutTimeline />
      <AboutCertifications />
      <CTABanner />
      <Footer />
    </main>
  );
}
