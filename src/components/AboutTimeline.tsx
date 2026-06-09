import styles from './AboutTimeline.module.css';

const milestones = [
  {
    step: '01',
    title: 'Our Beginning',
    text: 'Founded in Palakkad with a vision to provide quality electrical contracting and supply services to local homes and businesses.',
  },
  {
    step: '02',
    title: 'Expanding Solutions',
    text: 'Grew our portfolio to include panel board manufacturing, CT transformers, and KSEB-tested metering solutions.',
  },
  {
    step: '03',
    title: 'Solar Energy Expansion',
    text: 'Entered the solar energy sector — designing and installing rooftop and ground-mount solar power plants across Kerala.',
  },
  {
    step: '04',
    title: 'Strengthening Capabilities',
    text: 'Achieved KSEB approvals, added HT/LT distribution infrastructure expertise, and scaled to industrial-grade projects.',
  },
  {
    step: '05',
    title: 'Today & Beyond',
    text: 'Serving 1000+ customers across Kerala with 10MW+ solar capacity installed and growing — committed to a greener future.',
  },
];

export default function AboutTimeline() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <p className={styles.label}>OUR JOURNEY</p>
          <h2 className={styles.heading}>Built on Trust. Driven by Excellence.</h2>
        </div>

        <div className={styles.track}>
          {milestones.map((m, i) => (
            <div key={m.step} className={styles.item}>
              <div className={styles.stepCol}>
                <div className={styles.stepDot}>
                  <span className={styles.stepNum}>{m.step}</span>
                </div>
                {i < milestones.length - 1 && <div className={styles.stepLine} />}
              </div>
              <div className={styles.content}>
                <h3 className={styles.itemTitle}>{m.title}</h3>
                <p className={styles.itemText}>{m.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
