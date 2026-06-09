import Image from 'next/image';
import Link from 'next/link';
import { Metadata } from 'next';
import CTABanner from '@/components/CTABanner';
import Footer from '@/components/Footer';
import shared from '@/styles/inner-page.module.css';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Electrical Solutions – Venolikkaran Traders',
  description: 'Complete electrical infrastructure solutions — panel boards, CT transformers, cables, HT/LT systems and contracting.',
};

const services = [
  { title: 'Panel Board Manufacturing', desc: 'Custom-built LT panels, MCC panels, PCC panels and distribution boards to IS standards.', icon: '⚡' },
  { title: 'CT Transformers with Testing', desc: 'Supply and testing of current transformers for industrial and commercial metering.', icon: '🔁' },
  { title: 'KSEB Tested Meters', desc: 'Supply and installation of KSEB-approved energy meters for LT and HT connections.', icon: '📟' },
  { title: 'AC, DC & UG Cables', desc: 'Complete cabling solutions — overhead, underground, armoured and flexible cables.', icon: '🔌' },
  { title: 'HT / LT Systems', desc: 'Design, supply and erection of HT/LT switchgear, transformers and substation equipment.', icon: '🏗️' },
  { title: 'Electrical Contracting', desc: 'End-to-end electrical project execution — wiring, testing, commissioning and certification.', icon: '🛠️' },
  { title: 'Solar Inverters & Accessories', desc: 'Supply of on-grid, off-grid and hybrid inverters from leading brands with warranty support.', icon: '☀️' },
  { title: 'After Sales Support', desc: 'Prompt on-site service, AMC contracts and spare parts supply for all installed systems.', icon: '🎯' },
];

const whyUs = [
  { title: 'KSEB Approved', desc: 'All our electrical works are executed by KSEB-licensed contractors with proper certification.' },
  { title: 'Quality Materials', desc: 'We source only branded, IS-marked materials — no compromise on safety or durability.' },
  { title: 'On-Time Delivery', desc: 'Strict project timelines with dedicated site supervisors on every installation job.' },
  { title: '5+ Years Experience', desc: 'Hundreds of successful electrical projects across residential, commercial and industrial sectors.' },
];

export default function ElectricalSolutions() {
  return (
    <main>
      <section className={shared.hero}>
        <Image src="/venolikkaranz_landing.webp" alt="Electrical solutions" fill className={shared.heroBg} priority sizes="100vw" />
        <div className={shared.heroOverlay} />
        <div className={shared.heroContent}>
          <p className={shared.label}>ELECTRICAL SOLUTIONS</p>
          <h1 className={shared.heroHeading}>Complete Electrical<br />Infrastructure Solutions</h1>
          <p className={shared.heroSub}>Panel boards, transformers, cables, HT/LT systems and full electrical contracting across Kerala.</p>
          <div className={shared.heroCtas}>
            <Link href="/get-quote" className={shared.btnRed}>Get Free Quote</Link>
            <Link href="/contact" className={shared.btnOutline}>Talk to an Expert</Link>
          </div>
        </div>
      </section>

      <section className={shared.section}>
        <div className={shared.container}>
          <p className={shared.sectionLabel}>OUR SERVICES</p>
          <h2 className={shared.sectionHeading}>Everything Electrical, Under One Roof</h2>
          <div className={styles.servicesGrid}>
            {services.map((s) => (
              <div key={s.title} className={styles.serviceCard}>
                <div className={styles.serviceIcon}>{s.icon}</div>
                <h3 className={styles.serviceTitle}>{s.title}</h3>
                <p className={styles.serviceDesc}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={shared.darkSection}>
        <div className={shared.container}>
          <div className={styles.whyRow}>
            <div className={styles.whyLeft}>
              <p className={shared.sectionLabelLight}>WHY CHOOSE US</p>
              <h2 className={shared.sectionHeadingLight}>Trusted by 1000+<br />Customers Across Kerala</h2>
              <p className={styles.whyBody}>With over five years of hands-on experience and a team of certified electricians, Venolikkaran Traders delivers electrical projects that are safe, reliable and built to last.</p>
              <Link href="/get-quote" className={shared.btnRed}>Request a Quote</Link>
            </div>
            <div className={styles.whyRight}>
              {whyUs.map((w) => (
                <div key={w.title} className={styles.whyCard}>
                  <div className={styles.whyDot} />
                  <div>
                    <h3 className={styles.whyTitle}>{w.title}</h3>
                    <p className={styles.whyDesc}>{w.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
      <Footer />
    </main>
  );
}
