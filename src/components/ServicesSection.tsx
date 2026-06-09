import Link from 'next/link';
import Image from 'next/image';
import styles from './ServicesSection.module.css';

const services = [
  {
    title: 'Solar Power Solutions',
    description: 'End-to-end solar power plant design, supply, and installation for homes, businesses, and industries.',
    href: '/solar-solutions',
    accent: '#F59E0B',
    image: '/venolikkaranz_landing.webp',
  },
  {
    title: 'Electrical Distribution',
    description: 'Supply and installation of HT/LT switchgear, transformers, and complete distribution systems.',
    href: '/electrical-solutions',
    accent: '#E31E24',
    image: '/venolikkaranz_landing.webp',
  },
  {
    title: 'Panel Board Manufacturing',
    description: 'Custom-built LT panels, MCC panels, and distribution boards designed for reliability and safety.',
    href: '/electrical-solutions',
    accent: '#3b82f6',
    image: '/venolikkaranz_landing.webp',
  },
  {
    title: 'Electrical Contracting',
    description: 'Complete electrical project execution from wiring and cabling to testing and commissioning.',
    href: '/electrical-solutions',
    accent: '#10b981',
    image: '/venolikkaranz_landing.webp',
  },
];

export default function ServicesSection() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <p className={styles.label}>OUR SERVICES</p>
          <h2 className={styles.heading}>Complete Energy &amp; Electrical Solutions</h2>
        </div>
        <div className={styles.grid}>
          {services.map((s) => (
            <Link key={s.title} href={s.href} className={styles.card}>
              <div className={styles.imageWrapper}>
                <Image
                  src={s.image}
                  alt={s.title}
                  fill
                  className={styles.cardImage}
                  sizes="(max-width: 600px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className={styles.imageOverlay} style={{ '--accent': s.accent } as React.CSSProperties} />
              </div>
              <div className={styles.cardBody}>
                <h3 className={styles.cardTitle}>{s.title}</h3>
                <p className={styles.cardDesc}>{s.description}</p>
                <div className={styles.cardArrow} style={{ background: s.accent }}>
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M4 9h10M10 5l4 4-4 4" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
