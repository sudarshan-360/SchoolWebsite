import { useState } from 'react';
import { useNavigate } from 'react-router';
import {
  Zap, ChevronRight, ChevronLeft, Check, X, Sparkles,
  RotateCcw, ArrowRight, Star, MapPin, BookOpen,
} from 'lucide-react';
import { mockSchools, smartMatchQuestions, boardGradient, boardBadgeClass } from '../data/mockData';

interface Props {
  onClose: () => void;
}

const BUDGET_MAP: Record<string, [number, number]> = {
  'Under ₹50,000': [0, 50000],
  '₹50,000–₹1,50,000': [50000, 150000],
  '₹1,50,000–₹3,00,000': [150000, 300000],
  'Above ₹3,00,000': [300000, Infinity],
};

export function SmartMatchWizard({ onClose }: Props) {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({});
  const [results, setResults] = useState<typeof mockSchools | null>(null);

  const q = smartMatchQuestions[step];
  const totalSteps = smartMatchQuestions.length;

  const toggleOption = (option: string) => {
    const q = smartMatchQuestions[step];
    if (q.type === 'single') {
      setAnswers(prev => ({ ...prev, [q.id]: option }));
    } else {
      const current = (answers[q.id] as string[]) || [];
      const updated = current.includes(option) ? current.filter(x => x !== option) : [...current, option];
      setAnswers(prev => ({ ...prev, [q.id]: updated }));
    }
  };

  const isSelected = (option: string) => {
    const val = answers[q.id];
    if (!val) return false;
    if (Array.isArray(val)) return val.includes(option);
    return val === option;
  };

  const canProceed = () => {
    const val = answers[q.id];
    if (!val) return false;
    if (Array.isArray(val)) return val.length > 0;
    return true;
  };

  const computeMatches = () => {
    const city = answers['city'] as string;
    const board = answers['board'] as string;
    const budget = answers['budget'] as string;
    const priorities = (answers['priority'] as string[]) || [];

    const [minFee, maxFee] = BUDGET_MAP[budget] || [0, Infinity];

    const scored = mockSchools.map(school => {
      let score = 0;
      // City match
      if (school.city === city) score += 30;
      // Board match
      if (board !== 'No preference' && school.board === board) score += 20;
      else if (board === 'No preference') score += 10;
      // Budget
      if (school.feesAnnual >= minFee && school.feesAnnual <= maxFee) score += 20;
      // Priorities
      if (priorities.includes('Hostel availability') && school.hostel) score += 10;
      if (priorities.includes('Strong academics') && school.passRate >= 97) score += 8;
      if (priorities.includes('Sports facilities') && school.facilities.includes('Sports Ground')) score += 6;
      if (priorities.includes('Low fees') && school.feesAnnual < 100000) score += 10;
      if (priorities.includes('Relocation-friendly') && school.relocationScore >= 8) score += 10;
      if (priorities.includes('Transport coverage') && school.transportRouteCount >= 4) score += 8;
      // Rating boost
      score += school.rating * 2;
      return { school, score };
    });

    const top = scored
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map(x => x.school);

    setResults(top);
  };

  const handleNext = () => {
    if (step < totalSteps - 1) {
      setStep(s => s + 1);
    } else {
      computeMatches();
    }
  };

  const handleBack = () => {
    if (results) { setResults(null); }
    else { setStep(s => Math.max(0, s - 1)); }
  };

  const reset = () => { setStep(0); setAnswers({}); setResults(null); };

  const progressPct = ((step + 1) / totalSteps) * 100;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Smart Match School Finder"
      onClick={e => e.target === e.currentTarget && onClose()}
      style={{
        position: 'fixed', inset: 0, zIndex: 2000,
        background: 'rgba(7,11,20,0.88)',
        backdropFilter: 'blur(16px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '24px',
        animation: 'fadeUp 0.25s var(--ease)',
      }}
    >
      <div
        className="glass"
        style={{
          width: '100%', maxWidth: '560px',
          borderRadius: 'var(--radius-xl)',
          overflow: 'hidden',
          boxShadow: 'var(--shadow-lg)',
        }}
      >
        {/* Header */}
        <div style={{ padding: '24px 28px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'rgba(59,130,246,0.15)', border: '1px solid rgba(59,130,246,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Zap size={18} style={{ stroke: 'var(--accent-blue)' }} aria-hidden="true" />
            </div>
            <div>
              <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '16px', color: 'var(--text-primary)' }}>Smart Match</div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '12px', color: 'var(--text-muted)' }}>
                {results ? '3 schools matched for you' : `Step ${step + 1} of ${totalSteps}`}
              </div>
            </div>
          </div>
          <button onClick={onClose} className="btn-icon" aria-label="Close Smart Match">
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        {/* Progress bar */}
        {!results && (
          <div style={{ padding: '16px 28px 0' }}>
            <div style={{ height: '3px', background: 'var(--border-default)', borderRadius: '2px', overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${progressPct}%`, background: 'var(--grad-blue)', borderRadius: '2px', transition: 'width 0.4s var(--ease)' }} aria-hidden="true" />
            </div>
          </div>
        )}

        <div style={{ padding: '28px' }}>
          {results ? (
            /* ── Results ── */
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
                <Sparkles size={18} style={{ stroke: 'var(--accent-gold)' }} aria-hidden="true" />
                <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '18px', color: 'var(--text-primary)' }}>Your Top Matches</span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px' }}>
                {results.map((school, i) => (
                  <button
                    key={school.id}
                    onClick={() => { navigate(`/school/${school.id}`); onClose(); }}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '14px',
                      background: 'var(--bg-elevated)', border: '1px solid var(--border-default)',
                      borderRadius: 'var(--radius-md)', padding: '14px 16px', cursor: 'pointer',
                      transition: 'all var(--duration-fast) var(--ease)', textAlign: 'left', width: '100%',
                    }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--accent-blue)'; (e.currentTarget as HTMLElement).style.transform = 'translateX(4px)'; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-default)'; (e.currentTarget as HTMLElement).style.transform = 'none'; }}
                  >
                    {/* Rank badge */}
                    <div style={{
                      width: '32px', height: '32px', borderRadius: '50%', flexShrink: 0,
                      background: i === 0 ? 'var(--grad-gold)' : i === 1 ? 'var(--grad-blue)' : 'var(--bg-surface)',
                      border: i === 2 ? '1px solid var(--border-default)' : 'none',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '13px',
                      color: i < 2 ? 'var(--text-inverse)' : 'var(--text-muted)',
                    }}>#{i + 1}</div>

                    {/* Thumbnail */}
                    <div style={{ width: '40px', height: '40px', borderRadius: 'var(--radius-sm)', background: boardGradient[school.board], flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '16px', color: 'rgba(255,255,255,0.7)' }} aria-hidden="true">{school.name[0]}</span>
                    </div>

                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '14px', color: 'var(--text-primary)', marginBottom: '3px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{school.name}</div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '3px', color: 'var(--text-muted)', fontSize: '12px', fontFamily: "'DM Sans', sans-serif" }}>
                          <MapPin size={10} aria-hidden="true" />{school.city}
                        </div>
                        <span className={boardBadgeClass[school.board] || 'badge badge-cbse'} style={{ fontSize: '10px' }}>
                          <BookOpen size={8} aria-hidden="true" />{school.board}
                        </span>
                      </div>
                    </div>

                    <div style={{ textAlign: 'right', flexShrink: 0 }}>
                      <div style={{ fontFamily: "'DM Mono', monospace", fontSize: '13px', color: 'var(--accent-green)', marginBottom: '2px' }}>₹{school.feesLabel}</div>
                      <div style={{ display: 'flex', gap: '1px' }}>
                        {[1,2,3,4,5].map(s => (
                          <Star key={s} size={9} className={s <= Math.round(school.rating) ? 'star-filled' : 'star-empty'} aria-hidden="true" />
                        ))}
                      </div>
                    </div>
                    <ArrowRight size={14} style={{ stroke: 'var(--text-muted)', flexShrink: 0 }} aria-hidden="true" />
                  </button>
                ))}
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <button onClick={reset} className="btn btn-secondary btn-sm" style={{ flex: 1, justifyContent: 'center' }}>
                  <RotateCcw size={13} aria-hidden="true" /> Retake Quiz
                </button>
                <button onClick={() => { navigate('/directory'); onClose(); }} className="btn btn-primary btn-sm" style={{ flex: 1, justifyContent: 'center' }}>
                  View All Schools <ArrowRight size={13} aria-hidden="true" />
                </button>
              </div>
            </div>
          ) : (
            /* ── Question ── */
            <div>
              <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '19px', color: 'var(--text-primary)', marginBottom: '6px', lineHeight: 1.3 }}>
                {q.question}
              </h2>
              {q.type === 'multi' && (
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '13px', color: 'var(--text-muted)', marginBottom: '18px' }}>Select all that apply</p>
              )}
              {q.type === 'single' && <div style={{ height: '16px' }} />}

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '28px' }}>
                {q.options.map(opt => {
                  const sel = isSelected(opt);
                  return (
                    <button
                      key={opt}
                      onClick={() => toggleOption(opt)}
                      aria-pressed={sel}
                      style={{
                        display: 'inline-flex', alignItems: 'center', gap: '6px',
                        padding: '9px 16px', borderRadius: 'var(--radius-full)',
                        border: sel ? '1px solid var(--accent-blue)' : '1px solid var(--border-default)',
                        background: sel ? 'rgba(59,130,246,0.12)' : 'var(--bg-elevated)',
                        color: sel ? 'var(--text-primary)' : 'var(--text-secondary)',
                        fontFamily: "'DM Sans', sans-serif", fontSize: '14px', fontWeight: sel ? 500 : 400,
                        cursor: 'pointer', transition: 'all var(--duration-fast) var(--ease)',
                      }}
                    >
                      {sel && <Check size={12} style={{ stroke: 'var(--accent-blue)' }} aria-hidden="true" />}
                      {opt}
                    </button>
                  );
                })}
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                {step > 0 && (
                  <button onClick={handleBack} className="btn btn-secondary btn-md">
                    <ChevronLeft size={15} aria-hidden="true" /> Back
                  </button>
                )}
                <button
                  onClick={handleNext}
                  disabled={!canProceed()}
                  className="btn btn-primary btn-md"
                  style={{ flex: 1, justifyContent: 'center', opacity: canProceed() ? 1 : 0.4, pointerEvents: canProceed() ? 'auto' : 'none' }}
                >
                  {step === totalSteps - 1 ? (
                    <><Zap size={15} aria-hidden="true" /> Find My Schools</>
                  ) : (
                    <>Next <ChevronRight size={15} aria-hidden="true" /></>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
