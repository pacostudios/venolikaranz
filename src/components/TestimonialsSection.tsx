'use client';

import { useState } from 'react';
import styles from './TestimonialsSection.module.css';

const testimonials = [
  {
    name: 'Rajesh Kumar',
    location: 'Palakkad',
    rating: 5,
    text: 'Very professional team and quality installations. Our electricity bill has reduced by nearly 90%. Highly recommend Venolikkaran Traders for solar installations.',
  },
  {
    name: 'Priya Menon',
    location: 'Thrissur',
    text: 'Excellent service and on-time delivery. They gave the best solution for our factory needs. The panel boards are top quality and the team is very knowledgeable.',
    rating: 5,
  },
  {
    name: 'Arun Nair',
    location: 'Ernakulam',
    text: 'Outstanding customer support and excellent pricing. Highly recommend for all electrical and solar needs. After sales service is prompt and efficient.',
    rating: 5,
  },
  {
    name: 'Suresh Pillai',
    location: 'Kozhikode',
    text: 'Got our commercial solar plant installed on time and within budget. The KSEB approval process was handled smoothly. Great experience overall.',
    rating: 5,
  },
  {
    name: 'Deepa Thomas',
    location: 'Kochi',
    text: 'Best decision to go solar with Venolikkaran Traders. Professional team, clean installation, and the savings calculator was spot on with actual savings.',
    rating: 5,
  },
];

const Stars = ({ count }: { count: number }) => (
  <div className={styles.stars}>
    {Array.from({ length: 5 }).map((_, i) => (
      <svg key={i} width="16" height="16" viewBox="0 0 16 16" fill={i < count ? '#F59E0B' : '#2d3748'}>
        <path d="M8 1l1.854 3.756L14 5.528l-3 2.924.708 4.13L8 10.583l-3.708 1.999L5 8.452 2 5.528l4.146-.772z"/>
      </svg>
    ))}
  </div>
);

const VISIBLE = 3;

export default function TestimonialsSection() {
  const [start, setStart] = useState(0);

  const prev = () => setStart((s) => Math.max(0, s - 1));
  const next = () => setStart((s) => Math.min(testimonials.length - VISIBLE, s + 1));

  const visible = testimonials.slice(start, start + VISIBLE);

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <p className={styles.label}>WHAT OUR CUSTOMERS SAY</p>
        <div className={styles.headerRow}>
          <h2 className={styles.heading}>Customer Reviews</h2>
          <div className={styles.controls}>
            <button className={styles.arrow} onClick={prev} disabled={start === 0} aria-label="Previous">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M12 15l-5-5 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </button>
            <button className={styles.arrow} onClick={next} disabled={start >= testimonials.length - VISIBLE} aria-label="Next">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M8 5l5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </button>
          </div>
        </div>

        <div className={styles.grid}>
          {visible.map((t) => (
            <div key={t.name} className={styles.card}>
              <svg className={styles.quoteIcon} width="32" height="24" viewBox="0 0 32 24" fill="none">
                <path d="M0 24V14.4C0 6.4 4.267 1.333 12.8 0l1.6 2.4C10.133 3.467 7.733 6.133 7.2 10.4H13V24H0zm18 0V14.4C18 6.4 22.267 1.333 30.8 0l1.6 2.4C28.133 3.467 25.733 6.133 25.2 10.4H31V24H18z" fill="#E31E24" opacity="0.15"/>
              </svg>
              <Stars count={t.rating} />
              <p className={styles.text}>{t.text}</p>
              <div className={styles.author}>
                <div className={styles.avatar}>
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className={styles.name}>{t.name}</p>
                  <p className={styles.location}>{t.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.dots}>
          {Array.from({ length: testimonials.length - VISIBLE + 1 }).map((_, i) => (
            <button
              key={i}
              className={`${styles.dot} ${i === start ? styles.dotActive : ''}`}
              onClick={() => setStart(i)}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
