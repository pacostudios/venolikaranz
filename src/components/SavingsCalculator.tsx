'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './WhyChooseUs.module.css';

export default function SavingsCalculator() {
  const [bill, setBill] = useState(5000);

  const monthly = Math.round(bill * 0.8);
  const yearly = monthly * 12;

  return (
    <div className={styles.calculator}>
      <h3 className={styles.calcTitle}>Calculate Your Savings</h3>
      <div className={styles.calcField}>
        <label className={styles.calcLabel}>Estimated Monthly Electricity Bill</label>
        <div className={styles.calcInputWrapper}>
          <span className={styles.rupee}>₹</span>
          <input
            type="number"
            className={styles.calcInput}
            value={bill}
            min={500}
            max={100000}
            step={500}
            onChange={(e) => setBill(Number(e.target.value))}
          />
        </div>
        <input
          type="range"
          className={styles.calcSlider}
          value={bill}
          min={500}
          max={50000}
          step={500}
          onChange={(e) => setBill(Number(e.target.value))}
        />
      </div>

      <div className={styles.savingsResult}>
        <p className={styles.savingsLabel}>Your Potential Savings</p>
        <div className={styles.savingsRow}>
          <div className={styles.savingsItem}>
            <span className={styles.savingsValue}>₹{monthly.toLocaleString('en-IN')}</span>
            <span className={styles.savingsPeriod}>/month</span>
          </div>
          <div className={styles.savingsDivider} />
          <div className={styles.savingsItem}>
            <span className={styles.savingsValue} style={{ color: '#E31E24' }}>₹{yearly.toLocaleString('en-IN')}</span>
            <span className={styles.savingsPeriod}>/year</span>
          </div>
        </div>
      </div>

      <Link href="/contact" className={styles.calcBtn}>
        Request Site Visit
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
      </Link>
    </div>
  );
}
