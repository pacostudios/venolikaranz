import Link from 'next/link';
import styles from './CTABanner.module.css';

export default function CTABanner() {
  return (
    <section className={styles.banner}>
      <div className={styles.glow} />
      <div className={styles.container}>
        <div className={styles.iconWrap}>
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <polygon points="20,2 8,18 17,18 12,30 26,14 17,14" fill="#ffffff"/>
          </svg>
        </div>
        <div className={styles.text}>
          <h2 className={styles.heading}>Ready to Reduce Your Electricity Bills?</h2>
          <p className={styles.sub}>Switch to solar and save up to 90% on your electricity costs. Get a free site visit and customised proposal today.</p>
        </div>
        <Link href="/get-quote" className={styles.btn}>
          Get Free Consultation
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M4 9h10M10 5l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </Link>
      </div>
    </section>
  );
}
