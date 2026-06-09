import Link from 'next/link';
import Image from 'next/image';
import styles from './Footer.module.css';

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Contact', href: '/contact' },
];

const services = [
  { label: 'Solar Power Solutions', href: '/solar-solutions' },
  { label: 'Electrical Distribution', href: '/electrical-solutions' },
  { label: 'Panel Board Manufacturing', href: '/electrical-solutions' },
  { label: 'Electrical Contracting', href: '/electrical-solutions' },
  { label: 'After Sales Support', href: '/contact' },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <Link href="/" className={styles.logo}>
              <Image
                src="/logo_venolikaranz.webp"
                alt="Venolikkaran Traders"
                width={40}
                height={40}
                className={styles.logoImg}
              />
              <div className={styles.logoText}>
                <span className={styles.logoMain}>VENOLIKKARAN</span>
                <span className={styles.logoSub}>TRADERS</span>
              </div>
            </Link>
            <p className={styles.desc}>
              Kerala&apos;s trusted solar and electrical solutions provider. Delivering quality, reliability, and savings since 2019.
            </p>
            <div className={styles.contact}>
              <a href="tel:+919876543210" className={styles.contactItem}>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2.5 2h2.5l1.25 3.125-1.5.938c.875 1.75 2.187 3.062 3.937 3.937l.938-1.5L13 9.5V12c0 .553-.448 1-1 1C5.596 13 1 8.404 1 3c0-.552.448-1 1-1z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>
                +91 98765 43210
              </a>
              <a href="mailto:info@venolikkaran.com" className={styles.contactItem}>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><rect x="1" y="3" width="12" height="8" rx="1" stroke="currentColor" strokeWidth="1.2"/><path d="M1 4l6 4 6-4" stroke="currentColor" strokeWidth="1.2"/></svg>
                info@venolikkaran.com
              </a>
            </div>
          </div>

          <div className={styles.col}>
            <h4 className={styles.colTitle}>Quick Links</h4>
            <ul className={styles.colList}>
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={styles.colLink}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.col}>
            <h4 className={styles.colTitle}>Our Services</h4>
            <ul className={styles.colList}>
              {services.map((s) => (
                <li key={s.label}>
                  <Link href={s.href} className={styles.colLink}>{s.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.col}>
            <h4 className={styles.colTitle}>Visit Us</h4>
            <address className={styles.address}>
              <p>Venolikkaran Traders</p>
              <p>Main Road, Palakkad</p>
              <p>Kerala – 678001</p>
            </address>
            <p className={styles.hours}>Mon–Sat: 9:00 AM – 6:00 PM</p>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copy}>© {new Date().getFullYear()} Venolikkaran Traders. All rights reserved.</p>
          <p className={styles.copy}>KSEB Approved Contractor &nbsp;·&nbsp; ISO Certified</p>
        </div>
      </div>
    </footer>
  );
}
