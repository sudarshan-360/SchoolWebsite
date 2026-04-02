import { useNavigate } from 'react-router';
import { X, GitCompare } from 'lucide-react';
import { useCompare } from '../context/CompareContext';
import { mockSchools, boardGradient } from '../data/mockData';
import { useTranslation } from 'react-i18next';

export function CompareBar() {
  const { compareList, removeFromCompare, clearCompare } = useCompare();
  const navigate = useNavigate();
  const { t } = useTranslation();

  if (compareList.length === 0) return null;

  const schools = compareList.map(id => mockSchools.find(s => s.id === id)).filter(Boolean);

  return (
    <div
      role="region"
      aria-label="Compare schools bar"
      style={{
        position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 900,
        background: 'var(--bg-elevated)',
        backdropFilter: 'blur(24px)',
        borderTop: '1px solid var(--border-default)',
        padding: '16px 40px',
        display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', gap: '16px',
        animation: 'compareSlideUp 0.3s var(--ease)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flex: 1, overflowX: 'auto', minWidth: 0 }}>
        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '14px', color: 'var(--text-muted)', whiteSpace: 'nowrap', flexShrink: 0 }}>
          {t('compareBar.selectUp')}
        </span>

        {schools.map(school => school && (
          <div
            key={school.id}
            style={{
              display: 'flex', alignItems: 'center', gap: '10px',
              background: 'var(--bg-surface)', border: '1px solid var(--border-default)',
              borderRadius: 'var(--radius-full)',
              padding: '6px 14px 6px 6px', flexShrink: 0,
            }}
          >
            {/* Circular thumbnail */}
            <div style={{
              width: '36px', height: '36px', borderRadius: '50%', flexShrink: 0,
              background: boardGradient[school.board],
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: "'Syne', sans-serif", fontSize: '11px', fontWeight: 800,
              color: 'rgba(255,255,255,0.9)',
            }}>
              {school.shortName}
            </div>
            <span style={{
              fontFamily: "'DM Sans', sans-serif", fontSize: '13px',
              fontWeight: 500, color: 'var(--text-primary)', whiteSpace: 'nowrap',
            }}>
              {school.name}
            </span>
            <button
              onClick={() => removeFromCompare(school.id)}
              aria-label={`Remove ${school.name} from comparison`}
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                color: 'var(--text-muted)', display: 'flex', alignItems: 'center',
                padding: '2px', borderRadius: '50%',
                transition: 'color var(--duration-fast) var(--ease)',
              }}
              onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent-red)')}
              onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
            >
              <X size={13} aria-hidden="true" />
            </button>
          </div>
        ))}

        {/* Empty slots */}
        {Array.from({ length: 3 - compareList.length }).map((_, i) => (
          <div
            key={i}
            style={{
              width: '36px', height: '36px', borderRadius: '50%', flexShrink: 0,
              border: '2px dashed var(--border-default)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
            aria-hidden="true"
          >
            <span style={{ color: 'var(--text-muted)', fontSize: '16px', lineHeight: 1 }}>+</span>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: '10px', flexShrink: 0 }}>
        <button
          className="btn btn-secondary btn-sm"
          onClick={clearCompare}
          aria-label="Clear all schools from comparison"
        >
          {t('compareBar.clearAll')}
        </button>
        <button
          className="btn btn-gold btn-sm"
          onClick={() => navigate('/compare')}
          disabled={compareList.length < 2}
          aria-label="Compare selected schools"
          style={{ opacity: compareList.length < 2 ? 0.5 : 1, pointerEvents: compareList.length < 2 ? 'none' : 'auto' }}
        >
          <GitCompare size={14} aria-hidden="true" />
          {t('compareBar.compareNow')}
        </button>
      </div>
    </div>
  );
}