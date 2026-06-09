import Image from 'next/image';
import styles from './AboutHero.module.css';

export default function AboutHero() {
  return (
    <section className={styles.hero}>
      <Image
        src="/venolikkaranz_landing.webp"
        alt="Venolikkaran Traders building"
        fill
        className={styles.bgImage}
        priority
      />
      <div className={styles.overlay} />
      <div className={styles.container}>
        <p className={styles.label}>ABOUT US</p>
        <h1 className={styles.heading}>
          Powering a Better Tomorrow<br />
          with <span className={styles.highlight}>Smart Solutions.</span>
        </h1>
        <div className={styles.badges}>
          <span className={styles.badge}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 1l1.5 4H14l-3.5 2.5 1.5 4.5L8 9.5 4 12l1.5-4.5L2 5h4.5z" fill="#F59E0B"/></svg>
            KSEB Approved
          </span>
          <span className={styles.badge}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 1l1.5 4H14l-3.5 2.5 1.5 4.5L8 9.5 4 12l1.5-4.5L2 5h4.5z" fill="#F59E0B"/></svg>
            Premium Quality
          </span>
          <span className={styles.badge}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 1l1.5 4H14l-3.5 2.5 1.5 4.5L8 9.5 4 12l1.5-4.5L2 5h4.5z" fill="#F59E0B"/></svg>
            Expert Support
          </span>
        </div>
      </div>
    </section>
  );
}
