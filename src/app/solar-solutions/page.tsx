import Image from 'next/image';
import Link from 'next/link';
import { Metadata } from 'next';
import CTABanner from '@/components/CTABanner';
import Footer from '@/components/Footer';
import shared from '@/styles/inner-page.module.css';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Solar Solutions – Venolikkaran Traders',
  description: 'End-to-end solar power plant installation for homes, businesses and industries across Kerala.',
};

const offerings = [
  { title: 'Residential Solar', desc: 'Rooftop solar systems for homes — cut your electricity bill by up to 90% with KSEB net metering.', kw: '1 – 25 KW', accent: '#F59E0B' },
  { title: 'Commercial Solar', desc: 'Grid-tied solar plants for shops, offices and commercial complexes with fast ROI.', kw: '25 – 500 KW', accent: '#E31E24' },
  { title: 'Industrial Solar', desc: 'Large-scale ground-mount and rooftop plants for factories and industrial units.', kw: '500 KW+', accent: '#3b82f6' },
  { title: 'Solar Water Heaters', desc: 'Evacuated tube and flat plate collector systems for homes and hotels.', kw: 'ETC / FPC', accent: '#10b981' },
];

const steps = [
  { n: '01', title: 'Site Survey', desc: 'Engineers visit your site for roof assessment, shadow analysis and load evaluation.' },
  { n: '02', title: 'Custom Design', desc: 'Optimal system size, panel layout and inverter configuration tailored to your needs.' },
  { n: '03', title: 'Installation', desc: 'Certified technicians install panels, inverter, cabling, earthing and monitoring.' },
  { n: '04', title: 'Commissioning', desc: 'System testing, KSEB net metering application, and full handover with training.' },
];

const benefits = [
  { title: '90% Bill Reduction', desc: 'Most residential customers eliminate nearly all electricity costs within the first year.' },
  { title: '25-Year Warranty', desc: 'Tier-1 panels with 25-year performance warranty and 10-year product warranty.' },
  { title: 'KSEB Net Metering', desc: 'Sell excess power back to the grid and earn credits that offset remaining bills.' },
  { title: '3–5 Year Payback', desc: 'Systems pay for themselves in 3–5 years, then generate free power for 20+ years.' },
  { title: 'Zero Maintenance', desc: 'No moving parts — minimal maintenance required, maximum uptime guaranteed.' },
  { title: 'Green Credentials', desc: 'Reduce your carbon footprint and contribute to Kerala\'s clean energy goals.' },
];

export default function SolarSolutions() {
  return (
    <main>
      <section className={shared.hero}>
        <Image src="/venolikkaranz_landing.webp" alt="Solar solutions" fill className={shared.heroBg} priority sizes="100vw" />
        <div className={shared.heroOverlay} />
        <div className={shared.heroContent}>
          <p className={shared.label}>SOLAR SOLUTIONS</p>
          <h1 className={shared.heroHeading}>Clean Energy for a<br />Brighter Future</h1>
          <p className={shared.heroSub}>From 1 KW home systems to 1 MW industrial plants — complete solar power solutions across Kerala.</p>
          <div className={shared.heroCtas}>
            <Link href="/get-quote" className={shared.btnRed}>Get Free Quote</Link>
            <Link href="/contact" className={shared.btnOutline}>Talk to an Expert</Link>
          </div>
        </div>
      </section>

      <section className={shared.section}>
        <div className={shared.container}>
          <p className={shared.sectionLabel}>WHAT WE OFFER</p>
          <h2 className={shared.sectionHeading}>Solar Solutions for Every Scale</h2>
          <div className={styles.offerGrid}>
            {offerings.map((o) => (
              <div key={o.title} className={styles.offerCard}>
                <div className={styles.offerKw} style={{ color: o.accent, borderColor: o.accent }}>{o.kw}</div>
                <h3 className={styles.offerTitle}>{o.title}</h3>
                <p className={styles.offerDesc}>{o.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={shared.darkSection}>
        <div className={shared.container}>
          <p className={shared.sectionLabelLight}>HOW IT WORKS</p>
          <h2 className={shared.sectionHeadingLight}>Simple 4-Step Process</h2>
          <div className={styles.stepsRow}>
            {steps.map((s) => (
              <div key={s.n} className={styles.stepCard}>
                <div className={styles.stepNum}>{s.n}</div>
                <h3 className={styles.stepTitle}>{s.title}</h3>
                <p className={styles.stepDesc}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={shared.section}>
        <div className={shared.container}>
          <p className={shared.sectionLabel}>WHY GO SOLAR</p>
          <h2 className={shared.sectionHeading}>The Benefits of Solar Power</h2>
          <div className={styles.benefitsGrid}>
            {benefits.map((b) => (
              <div key={b.title} className={styles.benefitCard}>
                <div className={styles.benefitDot} />
                <h3 className={styles.benefitTitle}>{b.title}</h3>
                <p className={styles.benefitDesc}>{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
      <Footer />
    </main>
  );
}
