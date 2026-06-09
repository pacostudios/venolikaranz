import Link from 'next/link';
import styles from './ProjectsSection.module.css';

const projects = [
  {
    title: 'Industrial Solar Plant',
    location: 'Palakkad',
    capacity: '500 KW',
    gradient: 'linear-gradient(135deg, #1a2a1a 0%, #0f2010 50%, #1a1a0a 100%)',
    accentColor: '#F59E0B',
  },
  {
    title: 'Residential Installation',
    location: 'Thrissur',
    capacity: '10 KW',
    gradient: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
    accentColor: '#3b82f6',
  },
  {
    title: 'Commercial Project',
    location: 'Kozhikode',
    capacity: '100 KW',
    gradient: 'linear-gradient(135deg, #1e1a2e 0%, #2d1b69 50%, #11001c 100%)',
    accentColor: '#a78bfa',
  },
  {
    title: 'Industrial Electrical Setup',
    location: 'Ernakulam',
    capacity: 'HT Panel',
    gradient: 'linear-gradient(135deg, #2a1a1a 0%, #3d0000 50%, #1a0a0a 100%)',
    accentColor: '#E31E24',
  },
];

export default function ProjectsSection() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div>
            <p className={styles.label}>OUR PROJECTS</p>
            <h2 className={styles.heading}>Powering Projects Across Kerala</h2>
          </div>
          <Link href="/projects" className={styles.viewAll}>
            View All Projects
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </Link>
        </div>

        <div className={styles.grid}>
          {projects.map((p) => (
            <div key={p.title} className={styles.card} style={{ background: p.gradient }}>
              <div className={styles.cardOverlay} />
              <div className={styles.cardInner}>
                <div className={styles.capacityTag} style={{ borderColor: p.accentColor, color: p.accentColor }}>
                  {p.capacity}
                </div>
                <div className={styles.cardBottom}>
                  <h3 className={styles.cardTitle}>{p.title}</h3>
                  <p className={styles.cardLocation}>
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M6 1a3.5 3.5 0 0 1 3.5 3.5C9.5 7.5 6 11 6 11S2.5 7.5 2.5 4.5A3.5 3.5 0 0 1 6 1z" stroke="currentColor" strokeWidth="1.2"/><circle cx="6" cy="4.5" r="1" fill="currentColor"/></svg>
                    {p.location}
                  </p>
                </div>
              </div>
              {/* Decorative solar grid pattern */}
              <div className={styles.gridPattern}>
                {Array.from({ length: 9 }).map((_, i) => (
                  <div key={i} className={styles.gridDot} style={{ borderColor: p.accentColor }} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
