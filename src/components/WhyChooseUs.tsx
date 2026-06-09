'use client';

import SavingsCalculatorModal from './SavingsCalculatorModal';
import styles from './WhyChooseUs.module.css';

const services = [
  {
    title: 'Solar Power Plant Installation',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="6" stroke="#E31E24" strokeWidth="2"/><path d="M16 4v3M16 25v3M4 16h3M25 16h3M7.76 7.76l2.12 2.12M22.12 22.12l2.12 2.12M7.76 24.24l2.12-2.12M22.12 9.88l2.12-2.12" stroke="#E31E24" strokeWidth="2" strokeLinecap="round"/></svg>
    ),
  },
  {
    title: 'KSEB Tested Meters',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none"><rect x="6" y="6" width="20" height="20" rx="3" stroke="#E31E24" strokeWidth="2"/><path d="M10 22l3-5 3 3 3-5 3 4" stroke="#E31E24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><circle cx="16" cy="12" r="2" fill="#E31E24"/></svg>
    ),
  },
  {
    title: 'Panel Board Manufacturing',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none"><rect x="4" y="6" width="24" height="20" rx="2" stroke="#E31E24" strokeWidth="2"/><rect x="8" y="10" width="4" height="4" rx="1" stroke="#E31E24" strokeWidth="1.5"/><rect x="14" y="10" width="4" height="4" rx="1" stroke="#E31E24" strokeWidth="1.5"/><rect x="20" y="10" width="4" height="4" rx="1" stroke="#E31E24" strokeWidth="1.5"/><path d="M8 18h16" stroke="#E31E24" strokeWidth="1.5" strokeLinecap="round"/><path d="M8 21h10" stroke="#E31E24" strokeWidth="1.5" strokeLinecap="round"/></svg>
    ),
  },
  {
    title: 'Electrical Contracting',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none"><polygon points="18,4 8,18 16,18 13,28 24,14 16,14" fill="#E31E24"/></svg>
    ),
  },
  {
    title: 'CT Transformers with Testing',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none"><circle cx="12" cy="16" r="5" stroke="#E31E24" strokeWidth="2"/><circle cx="20" cy="16" r="5" stroke="#E31E24" strokeWidth="2"/><path d="M4 16h3M25 16h3" stroke="#E31E24" strokeWidth="2" strokeLinecap="round"/></svg>
    ),
  },
  {
    title: 'Solar Inverters & Accessories',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none"><rect x="5" y="10" width="22" height="12" rx="2" stroke="#E31E24" strokeWidth="2"/><path d="M9 16c1-2 2-3 3-2s2 4 3 2 2-4 3-2 2 2 3 2" stroke="#E31E24" strokeWidth="1.8" strokeLinecap="round"/></svg>
    ),
  },
  {
    title: 'AC, DC & UG Cables',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none"><path d="M4 12c4-6 8 6 12 0s8-6 12 0" stroke="#E31E24" strokeWidth="2" strokeLinecap="round"/><path d="M4 20c4-6 8 6 12 0s8-6 12 0" stroke="#E31E24" strokeWidth="2" strokeLinecap="round"/></svg>
    ),
  },
  {
    title: 'After Sales Support',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none"><circle cx="16" cy="11" r="5" stroke="#E31E24" strokeWidth="2"/><path d="M8 28c0-4.418 3.582-8 8-8s8 3.582 8 8" stroke="#E31E24" strokeWidth="2" strokeLinecap="round"/><path d="M24 8c1.5 1 2.5 2.5 2.5 4.5S25 16 23.5 17" stroke="#E31E24" strokeWidth="2" strokeLinecap="round"/></svg>
    ),
  },
];

export default function WhyChooseUs() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <p className={styles.label}>WHY CHOOSE US</p>
        <h2 className={styles.heading}>Your Trusted Energy Partner</h2>
        <div className={styles.grid}>
          {services.map((s) => (
            <div key={s.title} className={styles.serviceCard}>
              <div className={styles.serviceIcon}>{s.icon}</div>
              <p className={styles.serviceTitle}>{s.title}</p>
            </div>
          ))}
        </div>
        <SavingsCalculatorModal />
      </div>
    </section>
  );
}
