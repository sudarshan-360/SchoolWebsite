import { useNavigate } from 'react-router';
import { Star, MapPin, Check, X as XIcon, ArrowLeft, GitCompare } from 'lucide-react';
import { useCompare } from '../context/CompareContext';
import { mockSchools, boardGradient, boardBadgeClass } from '../data/mockData';
import { useTranslation } from 'react-i18next';

const BOOL_KEYS = ['hostel', 'transport'];

function getIndicator(key: string, value: any, schools: typeof mockSchools) {
  if (BOOL_KEYS.includes(key)) return null;
  const vals = schools.map(s => (s as any)[key]);
  if (key === 'rating' || key === 'passRate') {
    return value === Math.max(...vals.map(Number)) ? 'green' : null;
  }
  if (key === 'feesAnnual' || key === 'feesLabel') {
    const fees = schools.map(s => s.feesAnnual);
    const idx = schools.findIndex(s => (s as any)[key] === value);
    if (idx === -1) return null;
    const fee = schools[idx].feesAnnual;
    return fee === Math.min(...fees) ? 'green' : fee === Math.max(...fees) ? 'red' : null;
  }
  return null;
}

export default function Compare() {
  const { compareList, removeFromCompare, clearCompare } = useCompare();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const schools = compareList.map(id => mockSchools.find(s => s.id === id)).filter(Boolean) as typeof mockSchools;

  const ROWS = [
    { labelKey: 'compare.board',      key: 'board' },
    { labelKey: 'compare.city',       key: 'city' },
    { labelKey: 'compare.type',       key: 'type' },
    { labelKey: 'compare.gender',     key: 'gender' },
    { labelKey: 'compare.founded',    key: 'founded' },
    { labelKey: 'compare.rating',     key: 'rating' },
    { labelKey: 'compare.annualFees', key: 'feesLabel' },
    { labelKey: 'compare.students',   key: 'students' },
    { labelKey: 'compare.teachers',   key: 'teachers' },
    { labelKey: 'compare.passRate',   key: 'passRate' },
    { labelKey: 'compare.hostel',     key: 'hostel' },
    { labelKey: 'compare.transport',  key: 'transport' },
  ];

  if (schools.length === 0) {
    return (
      <main className="page-enter" style={{ background: 'var(--bg-base)', minHeight: '100vh', paddingTop: '68px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '20px', textAlign: 'center', padding: '68px 24px' }}>
        <GitCompare size={52} style={{ stroke: 'var(--text-muted)', margin: '0 auto' }} aria-hidden="true" />
        <h1 style={{ fontSize: '28px' }}>{t('compare.noSchools')}</h1>
        <p style={{ fontFamily: "'DM Sans', sans-serif", color: 'var(--text-muted)', fontSize: '16px' }}>{t('compare.addSchools')}</p>
        <button className="btn btn-primary btn-md" onClick={() => navigate('/directory')}>{t('compare.goDirectory')} <ArrowLeft size={14} style={{ transform: 'rotate(180deg)' }} aria-hidden="true" /></button>
      </main>
    );
  }

  if (schools.length === 1) {
    return (
      <main className="page-enter" style={{ background: 'var(--bg-base)', minHeight: '100vh', paddingTop: '68px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '20px', textAlign: 'center', padding: '68px 24px' }}>
        <GitCompare size={52} style={{ stroke: 'var(--accent-blue)', margin: '0 auto' }} aria-hidden="true" />
        <h1 style={{ fontSize: '28px' }}>{t('compare.addSchools')}</h1>
        <p style={{ fontFamily: "'DM Sans', sans-serif", color: 'var(--text-muted)', fontSize: '16px' }}>{t('compare.noSchools')}</p>
        <button className="btn btn-primary btn-md" onClick={() => navigate('/directory')}>{t('compare.goDirectory')}</button>
      </main>
    );
  }

  return (
    <main className="page-enter" style={{ background: 'var(--bg-base)', minHeight: '100vh', paddingTop: '68px', paddingBottom: '80px' }}>
      {/* Header */}
      <header style={{ background: 'var(--bg-surface)', borderBottom: '1px solid var(--border-subtle)', padding: '24px 56px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <button onClick={() => navigate(-1)} className="btn btn-secondary btn-sm" style={{ marginBottom: '16px' }}>
            <ArrowLeft size={14} aria-hidden="true" /> {t('compare.back')}
          </button>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '12px' }}>
            <div>
              <h1 style={{ fontSize: 'clamp(22px,3.5vw,32px)', margin: 0 }}>{t('compare.title')}</h1>
              <p style={{ fontFamily: "'DM Sans', sans-serif", color: 'var(--text-muted)', fontSize: '14px', marginTop: '4px' }}>
                Comparing {schools.length} school{schools.length > 1 ? 's' : ''} side by side
              </p>
            </div>
            <button onClick={clearCompare} className="btn btn-secondary btn-sm">
              <XIcon size={13} aria-hidden="true" /> {t('compare.clear')}
            </button>
          </div>
        </div>
      </header>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '32px 56px' }}>
        {/* School header cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: `200px repeat(${schools.length},1fr)`,
          gap: '12px', marginBottom: '12px',
        }} id="compare-grid">
          <div />

          {schools.map(school => (
            <article key={school.id} className="glass-card" style={{ overflow: 'hidden', position: 'relative' }}>
              <button
                onClick={() => removeFromCompare(school.id)}
                className="btn-icon"
                aria-label={`${t('compare.remove')} ${school.name}`}
                style={{ position: 'absolute', top: '10px', right: '10px', width: '28px', height: '28px', zIndex: 1, background: 'rgba(7,11,20,0.6)' }}
              >
                <XIcon size={13} aria-hidden="true" />
              </button>

              <div style={{ height: '100px', background: boardGradient[school.board], display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                <span style={{ fontFamily: "'Syne', sans-serif", fontSize: '44px', fontWeight: 800, color: 'rgba(255,255,255,0.18)', userSelect: 'none' }} aria-hidden="true">
                  {school.name[0]}
                </span>
                <div style={{ position: 'absolute', bottom: '8px', left: '10px' }}>
                  <span className={boardBadgeClass[school.board] || 'badge badge-cbse'} style={{ fontSize: '10px' }}>
                    {school.board}
                  </span>
                </div>
              </div>

              <div style={{ padding: '14px 16px' }}>
                <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '14px', color: 'var(--text-primary)', marginBottom: '4px', lineHeight: 1.3 }}>{school.name}</h2>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--text-muted)', fontSize: '12px', marginBottom: '10px' }}>
                  <MapPin size={11} aria-hidden="true" />{school.city}
                </div>
                <div style={{ display: 'flex', gap: '2px', marginBottom: '10px' }}>
                  {[1,2,3,4,5].map(s => (
                    <Star key={s} size={11} className={s <= Math.round(school.rating) ? 'star-filled' : 'star-empty'} aria-hidden="true" />
                  ))}
                  <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '11px', color: 'var(--text-primary)', marginLeft: '4px' }}>{school.rating}</span>
                </div>
                <button className="btn btn-primary btn-sm" style={{ width: '100%', justifyContent: 'center', fontSize: '12px' }} onClick={() => navigate(`/school/${school.id}`)}>
                  {t('compare.viewDetails')}
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Comparison table */}
        <div className="glass-card" style={{ overflow: 'hidden' }}>
          {ROWS.map((row, i) => {
            const isBool = BOOL_KEYS.includes(row.key);
            return (
              <div
                key={row.key}
                style={{
                  display: 'grid',
                  gridTemplateColumns: `200px repeat(${schools.length},1fr)`,
                  gap: '12px', padding: '14px 20px',
                  background: i % 2 === 0 ? 'transparent' : 'var(--bg-overlay)',
                  borderBottom: i < ROWS.length - 1 ? '1px solid var(--border-subtle)' : 'none',
                  alignItems: 'center',
                }}
                id="compare-row"
              >
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '13px', fontWeight: 500, color: 'var(--text-muted)' }}>{t(row.labelKey as any)}</div>

                {schools.map(school => {
                  const val = (school as any)[row.key];
                  const indicator = getIndicator(row.key, val, schools);

                  if (isBool) {
                    return (
                      <div key={school.id} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        {val
                          ? <Check size={16} style={{ stroke: 'var(--accent-green)', flexShrink: 0 }} aria-label={t('compare.yes')} />
                          : <XIcon size={16} style={{ stroke: 'var(--text-muted)', opacity: 0.4, flexShrink: 0 }} aria-label={t('compare.no')} />
                        }
                        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '13px', color: val ? 'var(--accent-green)' : 'var(--text-muted)' }}>
                          {val ? t('compare.yes') : t('compare.no')}
                        </span>
                      </div>
                    );
                  }

                  return (
                    <div key={school.id}>
                      <span style={{
                        display: 'inline-block',
                        fontFamily: row.key === 'feesLabel' || row.key === 'rating' || row.key === 'passRate' || row.key === 'students' ? "'DM Mono', monospace" : "'DM Sans', sans-serif",
                        fontSize: '13px',
                        color: indicator === 'green' ? 'var(--accent-green)' : indicator === 'red' ? 'var(--accent-red)' : 'var(--text-primary)',
                        background: indicator === 'green' ? 'rgba(16,185,129,0.1)' : indicator === 'red' ? 'rgba(239,68,68,0.08)' : 'transparent',
                        border: indicator ? `1px solid ${indicator === 'green' ? 'rgba(16,185,129,0.25)' : 'rgba(239,68,68,0.2)'}` : 'none',
                        borderRadius: indicator ? 'var(--radius-sm)' : '0',
                        padding: indicator ? '3px 8px' : '0',
                        fontWeight: indicator ? 600 : 400,
                        transition: 'all var(--duration-fast) var(--ease)',
                      }}>
                        {row.key === 'students' ? Number(val).toLocaleString('en-IN')
                          : row.key === 'passRate' ? `${val}%`
                          : row.key === 'feesLabel' ? `₹${val}`
                          : String(val)}
                      </span>
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>

        {/* Legend */}
        <div style={{ display: 'flex', gap: '20px', marginTop: '16px', flexWrap: 'wrap' }}>
          {[
            { color: 'var(--accent-green)', bg: 'rgba(16,185,129,0.1)',  border: 'rgba(16,185,129,0.25)', label: t('compare.best') },
            { color: 'var(--accent-red)',   bg: 'rgba(239,68,68,0.08)', border: 'rgba(239,68,68,0.2)',   label: t('compare.mostExpensive') },
          ].map(item => (
            <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontFamily: "'DM Sans', sans-serif", fontSize: '12px', color: 'var(--text-muted)' }}>
              <div style={{ width: '24px', height: '14px', background: item.bg, border: `1px solid ${item.border}`, borderRadius: 'var(--radius-sm)' }} aria-hidden="true" />
              {item.label}
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media(max-width:768px){
          #compare-grid, #compare-row { grid-template-columns: 120px repeat(${schools.length},1fr) !important; }
          div[style*="padding: 32px 56px"] { padding: 24px !important; }
          header[style*="padding: 24px 56px"] { padding: 24px !important; }
        }
      `}</style>
    </main>
  );
}