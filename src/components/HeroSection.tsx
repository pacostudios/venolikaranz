import Link from 'next/link';
import Image from 'next/image';
import styles from './HeroSection.module.css';

const stats = [
  {
    value: '500+',
    label: 'Installations Completed',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="10" width="20" height="14" rx="2" stroke="#E31E24" strokeWidth="1.8"/><path d="M9 10V7a5 5 0 0 1 10 0v3" stroke="#E31E24" strokeWidth="1.8" strokeLinecap="round"/><circle cx="14" cy="17" r="2" fill="#E31E24"/></svg>
    ),
  },
  {
    value: '10MW+',
    label: 'Solar Capacity Installed',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><circle cx="14" cy="14" r="5" stroke="#E31E24" strokeWidth="1.8"/><path d="M14 4v2M14 22v2M4 14h2M22 14h2M6.93 6.93l1.41 1.41M19.66 19.66l1.41 1.41M6.93 21.07l1.41-1.41M19.66 8.34l1.41-1.41" stroke="#E31E24" strokeWidth="1.8" strokeLinecap="round"/></svg>
    ),
  },
  {
    value: '1000+',
    label: 'Happy Customers',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><circle cx="14" cy="10" r="4" stroke="#E31E24" strokeWidth="1.8"/><path d="M6 23c0-4.418 3.582-8 8-8s8 3.582 8 8" stroke="#E31E24" strokeWidth="1.8" strokeLinecap="round"/></svg>
    ),
  },
  {
    value: '5+',
    label: 'Years of Industry Experience',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><circle cx="14" cy="14" r="10" stroke="#E31E24" strokeWidth="1.8"/><path d="M14 8v6l4 4" stroke="#E31E24" strokeWidth="1.8" strokeLinecap="round"/></svg>
    ),
  },
];

export default function HeroSection() {
  return (
    <section className={styles.hero}>
      <Image
        src="/venolikkaranz_landing.webp"
        alt="Solar panels, inverter and electrical equipment at sunset"
        fill
        className={styles.bgImage}
        priority
        sizes="100vw"
      />
      <div className={styles.overlay} />

      <div className={styles.container}>
        <div className={styles.content}>
          <p className={styles.tagline}>POWERING KERALA&apos;S FUTURE</p>
          <h1 className={styles.heading}>
            Smart Solar &amp;<br />Electrical Solutions
          </h1>
          <p className={styles.subtext}>
            From solar power plants to electrical distribution – complete energy
            solutions for homes, businesses and industries.
          </p>
          <div className={styles.ctas}>
            <Link href="/get-quote" className={styles.btnPrimary}>
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M9 2l1.5 4.5H15l-3.75 2.75L12.75 14 9 11.25 5.25 14l1.5-4.75L3 6.5h4.5z" fill="currentColor"/></svg>
              Get Free Consultation
            </Link>
            <a href="tel:+919876543210" className={styles.btnSecondary}>
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3.5 3h3l1.5 3.75-1.875 1.125C6.875 9.625 8.375 11.125 10.125 11.875L11.25 10l3.75 1.5V15C15 15.828 14.328 16.5 13.5 16.5 7.425 16.5 2.5 11.575 2.5 5.5 2.5 4.672 3.172 4 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
              Call Now
            </a>
          </div>
          <div className={styles.badges}>
            <span className={styles.badge}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 1l1.5 4H13L9.5 7.5 11 12 7 9.5 3 12l1.5-4.5L1 5h4.5z" fill="#F59E0B"/></svg>
              Premium Quality
            </span>
            <span className={styles.badge}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 1l1.5 4H13L9.5 7.5 11 12 7 9.5 3 12l1.5-4.5L1 5h4.5z" fill="#F59E0B"/></svg>
              KSEB Approved
            </span>
            <span className={styles.badge}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 1l1.5 4H13L9.5 7.5 11 12 7 9.5 3 12l1.5-4.5L1 5h4.5z" fill="#F59E0B"/></svg>
              Expert Support
            </span>
          </div>
        </div>
      </div>

      <div className={styles.statsBar}>
        {stats.map((s) => (
          <div key={s.value} className={styles.statItem}>
            <div className={styles.statIcon}>{s.icon}</div>
            <div className={styles.statText}>
              <span className={styles.statValue}>{s.value}</span>
              <span className={styles.statLabel}>{s.label}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
