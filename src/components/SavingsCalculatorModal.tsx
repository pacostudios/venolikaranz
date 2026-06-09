'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './SavingsCalculatorModal.module.css';

export default function SavingsCalculatorModal() {
  const [open, setOpen] = useState(false);
  const [bill, setBill] = useState(5000);

  const monthly = Math.round(bill * 0.8);
  const yearly = monthly * 12;

  // lock body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <button type="button" className={styles.trigger} onClick={() => setOpen(true)}>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <rect x="3" y="3" width="14" height="14" rx="2" stroke="currentColor" strokeWidth="1.8"/>
          <path d="M7 7h2M11 7h2M7 10h2M11 10h2M7 13h2M11 13h2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
        </svg>
        Calculate Your Savings
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M4 9h10M10 5l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
      </button>

      {open && (
        <div className={styles.backdrop} onClick={() => setOpen(false)}>
          <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <div className={styles.modalTitleRow}>
                <svg width="22" height="22" viewBox="0 0 20 20" fill="none">
                  <rect x="3" y="3" width="14" height="14" rx="2" stroke="#E31E24" strokeWidth="1.8"/>
                  <path d="M7 7h2M11 7h2M7 10h2M11 10h2M7 13h2M11 13h2" stroke="#E31E24" strokeWidth="1.8" strokeLinecap="round"/>
                </svg>
                <h3 className={styles.modalTitle}>Calculate Your Savings</h3>
              </div>
              <button type="button" className={styles.closeBtn} onClick={() => setOpen(false)} aria-label="Close">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M15 5L5 15M5 5l10 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
              </button>
            </div>

            <p className={styles.modalSub}>
              See how much you can save by switching to solar power.
            </p>

            <div className={styles.field}>
              <label className={styles.fieldLabel}>Monthly Electricity Bill</label>
              <div className={styles.inputWrapper}>
                <span className={styles.rupee}>₹</span>
                <input
                  type="number"
                  className={styles.input}
                  value={bill}
                  min={500}
                  max={100000}
                  step={500}
                  onChange={(e) => setBill(Math.max(0, Number(e.target.value)))}
                />
              </div>
              <input
                type="range"
                className={styles.slider}
                value={bill}
                min={500}
                max={50000}
                step={500}
                onChange={(e) => setBill(Number(e.target.value))}
              />
              <div className={styles.sliderLabels}>
                <span>₹500</span>
                <span>₹50,000</span>
              </div>
            </div>

            <div className={styles.results}>
              <p className={styles.resultsLabel}>Your Potential Savings</p>
              <div className={styles.resultCards}>
                <div className={styles.resultCard}>
                  <span className={styles.resultPeriod}>Per Month</span>
                  <span className={styles.resultValue}>₹{monthly.toLocaleString('en-IN')}</span>
                </div>
                <div className={styles.resultDivider} />
                <div className={`${styles.resultCard} ${styles.resultCardRed}`}>
                  <span className={styles.resultPeriod}>Per Year</span>
                  <span className={`${styles.resultValue} ${styles.resultValueRed}`}>
                    ₹{yearly.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
            </div>

            <div className={styles.payback}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="6" stroke="#F59E0B" strokeWidth="1.5"/><path d="M8 5v3l2 2" stroke="#F59E0B" strokeWidth="1.5" strokeLinecap="round"/></svg>
              Estimated system payback period: <strong>3–5 years</strong>
            </div>

            <Link href="/contact" className={styles.ctaBtn} onClick={() => setOpen(false)}>
              Request Free Site Visit
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
