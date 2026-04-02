import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import {
  Check, ChevronDown, ChevronUp, ArrowRight, Clock,
  FileUp, Calendar, Users, GraduationCap, Download,
  Info, Zap, CheckCircle2, Circle, AlertCircle, Lock,
  TrendingUp, BookOpen, Star,
} from 'lucide-react';
import { admissionTimeline } from '../data/mockData';

// ── Countdown ─────────────────────────────────────────────────
const DEADLINE = new Date('2027-02-28T23:59:59');

function useCountdown(target: Date) {
  const [t, setT] = useState({ d: 0, h: 0, m: 0, s: 0 });
  useEffect(() => {
    const fn = () => {
      const diff = Math.max(0, target.getTime() - Date.now());
      setT({ d: Math.floor(diff / 86400000), h: Math.floor((diff % 86400000) / 3600000), m: Math.floor((diff % 3600000) / 60000), s: Math.floor((diff % 60000) / 1000) });
    };
    fn(); const id = setInterval(fn, 1000);
    return () => clearInterval(id);
  }, [target]);
  return t;
}

function CountUnit({ v, label }: { v: number; label: string }) {
  return (
    <div style={{ textAlign: 'center', minWidth: '80px' }}>
      <div className="glass-card" style={{ padding: '16px 20px', marginBottom: '6px' }}>
        <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '40px', background: 'var(--grad-text)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', lineHeight: 1, display: 'block' }}>
          {String(v).padStart(2, '0')}
        </span>
      </div>
      <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '10px', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--text-muted)' }}>{label}</span>
    </div>
  );
}

// ── Progress tracker data ─────────────────────────────────────
const PROCESS_STEPS = [
  {
    id: 'register',
    n: '01', title: 'Register Online', Icon: Users,
    desc: 'Create your account on the school portal and fill in your child\'s details, previous school history, and family contact information.',
    detail: 'Required: Child\'s birth certificate, 2 passport photos, parent/guardian ID proof. Takes approximately 20 minutes.',
    tips: ['Use a dedicated email address for school correspondence', 'Keep scanned copies of documents ready before starting', 'Note down your application number immediately after registration'],
  },
  {
    id: 'documents',
    n: '02', title: 'Submit Documents', Icon: FileUp,
    desc: 'Upload all required documents through the secure portal. The admissions team verifies documents within 24–48 working hours.',
    detail: 'All uploads must be clear scans. File size limit: 2MB per document. Accepted formats: PDF, JPG, PNG.',
    tips: ['Self-attest all photocopies', 'Original TC from current school takes 2 weeks — apply now', 'DigiLocker is accepted for Aadhar-linked documents'],
  },
  {
    id: 'test',
    n: '03', title: 'Entrance Assessment', Icon: GraduationCap,
    desc: 'Students from Grade 4 onwards sit for a 90-minute written assessment covering English, Math, and General Knowledge. Grade 1–3 have an informal interaction.',
    detail: 'No negative marking. Sample papers available on the school website and in the SchoolFinder resource centre.',
    tips: ['Focus on NCERT syllabus — most questions are concept-based', 'Arrive 30 minutes early with your admit card + school ID', 'Results are typically announced within 10 working days'],
  },
  {
    id: 'interview',
    n: '04', title: 'Parent & Child Interview', Icon: Users,
    desc: 'A 20-minute interaction with the principal and admissions committee. Conversational — not a formal test. The school wants to understand your family values and expectations.',
    detail: 'Both parents are encouraged to attend. Child interaction for younger grades (1–5) lasts 10 minutes.',
    tips: ['Be honest about your relocation situation — schools value transparency', 'Ask about mid-year transition support for your child', 'Prepare 2–3 questions about the school\'s approach to curriculum'],
  },
  {
    id: 'offer',
    n: '05', title: 'Offer & Fee Payment', Icon: CheckCircle2,
    desc: 'Selected students receive an offer letter by email and SMS. Admission is confirmed upon fee payment within the 5-day acceptance window.',
    detail: 'Partial payments not accepted for initial admission. Post-dated cheques may be accepted for installment plans — confirm with school.',
    tips: ['Do not delay — seats are released to the waitlist after 5 days', 'Request a fee receipt immediately after payment', 'Ask about sibling discounts if you have more than one child enrolling'],
  },
];

const DOCUMENTS = [
  { id: 'birth', name: 'Birth Certificate', desc: 'Original + 2 attested photocopies', tip: 'Available from Municipal Corporation or the hospital of birth. Request a fresh copy if the original is worn.', Icon: FileUp },
  { id: 'tc', name: 'Transfer Certificate (TC)', desc: 'Issued by current school', tip: 'Submit the TC request to your current school at least 2 weeks in advance. For KV / government schools, allow 3–4 weeks.', Icon: BookOpen },
  { id: 'photos', name: 'Passport Photographs', desc: '4 recent colour photographs', tip: 'White background, front-facing. Taken within 3 months. Avoid glasses and headgear unless for religious reasons.', Icon: Users },
  { id: 'pid', name: 'Parent ID Proof', desc: 'Aadhar card / Passport / PAN', tip: 'Self-attested photocopy. Original must be produced at the time of physical admission completion.', Icon: FileUp },
  { id: 'marks', name: 'Previous Year Marksheets', desc: 'Last 2 academic years', tip: 'Download from DigiLocker if physical copies are unavailable. Board-signed digital copies are accepted.', Icon: TrendingUp },
  { id: 'address', name: 'Address Proof', desc: 'Utility bill or rental agreement (current city)', tip: 'If you haven\'t relocated yet, a letter from your employer confirming the relocation is accepted by most schools.', Icon: Calendar },
  { id: 'medical', name: 'Medical Certificate', desc: 'Child\'s fitness certificate from a doctor', tip: 'A standard general fitness certificate from any MBBS doctor is sufficient. Not required for Grade 1.', Icon: FileUp },
  { id: 'caste', name: 'Caste / Category Certificate', desc: 'For SC/ST/OBC reservations only', tip: 'Required only if applying under reserved category. Issued by the Tehsildar / SDM of your home district.', Icon: FileUp },
];

// ── Page ──────────────────────────────────────────────────────
export default function Admission() {
  const navigate = useNavigate();
  const time = useCountdown(DEADLINE);
  const [childAge, setChildAge] = useState(8);
  const [expandedStep, setExpandedStep] = useState<string | null>('register');
  const [expandedDoc, setExpandedDoc] = useState<string | null>(null);
  // Personal progress tracker — which steps user has marked done
  const [done, setDone] = useState<Record<string, boolean>>({});
  // Document checklist
  const [checklist, setChecklist] = useState<Record<string, boolean>>({});
  // Active section
  const [activeSection, setActiveSection] = useState<'timeline' | 'process' | 'documents' | 'eligibility'>('timeline');

  const toggleDone = (id: string) => setDone(p => ({ ...p, [id]: !p[id] }));
  const toggleDoc = (id: string) => setChecklist(p => ({ ...p, [id]: !p[id] }));
  const doneCount = PROCESS_STEPS.filter(s => done[s.id]).length;
  const docCount = Object.values(checklist).filter(Boolean).length;
  const progressPct = Math.round((doneCount / PROCESS_STEPS.length) * 100);

  const eligibleGrade = () => {
    if (childAge <= 4) return 'Pre-KG / Nursery';
    if (childAge === 5) return 'LKG (Grade 1)';
    if (childAge === 6) return 'UKG (Grade 2)';
    return `Grade ${childAge - 4}`;
  };

  const SECTIONS = [
    { id: 'timeline', label: 'Timeline', Icon: Calendar },
    { id: 'process', label: 'Process', Icon: CheckCircle2 },
    { id: 'documents', label: 'Documents', Icon: FileUp },
    { id: 'eligibility', label: 'Eligibility', Icon: GraduationCap },
  ] as const;

  return (
    <main className="page-enter" style={{ background: 'var(--bg-base)', minHeight: '100vh', paddingTop: '68px', paddingBottom: '80px' }}>

      {/* ── Countdown Hero ── */}
      <section aria-label="Admission deadline" style={{ textAlign: 'center', padding: '52px 24px', background: 'var(--bg-surface)', borderBottom: '1px solid var(--border-subtle)' }}>
        <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '11px', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.14em', color: 'var(--accent-blue)', marginBottom: '10px' }}>2026–27 Admissions Are Open</div>
        <h1 style={{ fontSize: 'clamp(24px,5vw,42px)', fontWeight: 800, marginBottom: '6px' }}>Admission Deadline</h1>
        <p style={{ fontFamily: "'DM Sans', sans-serif", color: 'var(--text-secondary)', fontSize: '15px', marginBottom: '36px' }}>February 28, 2027 — Secure your child's seat early</p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', alignItems: 'flex-end', flexWrap: 'wrap' }}>
          <CountUnit v={time.d} label="Days" />
          <span style={{ fontFamily: "'Syne', sans-serif", fontSize: '40px', color: 'var(--border-default)', lineHeight: '70px', marginBottom: '18px' }}>:</span>
          <CountUnit v={time.h} label="Hours" />
          <span style={{ fontFamily: "'Syne', sans-serif", fontSize: '40px', color: 'var(--border-default)', lineHeight: '70px', marginBottom: '18px' }}>:</span>
          <CountUnit v={time.m} label="Minutes" />
          <span style={{ fontFamily: "'Syne', sans-serif", fontSize: '40px', color: 'var(--border-default)', lineHeight: '70px', marginBottom: '18px' }}>:</span>
          <CountUnit v={time.s} label="Seconds" />
        </div>
      </section>

      {/* ── Overall Progress Card ── */}
      {doneCount > 0 && (
        <div style={{ maxWidth: '900px', margin: '20px auto 0', padding: '0 24px' }}>
          <div style={{ background: 'rgba(16,185,129,0.06)', border: '1px solid rgba(16,185,129,0.2)', borderRadius: 'var(--radius-lg)', padding: '16px 22px', display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <CheckCircle2 size={20} style={{ stroke: 'var(--accent-green)', flexShrink: 0 }} aria-hidden="true" />
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '15px', color: 'var(--text-primary)', marginBottom: '6px' }}>
                Your Progress: {progressPct}% complete
              </div>
              <div style={{ height: '5px', background: 'var(--border-default)', borderRadius: '3px', overflow: 'hidden' }} role="progressbar" aria-valuenow={progressPct} aria-valuemin={0} aria-valuemax={100}>
                <div style={{ height: '100%', width: `${progressPct}%`, background: 'linear-gradient(90deg,var(--accent-green),var(--accent-blue))', borderRadius: '3px', transition: 'width 0.6s var(--ease)' }} />
              </div>
            </div>
            <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '14px', color: 'var(--accent-green)' }}>{doneCount}/{PROCESS_STEPS.length} steps done</span>
          </div>
        </div>
      )}

      {/* ── Section nav ── */}
      <div style={{ maxWidth: '900px', margin: '24px auto 0', padding: '0 24px' }}>
        <div style={{ display: 'flex', borderBottom: '1px solid var(--border-subtle)', overflowX: 'auto' }} role="tablist">
          {SECTIONS.map(({ id, label, Icon }) => (
            <button
              key={id}
              role="tab"
              aria-selected={activeSection === id}
              onClick={() => setActiveSection(id)}
              style={{ display: 'flex', alignItems: 'center', gap: '7px', background: 'none', border: 'none', padding: '12px 20px', cursor: 'pointer', fontFamily: "'Syne', sans-serif", fontWeight: activeSection === id ? 600 : 400, fontSize: '14px', color: activeSection === id ? 'var(--text-primary)' : 'var(--text-muted)', borderBottom: activeSection === id ? '2px solid var(--accent-blue)' : '2px solid transparent', marginBottom: '-1px', transition: 'all var(--duration-fast) var(--ease)', whiteSpace: 'nowrap' }}
            >
              <Icon size={14} aria-hidden="true" />{label}
              {id === 'documents' && docCount > 0 && (
                <span style={{ background: 'var(--accent-blue)', borderRadius: 'var(--radius-full)', width: '16px', height: '16px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'DM Mono', monospace", fontSize: '9px', color: '#fff', flexShrink: 0 }}>{docCount}</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* ── Content area ── */}
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '28px 24px' }} aria-live="polite">

        {/* ── TIMELINE ── */}
        {activeSection === 'timeline' && (
          <section aria-labelledby="timeline-heading">
            <h2 id="timeline-heading" style={{ fontSize: 'clamp(20px,3vw,28px)', marginBottom: '8px' }}>Admission Timeline</h2>
            <p style={{ fontFamily: "'DM Sans', sans-serif", color: 'var(--text-muted)', fontSize: '14px', marginBottom: '32px' }}>Key dates for the 2026–27 academic year admission cycle.</p>

            {/* Visual timeline */}
            <div style={{ overflowX: 'auto', paddingBottom: '12px', marginBottom: '32px' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', minWidth: '640px', padding: '0 16px', position: 'relative' }}>
                <div aria-hidden="true" style={{ position: 'absolute', top: '19px', left: '60px', right: '60px', height: '2px', background: 'var(--border-default)', zIndex: 0 }}>
                  <div style={{ height: '100%', width: '33%', background: 'linear-gradient(90deg,var(--accent-green),var(--accent-blue))', borderRadius: '2px' }} />
                </div>
                {admissionTimeline.map(step => (
                  <div key={step.step} style={{ flex: 1, textAlign: 'center', position: 'relative', zIndex: 1, padding: '0 4px' }}>
                    <div style={{ width: '38px', height: '38px', borderRadius: '50%', margin: '0 auto 10px', background: step.status === 'completed' ? 'var(--accent-green)' : step.status === 'current' ? 'var(--accent-blue)' : 'var(--bg-elevated)', border: step.status === 'current' ? '3px solid var(--accent-blue)' : '2px solid var(--border-default)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', boxShadow: step.status === 'current' ? 'var(--shadow-blue)' : 'none', animation: step.status === 'current' ? 'glowPulse 2s ease infinite' : 'none' }}>
                      {step.status === 'completed' ? <Check size={15} aria-hidden="true" /> : <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '12px', color: step.status === 'current' ? '#fff' : 'var(--text-muted)' }}>{step.step}</span>}
                    </div>
                    <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '11px', fontWeight: 600, color: step.status === 'completed' ? 'var(--accent-green)' : step.status === 'current' ? 'var(--accent-blue)' : 'var(--text-muted)', marginBottom: '3px' }}>{step.title}</div>
                    <div style={{ fontFamily: "'DM Mono', monospace", fontSize: '9px', color: 'var(--text-muted)' }}>{step.date}</div>
                    <div style={{ display: 'inline-block', marginTop: '4px', borderRadius: 'var(--radius-full)', padding: '1px 7px', background: step.status === 'completed' ? 'rgba(16,185,129,0.12)' : step.status === 'current' ? 'rgba(59,130,246,0.12)' : 'var(--bg-overlay)', color: step.status === 'completed' ? 'var(--accent-green)' : step.status === 'current' ? 'var(--accent-blue)' : 'var(--text-muted)', fontFamily: "'DM Sans', sans-serif", fontSize: '9px', fontWeight: 500 }}>
                      {step.status === 'completed' ? 'Done' : step.status === 'current' ? 'Active' : 'Upcoming'}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Step detail cards */}
            {admissionTimeline.map(step => (
              <div key={step.step} className="glass-card" style={{ padding: '18px 20px', marginBottom: '8px', display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: step.status === 'completed' ? 'var(--accent-green)' : step.status === 'current' ? 'var(--accent-blue)' : 'var(--bg-elevated)', border: '2px solid var(--border-default)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  {step.status === 'completed' ? <Check size={14} style={{ stroke: '#fff' }} aria-hidden="true" /> : <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '11px', color: step.status === 'current' ? '#fff' : 'var(--text-muted)' }}>{step.step}</span>}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px', flexWrap: 'wrap', gap: '8px' }}>
                    <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 600, fontSize: '15px', color: 'var(--text-primary)' }}>{step.title}</span>
                    <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '12px', color: 'var(--text-muted)' }}>{step.date}</span>
                  </div>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.65, margin: 0 }}>{step.description}</p>
                </div>
              </div>
            ))}
          </section>
        )}

        {/* ── PROCESS TRACKER ── */}
        {activeSection === 'process' && (
          <section aria-labelledby="process-heading">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '8px', flexWrap: 'wrap', gap: '8px' }}>
              <h2 id="process-heading" style={{ fontSize: 'clamp(20px,3vw,28px)', margin: 0 }}>Step-by-Step Process</h2>
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '13px', color: 'var(--text-muted)' }}>Check steps as you complete them</span>
            </div>
            <p style={{ fontFamily: "'DM Sans', sans-serif", color: 'var(--text-muted)', fontSize: '14px', marginBottom: '24px' }}>Track your admission journey. Mark each step when done.</p>

            {PROCESS_STEPS.map((step, i) => {
              const isDone = !!done[step.id];
              const isExpanded = expandedStep === step.id;
              return (
                <div key={step.id}>
                  <div className="glass-card" style={{ marginBottom: '8px', overflow: 'hidden', border: isDone ? '1px solid rgba(16,185,129,0.25)' : '1px solid var(--border-default)' }}>
                    <div style={{ padding: '18px 20px', display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
                      {/* Done toggle */}
                      <button
                        onClick={() => toggleDone(step.id)}
                        aria-pressed={isDone}
                        aria-label={`Mark "${step.title}" as ${isDone ? 'incomplete' : 'complete'}`}
                        style={{ width: '32px', height: '32px', borderRadius: '50%', flexShrink: 0, background: isDone ? 'var(--accent-green)' : 'transparent', border: `2px solid ${isDone ? 'var(--accent-green)' : 'var(--border-default)'}`, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all var(--duration-fast) var(--ease)', marginTop: '2px' }}
                      >
                        {isDone ? <Check size={14} style={{ stroke: '#fff' }} aria-hidden="true" /> : <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '11px', color: 'var(--text-muted)' }}>{i + 1}</span>}
                      </button>

                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '5px', gap: '8px' }}>
                          <div>
                            <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '10px', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.1em', color: isDone ? 'var(--accent-green)' : 'var(--accent-blue)', display: 'block', marginBottom: '2px' }}>Step {step.n} {isDone ? '· Completed' : ''}</span>
                            <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '16px', color: isDone ? 'var(--text-muted)' : 'var(--text-primary)', textDecoration: isDone ? 'line-through' : 'none', opacity: isDone ? 0.7 : 1 }}>{step.title}</span>
                          </div>
                          <button onClick={() => setExpandedStep(isExpanded ? null : step.id)} aria-expanded={isExpanded} aria-label={`${isExpanded ? 'Collapse' : 'Expand'} ${step.title}`} style={{ background: 'none', border: 'none', cursor: 'pointer', flexShrink: 0, padding: '2px' }}>
                            {isExpanded ? <ChevronUp size={16} style={{ stroke: 'var(--text-muted)' }} aria-hidden="true" /> : <ChevronDown size={16} style={{ stroke: 'var(--text-muted)' }} aria-hidden="true" />}
                          </button>
                        </div>
                        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.65, margin: 0 }}>{step.desc}</p>
                      </div>
                    </div>

                    {isExpanded && (
                      <div style={{ padding: '0 20px 18px 66px', borderTop: '1px solid var(--border-subtle)' }}>
                        {/* Detail */}
                        <div style={{ background: 'rgba(59,130,246,0.05)', border: '1px solid rgba(59,130,246,0.12)', borderRadius: 'var(--radius-md)', padding: '12px 14px', marginTop: '14px', marginBottom: '12px', display: 'flex', gap: '8px' }}>
                          <Info size={13} style={{ stroke: 'var(--accent-blue)', flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
                          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>{step.detail}</p>
                        </div>
                        {/* Tips */}
                        <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '11px', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', marginBottom: '8px' }}>Pro Tips</div>
                        {step.tips.map((tip, ti) => (
                          <div key={ti} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', marginBottom: '6px' }}>
                            <Star size={11} style={{ fill: '#F59E0B', stroke: '#F59E0B', flexShrink: 0, marginTop: '3px' }} aria-hidden="true" />
                            <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.55 }}>{tip}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {i < PROCESS_STEPS.length - 1 && (
                    <div aria-hidden="true" style={{ display: 'flex', justifyContent: 'center', marginBottom: '8px' }}>
                      <div style={{ width: '1.5px', height: '14px', background: isDone ? 'var(--accent-green)' : 'var(--border-subtle)', borderRadius: '1px' }} />
                    </div>
                  )}
                </div>
              );
            })}
          </section>
        )}

        {/* ── DOCUMENTS ── */}
        {activeSection === 'documents' && (
          <section aria-labelledby="docs-heading">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '8px', flexWrap: 'wrap', gap: '8px' }}>
              <h2 id="docs-heading" style={{ fontSize: 'clamp(20px,3vw,28px)', margin: 0 }}>Documents Checklist</h2>
              <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '14px', color: 'var(--accent-green)' }}>{docCount} / {DOCUMENTS.length} ready</span>
            </div>
            <p style={{ fontFamily: "'DM Sans', sans-serif", color: 'var(--text-muted)', fontSize: '14px', marginBottom: '8px' }}>Tick each document as you gather it. Hover for preparation tips.</p>

            {/* Progress */}
            <div style={{ height: '4px', background: 'var(--border-default)', borderRadius: '2px', overflow: 'hidden', marginBottom: '22px' }}>
              <div style={{ height: '100%', width: `${(docCount / DOCUMENTS.length) * 100}%`, background: 'linear-gradient(90deg,var(--accent-green),var(--accent-blue))', borderRadius: '2px', transition: 'width 0.5s var(--ease)' }} role="progressbar" aria-valuenow={docCount} aria-valuemin={0} aria-valuemax={DOCUMENTS.length} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: '10px' }} id="doc-grid">
              {DOCUMENTS.map(doc => {
                const ready = !!checklist[doc.id];
                return (
                  <div key={doc.id} className="glass-card" style={{ overflow: 'hidden', border: ready ? '1px solid rgba(16,185,129,0.25)' : '1px solid var(--border-default)' }}>
                    <div style={{ padding: '14px 16px', display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                      <button
                        onClick={() => toggleDoc(doc.id)}
                        aria-pressed={ready}
                        aria-label={`Mark ${doc.name} as ${ready ? 'not ready' : 'ready'}`}
                        style={{ width: '24px', height: '24px', borderRadius: 'var(--radius-sm)', flexShrink: 0, background: ready ? 'var(--accent-green)' : 'transparent', border: `2px solid ${ready ? 'var(--accent-green)' : 'var(--border-default)'}`, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all var(--duration-fast) var(--ease)', marginTop: '1px' }}
                      >
                        {ready && <Check size={13} style={{ stroke: '#fff' }} aria-hidden="true" />}
                      </button>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '3px', flexWrap: 'wrap' }}>
                          <doc.Icon size={13} style={{ stroke: ready ? 'var(--accent-green)' : 'var(--accent-blue)', flexShrink: 0 }} aria-hidden="true" />
                          <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: '13px', color: ready ? 'var(--text-muted)' : 'var(--text-primary)', textDecoration: ready ? 'line-through' : 'none', opacity: ready ? 0.7 : 1 }}>{doc.name}</span>
                        </div>
                        <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '11px', color: 'var(--text-muted)' }}>{doc.desc}</div>
                      </div>
                      <button onClick={() => setExpandedDoc(expandedDoc === doc.id ? null : doc.id)} className="btn-icon" style={{ width: '26px', height: '26px', flexShrink: 0 }} aria-expanded={expandedDoc === doc.id} aria-label={`Toggle tip for ${doc.name}`}>
                        {expandedDoc === doc.id ? <ChevronUp size={12} aria-hidden="true" /> : <ChevronDown size={12} aria-hidden="true" />}
                      </button>
                    </div>
                    {expandedDoc === doc.id && (
                      <div style={{ padding: '0 16px 12px', borderTop: '1px solid var(--border-subtle)' }}>
                        <div style={{ background: 'rgba(245,158,11,0.05)', border: '1px solid rgba(245,158,11,0.15)', borderRadius: 'var(--radius-md)', padding: '10px 12px', marginTop: '10px', display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
                          <Info size={12} style={{ stroke: 'var(--accent-gold)', flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
                          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>{doc.tip}</p>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* ── ELIGIBILITY ── */}
        {activeSection === 'eligibility' && (
          <section aria-labelledby="elig-heading">
            <h2 id="elig-heading" style={{ fontSize: 'clamp(20px,3vw,28px)', marginBottom: '8px' }}>Eligibility Finder</h2>
            <p style={{ fontFamily: "'DM Sans', sans-serif", color: 'var(--text-muted)', fontSize: '14px', marginBottom: '28px' }}>Drag the slider to find the right grade for your child's age.</p>

            <div className="glass-card" style={{ padding: '36px', textAlign: 'center', marginBottom: '20px' }}>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '16px', color: 'var(--text-secondary)', marginBottom: '8px' }}>
                My child is <strong style={{ color: 'var(--accent-blue)', fontFamily: "'Syne', sans-serif", fontSize: '28px' }}>{childAge}</strong> years old
              </div>
              <input
                type="range" min={3} max={17} value={childAge}
                onChange={e => setChildAge(Number(e.target.value))}
                style={{ width: '100%', accentColor: 'var(--accent-blue)', marginBottom: '6px', marginTop: '8px' }}
                aria-label={`Child's age: ${childAge}`}
                aria-valuemin={3} aria-valuemax={17} aria-valuenow={childAge}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '28px' }}>
                <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '11px', color: 'var(--text-muted)' }}>3 yrs</span>
                <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '11px', color: 'var(--text-muted)' }}>17 yrs</span>
              </div>
              <div style={{ background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.2)', borderRadius: 'var(--radius-lg)', padding: '24px', marginBottom: '20px' }}>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '13px', color: 'var(--text-muted)', marginBottom: '6px' }}>Your child is eligible for</div>
                <div className="gradient-text" style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '36px' }}>{eligibleGrade()}</div>
              </div>
              <button className="btn btn-primary btn-lg" onClick={() => navigate('/directory')} style={{ animation: 'glowPulse 3s ease infinite', justifyContent: 'center', width: '100%' }}>
                <Zap size={16} aria-hidden="true" /> Find Schools for {eligibleGrade()} <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>

            {/* Age-grade table */}
            <div style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid var(--border-subtle)' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }} aria-label="Age to grade reference">
                <thead>
                  <tr style={{ background: 'var(--bg-elevated)' }}>
                    {['Age', 'Grade', 'Stage', 'Typical Board Exams'].map(h => (
                      <th key={h} style={{ padding: '10px 16px', textAlign: 'left', fontFamily: "'DM Sans', sans-serif", fontSize: '12px', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-muted)' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['3–4 yrs', 'Pre-KG/Nursery', 'Pre-Primary', '—'],
                    ['5 yrs', 'LKG / Grade 1', 'Pre-Primary', '—'],
                    ['6 yrs', 'UKG / Grade 2', 'Primary', '—'],
                    ['7–10 yrs', 'Grade 3–6', 'Primary', 'Internal assessments'],
                    ['11–12 yrs', 'Grade 7–8', 'Middle School', 'Internal assessments'],
                    ['13–14 yrs', 'Grade 9–10', 'Secondary', 'CBSE/ICSE/State Board (Grade 10)'],
                    ['15–16 yrs', 'Grade 11–12', 'Senior Secondary', 'CBSE/ICSE/IB/State Board (Grade 12)'],
                  ].map((row, i) => (
                    <tr key={i} style={{ background: i % 2 === 0 ? 'var(--bg-surface)' : 'var(--bg-overlay)', borderTop: '1px solid var(--border-subtle)' }}>
                      {row.map((cell, ci) => (
                        <td key={ci} style={{ padding: '11px 16px', fontFamily: ci === 0 ? "'DM Mono', monospace" : "'DM Sans', sans-serif", fontSize: '13px', color: ci === 3 ? 'var(--text-muted)' : 'var(--text-secondary)' }}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </div>

      {/* ── CTA ── */}
      <section aria-label="Apply CTA" style={{ padding: '0 24px 20px' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto', borderRadius: 'var(--radius-xl)', padding: '44px 40px', textAlign: 'center', background: 'linear-gradient(135deg,rgba(59,130,246,0.15),rgba(139,92,246,0.1) 50%,rgba(7,11,20,0.6))', border: '1px solid rgba(59,130,246,0.2)', position: 'relative', overflow: 'hidden' }}>
          <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 0%,rgba(59,130,246,0.08),transparent 70%)', pointerEvents: 'none' }} />
          <div style={{ position: 'relative', zIndex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '10px' }}>
              <Clock size={16} style={{ stroke: 'var(--accent-gold)' }} aria-hidden="true" />
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, color: 'var(--accent-gold)', fontSize: '14px' }}>{time.d} days to deadline · Feb 28, 2027</span>
            </div>
            <h2 style={{ fontSize: 'clamp(20px,3.5vw,30px)', marginBottom: '10px' }}>Secure Your Child's Seat Today</h2>
            <p style={{ fontFamily: "'DM Sans', sans-serif", color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '24px' }}>Don't let the deadline sneak up on you. Start the application now.</p>
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button className="btn btn-gold btn-lg" onClick={() => navigate('/directory')} style={{ animation: 'glowPulse 3s ease infinite' }}>
                <Zap size={15} aria-hidden="true" /> Start Application
              </button>
              <button className="btn btn-secondary btn-lg">
                <Download size={15} aria-hidden="true" /> Download Checklist PDF
              </button>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @media(max-width:640px){ #doc-grid{ grid-template-columns:1fr!important; } section[aria-label="Admission deadline"]>div>div:last-child{ flex-wrap:wrap!important; } }
      `}</style>
    </main>
  );
}
