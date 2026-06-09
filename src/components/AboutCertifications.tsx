import Link from 'next/link';
import styles from './AboutCertifications.module.css';

const certs = [
  { name: 'KSEB', sub: 'Approved Contractor' },
  { name: 'ISO', sub: '9001:2015 Certified' },
  { name: 'MNRE', sub: 'Empanelled Vendor' },
  { name: 'ANERT', sub: 'Registered Installer' },
];

export default function AboutCertifications() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.left}>
          <p className={styles.label}>CREDENTIALS</p>
          <h2 className={styles.heading}>Certified. Approved. Trusted.</h2>
          <p className={styles.sub}>
            Every project we deliver meets the highest regulatory and safety standards — backed by official certifications and government approvals.
          </p>
          <div className={styles.certGrid}>
            {certs.map((c) => (
              <div key={c.name} className={styles.certCard}>
                <span className={styles.certName}>{c.name}</span>
                <span className={styles.certSub}>{c.sub}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.right}>
          <div className={styles.helpCard}>
            <div className={styles.helpIcon}>
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none"><path d="M6 6h6l3 7-3.5 2.5c1.5 3 3 4.5 6 6L20 18l7 3v6c0 1.1-.9 2-2 2C10.4 29 3 21.6 3 12.5 3 8.4 4.3 7 6 6z" stroke="#ffffff" strokeWidth="2" strokeLinecap="round"/></svg>
            </div>
            <h3 className={styles.helpTitle}>Need Help?</h3>
            <p className={styles.helpText}>
              Talk to our experts for a free consultation on solar or electrical solutions for your home or business.
            </p>
            <a href="tel:+919876543210" className={styles.helpPhone}>
              +91 98765 43210
            </a>
            <Link href="/contact" className={styles.helpBtn}>
              Contact Us
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
