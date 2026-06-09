'use client';

import { useState } from 'react';
import shared from '@/styles/inner-page.module.css';
import styles from './page.module.css';

const steps = [
  { num: '01', title: 'We Review Your Request', desc: 'Our team analyses your project details and requirements within 24 hours.' },
  { num: '02', title: 'Free Site Assessment', desc: 'A technical expert visits your site to evaluate feasibility and take measurements.' },
  { num: '03', title: 'Custom Proposal', desc: 'You receive a detailed quote with system specs, pricing, and timeline.' },
  { num: '04', title: 'Project Kickoff', desc: 'Once approved, we schedule installation and begin work promptly.' },
];

type FormState = {
  name: string; phone: string; email: string; pincode: string;
  projectType: string; connectionType: string; monthlyBill: string;
  roofType: string; roofArea: string;
  timeline: string; budget: string; additionalInfo: string;
};

const initialForm: FormState = {
  name: '', phone: '', email: '', pincode: '',
  projectType: '', connectionType: '', monthlyBill: '',
  roofType: '', roofArea: '',
  timeline: '', budget: '', additionalInfo: '',
};

export default function QuoteContent() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<FormState>(initialForm);
  const [submitted, setSubmitted] = useState(false);

  function handle(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function next(e: React.FormEvent) { e.preventDefault(); setStep(s => s + 1); }
  function submit(e: React.FormEvent) { e.preventDefault(); setSubmitted(true); }

  return (
    <section className={shared.section}>
      <div className={shared.container}>
        <div className={styles.layout}>
          <div className={styles.formWrap}>
            {submitted ? (
              <div className={styles.successCard}>
                <div className={styles.successIcon}>✓</div>
                <h3 className={styles.successTitle}>Quote Request Submitted!</h3>
                <p className={styles.successBody}>We&apos;ve received your request. Our team will review the details and call you within 24 hours to schedule a free site visit.</p>
                <button type="button" className={shared.btnRed} onClick={() => { setSubmitted(false); setStep(1); }}>Submit Another</button>
              </div>
            ) : (
              <>
                <div className={styles.stepBar}>
                  {[1, 2, 3].map(n => (
                    <div key={n} className={`${styles.stepDot} ${step >= n ? styles.stepActive : ''}`}>
                      <span>{n}</span>
                      <p>{n === 1 ? 'Contact Info' : n === 2 ? 'Project Details' : 'Preferences'}</p>
                    </div>
                  ))}
                </div>

                {step === 1 && (
                  <form onSubmit={next} className={styles.form}>
                    <h3 className={styles.formTitle}>Your Contact Information</h3>
                    <div className={styles.row2}>
                      <div className={styles.field}>
                        <label className={styles.fieldLabel}>Full Name *</label>
                        <input name="name" required value={form.name} onChange={handle} className={styles.input} placeholder="Your full name" />
                      </div>
                      <div className={styles.field}>
                        <label className={styles.fieldLabel}>Phone Number *</label>
                        <input name="phone" required value={form.phone} onChange={handle} className={styles.input} placeholder="+91 xxxxx xxxxx" />
                      </div>
                    </div>
                    <div className={styles.row2}>
                      <div className={styles.field}>
                        <label className={styles.fieldLabel}>Email Address</label>
                        <input name="email" type="email" value={form.email} onChange={handle} className={styles.input} placeholder="your@email.com" />
                      </div>
                      <div className={styles.field}>
                        <label className={styles.fieldLabel}>Pincode *</label>
                        <input name="pincode" required value={form.pincode} onChange={handle} className={styles.input} placeholder="e.g. 678001" />
                      </div>
                    </div>
                    <button type="submit" className={shared.btnRed}>Next: Project Details →</button>
                  </form>
                )}

                {step === 2 && (
                  <form onSubmit={next} className={styles.form}>
                    <h3 className={styles.formTitle}>Project Details</h3>
                    <div className={styles.field}>
                      <label className={styles.fieldLabel}>Project Type *</label>
                      <select name="projectType" required value={form.projectType} onChange={handle} className={styles.input}>
                        <option value="">Select project type</option>
                        <option value="solar-residential">Solar – Residential</option>
                        <option value="solar-commercial">Solar – Commercial</option>
                        <option value="solar-industrial">Solar – Industrial</option>
                        <option value="electrical">Electrical Solutions</option>
                        <option value="both">Solar + Electrical Combined</option>
                      </select>
                    </div>
                    <div className={styles.row2}>
                      <div className={styles.field}>
                        <label className={styles.fieldLabel}>KSEB Connection Type</label>
                        <select name="connectionType" value={form.connectionType} onChange={handle} className={styles.input}>
                          <option value="">Select connection</option>
                          <option value="lt-domestic">LT – Domestic</option>
                          <option value="lt-commercial">LT – Commercial</option>
                          <option value="ht">HT Connection</option>
                        </select>
                      </div>
                      <div className={styles.field}>
                        <label className={styles.fieldLabel}>Monthly Electricity Bill (₹)</label>
                        <input name="monthlyBill" type="number" value={form.monthlyBill} onChange={handle} className={styles.input} placeholder="e.g. 5000" />
                      </div>
                    </div>
                    <div className={styles.row2}>
                      <div className={styles.field}>
                        <label className={styles.fieldLabel}>Roof / Site Type</label>
                        <select name="roofType" value={form.roofType} onChange={handle} className={styles.input}>
                          <option value="">Select roof type</option>
                          <option value="rcc">RCC Flat Roof</option>
                          <option value="tiled">Tiled / Sloped Roof</option>
                          <option value="metal-sheet">Metal Sheet Roof</option>
                          <option value="open-land">Open Land</option>
                        </select>
                      </div>
                      <div className={styles.field}>
                        <label className={styles.fieldLabel}>Available Area (sq ft)</label>
                        <input name="roofArea" type="number" value={form.roofArea} onChange={handle} className={styles.input} placeholder="Approximate area" />
                      </div>
                    </div>
                    <div className={styles.btnRow}>
                      <button type="button" className={styles.btnBack} onClick={() => setStep(1)}>← Back</button>
                      <button type="submit" className={shared.btnRed}>Next: Preferences →</button>
                    </div>
                  </form>
                )}

                {step === 3 && (
                  <form onSubmit={submit} className={styles.form}>
                    <h3 className={styles.formTitle}>Final Preferences</h3>
                    <div className={styles.row2}>
                      <div className={styles.field}>
                        <label className={styles.fieldLabel}>Preferred Timeline</label>
                        <select name="timeline" value={form.timeline} onChange={handle} className={styles.input}>
                          <option value="">Select timeline</option>
                          <option value="asap">As soon as possible</option>
                          <option value="1month">Within 1 month</option>
                          <option value="3months">Within 3 months</option>
                          <option value="planning">Just planning</option>
                        </select>
                      </div>
                      <div className={styles.field}>
                        <label className={styles.fieldLabel}>Approximate Budget (₹)</label>
                        <select name="budget" value={form.budget} onChange={handle} className={styles.input}>
                          <option value="">Select budget range</option>
                          <option value="lt1l">Below ₹1 Lakh</option>
                          <option value="1-3l">₹1 – 3 Lakhs</option>
                          <option value="3-10l">₹3 – 10 Lakhs</option>
                          <option value="10l+">Above ₹10 Lakhs</option>
                        </select>
                      </div>
                    </div>
                    <div className={styles.field}>
                      <label className={styles.fieldLabel}>Additional Information</label>
                      <textarea name="additionalInfo" rows={4} value={form.additionalInfo} onChange={handle} className={styles.textarea} placeholder="Any specific requirements, questions, or details about your project..." />
                    </div>
                    <div className={styles.btnRow}>
                      <button type="button" className={styles.btnBack} onClick={() => setStep(2)}>← Back</button>
                      <button type="submit" className={shared.btnRed}>Submit Quote Request</button>
                    </div>
                  </form>
                )}
              </>
            )}
          </div>

          <div className={styles.stepsCol}>
            <p className={styles.stepsLabel}>WHAT HAPPENS NEXT</p>
            <h3 className={styles.stepsHeading}>Our 4-Step Process</h3>
            <div className={styles.steps}>
              {steps.map((s, i) => (
                <div key={s.num} className={styles.stepItem}>
                  <div className={styles.stepNum}>{s.num}</div>
                  {i < steps.length - 1 && <div className={styles.stepLine} />}
                  <div className={styles.stepContent}>
                    <h4 className={styles.stepTitle}>{s.title}</h4>
                    <p className={styles.stepDesc}>{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className={styles.helpBox}>
              <p className={styles.helpTitle}>Need Help?</p>
              <p className={styles.helpDesc}>Call us directly and speak to our solar expert right now.</p>
              <a href="tel:+919995599955" className={styles.helpPhone}>+91 99955 99955</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
