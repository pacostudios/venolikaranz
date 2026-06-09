import Image from 'next/image';
import { Metadata } from 'next';
import CTABanner from '@/components/CTABanner';
import Footer from '@/components/Footer';
import shared from '@/styles/inner-page.module.css';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Gallery – Venolikkaran Traders',
  description: 'Photo gallery of our solar and electrical projects across Kerala.',
};

const items = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  alt: `Project photo ${i + 1}`,
  span: [2, 5, 8].includes(i) ? 'wide' : [3, 9].includes(i) ? 'tall' : 'normal',
}));

export default function Gallery() {
  return (
    <main>
      <section className={shared.hero}>
        <Image src="/venolikkaranz_landing.webp" alt="Gallery" fill className={shared.heroBg} priority sizes="100vw" />
        <div className={shared.heroOverlay} />
        <div className={shared.heroContent}>
          <p className={shared.label}>GALLERY</p>
          <h1 className={shared.heroHeading}>Our Work in Pictures</h1>
          <p className={shared.heroSub}>A visual showcase of solar installations and electrical projects delivered across Kerala.</p>
        </div>
      </section>

      <section className={shared.section}>
        <div className={shared.container}>
          <p className={shared.sectionLabel}>PROJECT PHOTOS</p>
          <h2 className={shared.sectionHeading}>500+ Projects Completed</h2>
          <div className={styles.grid}>
            {items.map((item) => (
              <div key={item.id} className={`${styles.cell} ${styles[item.span as keyof typeof styles]}`}>
                <Image
                  src="/venolikkaranz_landing.webp"
                  alt={item.alt}
                  fill
                  className={styles.photo}
                  sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
                />
                <div className={styles.cellOverlay} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
      <Footer />
    </main>
  );
}
