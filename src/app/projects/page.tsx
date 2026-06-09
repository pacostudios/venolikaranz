import Image from 'next/image';
import { Metadata } from 'next';
import CTABanner from '@/components/CTABanner';
import Footer from '@/components/Footer';
import ProjectsGrid from './ProjectsGrid';
import shared from '@/styles/inner-page.module.css';

export const metadata: Metadata = {
  title: 'Projects – Venolikkaran Traders',
  description: '500+ solar and electrical projects completed across Kerala — residential, commercial and industrial.',
};

export default function Projects() {
  return (
    <main>
      <section className={shared.hero}>
        <Image src="/venolikkaranz_landing.webp" alt="Projects across Kerala" fill className={shared.heroBg} priority sizes="100vw" />
        <div className={shared.heroOverlay} />
        <div className={shared.heroContent}>
          <p className={shared.label}>OUR PROJECTS</p>
          <h1 className={shared.heroHeading}>Powering Projects<br />Across Kerala</h1>
          <p className={shared.heroSub}>500+ installations completed — from residential rooftops to industrial power plants.</p>
        </div>
      </section>
      <ProjectsGrid />
      <CTABanner />
      <Footer />
    </main>
  );
}
