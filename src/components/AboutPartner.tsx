import Link from 'next/link';
import styles from './AboutPartner.module.css';

const cards = [
  {
    title: 'Our Mission',
    text: 'To deliver innovative, reliable, and affordable solar and electrical solutions that empower homes and businesses across Kerala.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><circle cx="14" cy="14" r="10" stroke="#E31E24" strokeWidth="2"/><path d="M14 8v6l4 4" stroke="#E31E24" strokeWidth="2" strokeLinecap="round"/></svg>
    ),
  },
  {
    title: 'Our Vision',
    text: 'To be Kerala\'s most trusted name in clean energy — making solar power accessible to every household and industry.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><circle cx="14" cy="14" r="5" stroke="#E31E24" strokeWidth="2"/><path d="M2 14h3M23 14h3M14 2v3M14 23v3M5.64 5.64l2.12 2.12M20.24 20.24l2.12 2.12M5.64 22.36l2.12-2.12M20.24 7.76l2.12-2.12" stroke="#E31E24" strokeWidth="2" strokeLinecap="round"/></svg>
    ),
  },
  {
    title: 'Our Values',
    text: 'Integrity in every project, safety above all else, quality without compromise, and service that keeps customers for life.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><path d="M14 3l2.8 8.6H25l-7 5.1 2.7 8.3L14 20l-6.7 5 2.7-8.3L3 11.6h8.2z" stroke="#E31E24" strokeWidth="2" strokeLinejoin="round"/></svg>
    ),
  },
  {
    title: 'Our Strength',
    text: 'A highly experienced team, KSEB-approved processes, end-to-end project capability, and 5+ years of on-ground expertise.',
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><polygon points="16,2 6,16 13,16 10,26 22,12 15,12" fill="#E31E24"/></svg>
    ),
  },
];

export default function AboutPartner() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.left}>
          <p className={styles.label}>WHY CHOOSE US</p>
          <h2 className={styles.heading}>Your Trusted Partner in Solar &amp; Electrical Solutions</h2>
          <p className={styles.body}>
            Based in Palakkad, Kerala, Venolikkaran Traders has built a strong reputation for delivering quality, promptness and dedication to solar energy and electrical infrastructure projects.
          </p>
          <p className={styles.body}>
            Our team of experienced professionals ensures that every project is executed with precision, on time, and within the highest standards.
          </p>
          <Link href="/get-quote" className={styles.btn}>
            Get Free Quote
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </Link>
        </div>

        <div className={styles.right}>
          <div className={styles.grid}>
            {cards.map((c) => (
              <div key={c.title} className={styles.card}>
                <div className={styles.cardIcon}>{c.icon}</div>
                <h3 className={styles.cardTitle}>{c.title}</h3>
                <p className={styles.cardText}>{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
