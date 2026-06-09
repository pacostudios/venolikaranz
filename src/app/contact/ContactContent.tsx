'use client';

import { useState } from 'react';
import Link from 'next/link';
import shared from '@/styles/inner-page.module.css';
import styles from './page.module.css';

export default function ContactContent() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  function handle(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <>
      <section className={shared.section}>
        <div className={shared.container}>
          <div className={styles.row}>
            <div className={styles.infoCol}>
              <p className={shared.sectionLabel}>GET IN TOUCH</p>
              <h2 className={shared.sectionHeading}>We&apos;re Here to Help</h2>
              <p className={styles.infoBody}>Reach out to us through any of the channels below or fill in the form. Our team responds within 24 hours.</p>

              <div className={styles.cards}>
                <div className={styles.infoCard}>
                  <div className={styles.iconBox}>📞</div>
                  <div>
                    <p className={styles.infoCardTitle}>Phone</p>
                    <a href="tel:+919995599955" className={styles.infoCardVal}>+91 99955 99955</a>
                  </div>
                </div>
                <div className={styles.infoCard}>
                  <div className={styles.iconBox}>✉️</div>
                  <div>
                    <p className={styles.infoCardTitle}>Email</p>
                    <a href="mailto:info@venolikkarantraders.com" className={styles.infoCardVal}>info@venolikkarantraders.com</a>
                  </div>
                </div>
                <div className={styles.infoCard}>
                  <div className={styles.iconBox}>📍</div>
                  <div>
                    <p className={styles.infoCardTitle}>Office</p>
                    <p className={styles.infoCardVal}>Near KSEB Office, Palakkad, Kerala – 678001</p>
                  </div>
                </div>
                <div className={styles.infoCard}>
                  <div className={styles.iconBox}>🕐</div>
                  <div>
                    <p className={styles.infoCardTitle}>Working Hours</p>
                    <p className={styles.infoCardVal}>Mon – Sat, 9 AM – 6 PM</p>
                  </div>
                </div>
              </div>
            </div>

            <div className={styles.formCol}>
              {sent ? (
                <div className={styles.successCard}>
                  <div className={styles.successIcon}>✓</div>
                  <h3 className={styles.successTitle}>Message Sent!</h3>
                  <p className={styles.successBody}>Thank you for reaching out. Our team will contact you within 24 hours.</p>
                  <button type="button" className={shared.btnRed} onClick={() => setSent(false)}>Send Another</button>
                </div>
              ) : (
                <form className={styles.form} onSubmit={submit}>
                  <h3 className={styles.formTitle}>Send Us a Message</h3>
                  <div className={styles.row2}>
                    <div className={styles.field}>
                      <label className={styles.fieldLabel}>Full Name *</label>
                      <input name="name" required value={form.name} onChange={handle} className={styles.input} placeholder="Your name" />
                    </div>
                    <div className={styles.field}>
                      <label className={styles.fieldLabel}>Phone Number *</label>
                      <input name="phone" required value={form.phone} onChange={handle} className={styles.input} placeholder="+91 xxxxx xxxxx" />
                    </div>
                  </div>
                  <div className={styles.field}>
                    <label className={styles.fieldLabel}>Email Address</label>
                    <input name="email" type="email" value={form.email} onChange={handle} className={styles.input} placeholder="your@email.com" />
                  </div>
                  <div className={styles.field}>
                    <label className={styles.fieldLabel}>Subject</label>
                    <select name="subject" value={form.subject} onChange={handle} className={styles.input}>
                      <option value="">Select a subject</option>
                      <option value="solar">Solar Installation</option>
                      <option value="electrical">Electrical Solutions</option>
                      <option value="quote">Get a Quote</option>
                      <option value="service">After Sales Service</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div className={styles.field}>
                    <label className={styles.fieldLabel}>Message</label>
                    <textarea name="message" rows={4} value={form.message} onChange={handle} className={styles.textarea} placeholder="Tell us about your project or query..." />
                  </div>
                  <button type="submit" className={shared.btnRed} style={{ marginTop: 8 }}>Send Message</button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.mapSection}>
        <div className={styles.mapPlaceholder}>
          <div className={styles.mapInner}>
            <div className={styles.mapPin}>📍</div>
            <p className={styles.mapLabel}>Venolikkaran Traders</p>
            <p className={styles.mapSub}>Palakkad, Kerala</p>
            <Link href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className={styles.mapBtn}>Open in Google Maps</Link>
          </div>
        </div>
      </section>
    </>
  );
}
