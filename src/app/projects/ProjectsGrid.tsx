'use client';

import { useState } from 'react';
import Link from 'next/link';
import shared from '@/styles/inner-page.module.css';
import styles from './page.module.css';

const filters = ['All', 'Industrial', 'Residential', 'Commercial', 'Electrical'];

const projects = [
  { title: 'Industrial Solar Plant', location: 'Palakkad', capacity: '500 KW', category: 'Industrial', gradient: 'linear-gradient(135deg,#1a2a1a,#0f2010,#1a1a0a)', accent: '#F59E0B' },
  { title: 'Residential Installation', location: 'Thrissur', capacity: '10 KW', category: 'Residential', gradient: 'linear-gradient(135deg,#1a1a2e,#16213e,#0f3460)', accent: '#3b82f6' },
  { title: 'Commercial Solar Project', location: 'Kozhikode', capacity: '100 KW', category: 'Commercial', gradient: 'linear-gradient(135deg,#1e1a2e,#2d1b69,#11001c)', accent: '#a78bfa' },
  { title: 'Industrial Electrical Setup', location: 'Ernakulam', capacity: 'HT Panel', category: 'Electrical', gradient: 'linear-gradient(135deg,#2a1a1a,#3d0000,#1a0a0a)', accent: '#E31E24' },
  { title: 'Hospital Solar Plant', location: 'Malappuram', capacity: '75 KW', category: 'Commercial', gradient: 'linear-gradient(135deg,#0a1a2a,#0d3358,#071020)', accent: '#F59E0B' },
  { title: 'Factory Rooftop Solar', location: 'Coimbatore', capacity: '250 KW', category: 'Industrial', gradient: 'linear-gradient(135deg,#1a2a1a,#163216,#0d200d)', accent: '#10b981' },
  { title: 'Apartment Complex Solar', location: 'Kochi', capacity: '50 KW', category: 'Residential', gradient: 'linear-gradient(135deg,#1e1a0a,#2d2000,#1a1200)', accent: '#F59E0B' },
  { title: 'LT Panel Installation', location: 'Palakkad', capacity: '400A Panel', category: 'Electrical', gradient: 'linear-gradient(135deg,#1a0a1a,#2d0040,#0d0015)', accent: '#a78bfa' },
  { title: 'School Solar Project', location: 'Kannur', capacity: '25 KW', category: 'Commercial', gradient: 'linear-gradient(135deg,#0a1a1a,#0d3232,#071818)', accent: '#10b981' },
  { title: 'Villa Rooftop Solar', location: 'Calicut', capacity: '8 KW', category: 'Residential', gradient: 'linear-gradient(135deg,#1a1a2e,#1a2a3e,#0f1828)', accent: '#3b82f6' },
  { title: 'Warehouse Electrical', location: 'Thrissur', capacity: 'MCC Panel', category: 'Electrical', gradient: 'linear-gradient(135deg,#2a1a0a,#3d2000,#1a1005)', accent: '#F59E0B' },
  { title: 'Textile Mill Solar', location: 'Palakkad', capacity: '400 KW', category: 'Industrial', gradient: 'linear-gradient(135deg,#1a1a1a,#2a2a2a,#111)', accent: '#E31E24' },
];

export default function ProjectsGrid() {
  const [active, setActive] = useState('All');
  const filtered = active === 'All' ? projects : projects.filter(p => p.category === active);

  return (
    <section className={shared.section}>
      <div className={shared.container}>
        <div className={styles.filters}>
          {filters.map(f => (
            <button key={f} type="button" className={`${styles.filterBtn} ${active === f ? styles.filterActive : ''}`} onClick={() => setActive(f)}>{f}</button>
          ))}
        </div>

        <div className={styles.grid}>
          {filtered.map(p => (
            <div key={p.title + p.location} className={styles.card} style={{ background: p.gradient }}>
              <div className={styles.cardOverlay} />
              <div className={styles.cardInner}>
                <span className={styles.tag} style={{ color: p.accent, borderColor: p.accent }}>{p.capacity}</span>
                <div className={styles.cardBottom}>
                  <h3 className={styles.cardTitle}>{p.title}</h3>
                  <p className={styles.cardLocation}>
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M6 1a3.5 3.5 0 0 1 3.5 3.5C9.5 7.5 6 11 6 11S2.5 7.5 2.5 4.5A3.5 3.5 0 0 1 6 1z" stroke="currentColor" strokeWidth="1.2"/><circle cx="6" cy="4.5" r="1" fill="currentColor"/></svg>
                    {p.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.cta}>
          <Link href="/get-quote" className={shared.btnRed}>Start Your Project</Link>
        </div>
      </div>
    </section>
  );
}
