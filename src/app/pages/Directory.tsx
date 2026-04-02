import { useState, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router';
import {
  Search, LayoutList, LayoutGrid, Star, MapPin, Bookmark,
  GitCompare, X, ChevronDown, ChevronUp, ArrowRight, Check,
  BookOpen, Home as HomeIcon, SlidersHorizontal, Zap, TrendingUp,
  Building2, Users, Filter, Sparkles, Navigation, Bus,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { mockSchools, boardGradient, boardBadgeClass, difficultyConfig, School } from '../data/mockData';
import { useCompare } from '../context/CompareContext';
import { SmartMatchWizard } from '../components/SmartMatchWizard';

const BOARDS = ['CBSE', 'ICSE', 'State Board', 'IB'];
const CITIES = ['Chennai', 'Pune', 'Bangalore', 'Mumbai', 'Delhi', 'Hyderabad', 'Kolkata'];
const SORTS = ['Relevance', 'Rating ↓', 'Fees: Low → High', 'Fees: High → Low', 'Relocation Score'];

// ── Mini helpers ──────────────────────────────────────────────
function StarRow({ value, count }: { value: number; count?: number }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
      {[1,2,3,4,5].map(s => (
        <Star key={s} size={12} className={s <= Math.round(value) ? 'star-filled' : 'star-empty'} aria-hidden="true" />
      ))}
      <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '12px', color: 'var(--text-primary)', marginLeft: '2px' }}>{value}</span>
      {count !== undefined && <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '11px', color: 'var(--text-muted)' }}>({count})</span>}
    </div>
  );
}

function DiffBadge({ d }: { d: School['admissionDifficulty'] }) {
  const cfg = difficultyConfig[d];
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '2px 8px', borderRadius: 'var(--radius-full)', background: cfg.bg, border: `1px solid ${cfg.border}`, fontFamily: "'DM Sans', sans-serif", fontSize: '11px', color: cfg.color }}>
      <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: cfg.color, display: 'inline-block' }} aria-hidden="true" />
      {d}
    </span>
  );
}

function RelocationBadge({ score }: { score: number }) {
  const color = score >= 9 ? '#10B981' : score >= 7 ? '#F59E0B' : '#8A94AD';
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontFamily: "'DM Mono', monospace", fontSize: '11px', color }}>
      <Navigation size={10} aria-hidden="true" style={{ stroke: color }} />
      Relocation {score}/10
    </span>
  );
}

// ── List Card ─────────────────────────────────────────────────
function ListCard({ school }: { school: School }) {
  const navigate = useNavigate();
  const { addToCompare, removeFromCompare, isInCompare } = useCompare();
  const inCompare = isInCompare(school.id);
  const [saved, setSaved] = useState(false);

  return (
    <article
      className="glass-card"
      style={{ display: 'flex', marginBottom: '10px', cursor: 'pointer', overflow: 'hidden', padding: 0 }}
      onClick={() => navigate(`/school/${school.id}`)}
    >
      {/* Thumbnail */}
      <div style={{ width: '120px', minWidth: '120px', background: boardGradient[school.board], display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', position: 'relative' }}>
        <span style={{ fontFamily: "'Syne', sans-serif", fontSize: '44px', fontWeight: 800, color: 'rgba(255,255,255,0.18)', userSelect: 'none' }} aria-hidden="true">{school.name[0]}</span>
        {school.relocationScore >= 8 && (
          <div style={{ position: 'absolute', bottom: '8px', left: 0, right: 0, textAlign: 'center' }}>
            <span style={{ background: 'rgba(16,185,129,0.85)', borderRadius: '3px', padding: '2px 6px', fontFamily: "'DM Sans', sans-serif", fontSize: '9px', fontWeight: 600, color: '#fff', letterSpacing: '0.05em' }}>
              RELOC. FRIENDLY
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div style={{ flex: 1, padding: '16px 20px', display: 'flex', gap: '16px', alignItems: 'flex-start', minWidth: 0, flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: '200px' }}>
          {/* Name + badges */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '5px', flexWrap: 'wrap' }}>
            <h3 style={{ fontFamily: "'Syne', sans-serif", fontSize: '16px', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>{school.name}</h3>
            <span className={boardBadgeClass[school.board] || 'badge badge-cbse'} style={{ fontSize: '11px' }}><BookOpen size={9} aria-hidden="true" />{school.board}</span>
            {school.hostel && <span className="badge badge-warn" style={{ fontSize: '11px' }}><HomeIcon size={9} aria-hidden="true" />Hostel</span>}
            <DiffBadge d={school.admissionDifficulty} />
          </div>

          {/* Location */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--text-secondary)', fontSize: '13px', fontFamily: "'DM Sans', sans-serif", marginBottom: '8px' }}>
            <MapPin size={12} aria-hidden="true" />{school.area}, {school.city}, {school.state}
          </div>

          {/* Rating */}
          <div style={{ marginBottom: '8px' }}>
            <StarRow value={school.rating} count={school.reviewCount} />
          </div>

          {/* Highlights snippet */}
          {school.highlights[0] && (
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '5px', marginBottom: '8px' }}>
              <Sparkles size={12} style={{ stroke: 'var(--accent-gold)', flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '12px', color: 'var(--text-muted)', lineHeight: 1.5 }}>{school.highlights[0]}</span>
            </div>
          )}

          {/* Facility chips */}
          <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
            {school.facilities.slice(0, 4).map(f => (
              <span key={f} style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-full)', padding: '2px 8px', fontFamily: "'DM Sans', sans-serif", fontSize: '11px', color: 'var(--text-muted)' }}>{f}</span>
            ))}
          </div>
        </div>

        {/* Right column */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '10px', flexShrink: 0 }}>
          <div>
            <div style={{ fontFamily: "'DM Mono', monospace", fontSize: '16px', color: 'var(--accent-green)', textAlign: 'right' }}>₹{school.feesLabel}</div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '11px', color: 'var(--text-muted)', textAlign: 'right' }}>/year · {school.type}</div>
          </div>
          <RelocationBadge score={school.relocationScore} />
          {school.transport && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontFamily: "'DM Sans', sans-serif", fontSize: '11px', color: 'var(--text-muted)' }}>
              <Bus size={11} aria-hidden="true" />{school.transportRouteCount} bus routes
            </div>
          )}
          <button className="btn btn-primary btn-sm" onClick={e => { e.stopPropagation(); navigate(`/school/${school.id}`); }} aria-label={`View details for ${school.name}`}>
            View Details <ArrowRight size={13} aria-hidden="true" />
          </button>
          <div style={{ display: 'flex', gap: '6px' }}>
            <button
              className="btn btn-secondary btn-sm"
              onClick={e => { e.stopPropagation(); inCompare ? removeFromCompare(school.id) : addToCompare(school.id); }}
              aria-pressed={inCompare}
              style={inCompare ? { borderColor: 'var(--accent-blue)', color: 'var(--accent-blue)' } : {}}
            >
              <GitCompare size={12} aria-hidden="true" />{inCompare ? 'Added' : 'Compare'}
            </button>
            <button className="btn-icon" style={{ width: '32px', height: '32px' }} onClick={e => { e.stopPropagation(); setSaved(v => !v); }} aria-pressed={saved} aria-label={saved ? 'Unsave' : 'Save school'}>
              <Bookmark size={13} style={{ fill: saved ? 'var(--accent-blue)' : 'none', stroke: saved ? 'var(--accent-blue)' : 'var(--text-muted)' }} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

// ── Grid Card (flip) ──────────────────────────────────────────
function GridCard({ school }: { school: School }) {
  const navigate = useNavigate();
  const { addToCompare, removeFromCompare, isInCompare } = useCompare();
  const inCompare = isInCompare(school.id);

  return (
    <div className="flip-card" style={{ height: '300px' }}>
      <div className="flip-card-inner">
        {/* Front */}
        <article className="flip-card-front glass-card" style={{ cursor: 'pointer', overflow: 'hidden', padding: 0 }} onClick={() => navigate(`/school/${school.id}`)}>
          <div style={{ height: '110px', background: boardGradient[school.board], display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
            <span style={{ fontFamily: "'Syne', sans-serif", fontSize: '48px', fontWeight: 800, color: 'rgba(255,255,255,0.15)' }} aria-hidden="true">{school.name[0]}</span>
            <div style={{ position: 'absolute', bottom: '8px', left: '10px', display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
              <span className={boardBadgeClass[school.board] || 'badge badge-cbse'} style={{ fontSize: '10px' }}>{school.board}</span>
              {school.hostel && <span className="badge badge-warn" style={{ fontSize: '10px' }}>Hostel</span>}
            </div>
          </div>
          <div style={{ padding: '14px 16px' }}>
            <h3 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '14px', color: 'var(--text-primary)', marginBottom: '4px' }}>{school.name}</h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--text-muted)', fontSize: '12px', fontFamily: "'DM Sans', sans-serif", marginBottom: '8px' }}>
              <MapPin size={10} aria-hidden="true" />{school.city} · {school.area}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <div style={{ display: 'flex', gap: '2px' }}>
                {[1,2,3,4,5].map(s => <Star key={s} size={10} className={s <= Math.round(school.rating) ? 'star-filled' : 'star-empty'} aria-hidden="true" />)}
              </div>
              <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '12px', color: 'var(--accent-green)' }}>₹{school.feesLabel}</span>
            </div>
            <DiffBadge d={school.admissionDifficulty} />
          </div>
          <div style={{ position: 'absolute', bottom: '12px', right: '12px', fontFamily: "'DM Sans', sans-serif", fontSize: '10px', color: 'var(--text-muted)', opacity: 0.5 }}>Hover for stats</div>
        </article>

        {/* Back */}
        <div className="flip-card-back glass-card" style={{ padding: '18px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, color: 'var(--text-primary)', fontSize: '13px', marginBottom: '12px', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '8px' }}>Quick Stats</div>
            {[
              { label: 'Students',   value: school.students.toLocaleString('en-IN') },
              { label: 'Pass Rate',  value: `${school.passRate}%` },
              { label: 'Founded',    value: school.founded },
              { label: 'Reloc. Score', value: `${school.relocationScore}/10` },
            ].map(s => (
              <div key={s.label} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '7px' }}>
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '12px', color: 'var(--text-muted)' }}>{s.label}</span>
                <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '12px', color: 'var(--text-primary)' }}>{s.value}</span>
              </div>
            ))}
            {school.highlights[0] && (
              <div style={{ marginTop: '8px', background: 'rgba(59,130,246,0.07)', borderRadius: 'var(--radius-sm)', padding: '8px 10px' }}>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '11px', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                  <Sparkles size={10} style={{ stroke: 'var(--accent-gold)', marginRight: '4px' }} aria-hidden="true" />
                  {school.highlights[0]}
                </div>
              </div>
            )}
          </div>
          <div style={{ display: 'flex', gap: '7px', marginTop: '10px' }}>
            <button className="btn btn-primary btn-sm" style={{ flex: 1, justifyContent: 'center' }} onClick={() => navigate(`/school/${school.id}`)}>View</button>
            <button className="btn-icon" style={{ width: '32px', height: '32px' }} onClick={() => inCompare ? removeFromCompare(school.id) : addToCompare(school.id)} aria-pressed={inCompare} aria-label="Toggle compare" style2={inCompare ? { borderColor: 'var(--accent-blue)' } : {}}>
              <GitCompare size={13} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── City Cluster bar ──────────────────────────────────────────
function CityCluster({ active, onChange }: { active: string; onChange: (c: string) => void }) {
  const counts = CITIES.reduce((acc, c) => { acc[c] = mockSchools.filter(s => s.city === c).length; return acc; }, {} as Record<string, number>);
  return (
    <div style={{ display: 'flex', gap: '6px', overflowX: 'auto', paddingBottom: '4px' }} role="group" aria-label="Filter by city">
      <button className={`chip ${active === '' ? 'active' : ''}`} onClick={() => onChange('')}>All Cities</button>
      {CITIES.map(c => (
        <button key={c} className={`chip ${active === c ? 'active' : ''}`} onClick={() => onChange(active === c ? '' : c)} style={{ gap: '5px' }}>
          {c}
          <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '10px', opacity: 0.7 }}>{counts[c]}</span>
        </button>
      ))}
    </div>
  );
}

// ── Sidebar ───────────────────────────────────────────────────
function Sidebar({ boards, onBoard, maxFees, onMaxFees, hostel, onHostel, hostelOnly, onHostelOnly, reloc, onReloc, onReset }: any) {
  const [openB, setOpenB] = useState(true);
  const [openF, setOpenF] = useState(true);
  const [openO, setOpenO] = useState(true);

  const Acc = ({ title, open, onToggle, children }: any) => (
    <div style={{ marginBottom: '20px' }}>
      <button onClick={onToggle} aria-expanded={open} style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'none', border: 'none', cursor: 'pointer', padding: '0 0 10px', borderBottom: '1px solid var(--border-subtle)', fontFamily: "'DM Sans', sans-serif", fontSize: '11px', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)' }}>
        {title}
        <ChevronDown size={14} style={{ stroke: 'var(--text-muted)', transition: 'transform 200ms', transform: open ? 'rotate(180deg)' : 'none' }} aria-hidden="true" />
      </button>
      {open && <div style={{ marginTop: '12px' }}>{children}</div>}
    </div>
  );

  return (
    <aside aria-label="Filters" className="glass" style={{ borderRadius: 'var(--radius-lg)', padding: '24px', position: 'sticky', top: '84px', height: 'fit-content' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '22px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <SlidersHorizontal size={16} style={{ stroke: 'var(--text-primary)' }} aria-hidden="true" />
          <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '16px' }}>Filters</span>
        </div>
        <button onClick={onReset} className="btn btn-ghost btn-sm" style={{ color: 'var(--text-muted)', fontSize: '12px' }}>
          <X size={12} aria-hidden="true" /> Clear All
        </button>
      </div>

      <Acc title="Board Type" open={openB} onToggle={() => setOpenB(v => !v)}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {BOARDS.map(b => (
            <label key={b} className={`pill-filter ${boards.includes(b) ? 'active' : ''}`} style={{ cursor: 'pointer' }}>
              <input type="checkbox" checked={boards.includes(b)} onChange={() => onBoard(b)} style={{ display: 'none' }} />
              {boards.includes(b) ? <Check size={12} style={{ stroke: 'var(--accent-blue)' }} aria-hidden="true" /> : <div style={{ width: '12px', height: '12px', borderRadius: '50%', border: '1px solid var(--border-default)' }} aria-hidden="true" />}
              <span style={{ flex: 1, fontFamily: "'DM Sans', sans-serif", fontSize: '13px' }}>{b}</span>
              <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '11px', color: 'var(--text-muted)' }}>{mockSchools.filter(s => s.board === b).length}</span>
            </label>
          ))}
        </div>
      </Acc>

      <Acc title="Max Annual Fees" open={openF} onToggle={() => setOpenF(v => !v)}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
          <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '11px', color: 'var(--text-muted)' }}>₹0</span>
          <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '12px', color: 'var(--accent-green)' }}>₹{(maxFees / 1000).toFixed(0)}K</span>
        </div>
        <input type="range" min={0} max={500000} step={10000} value={maxFees} onChange={e => onMaxFees(Number(e.target.value))} style={{ width: '100%', accentColor: 'var(--accent-blue)' }} aria-label="Maximum annual fees" />
      </Acc>

      <Acc title="Preferences" open={openO} onToggle={() => setOpenO(v => !v)}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {[
            { key: 'hostel', label: 'Hostel Available', Icon: HomeIcon, val: hostel, toggle: () => onHostel(!hostel) },
            { key: 'reloc', label: 'Relocation Friendly (8+)', Icon: Navigation, val: reloc, toggle: () => onReloc(!reloc) },
          ].map(item => (
            <label key={item.key} className={`pill-filter ${item.val ? 'active' : ''}`} style={{ cursor: 'pointer' }}>
              <input type="checkbox" checked={item.val} onChange={item.toggle} style={{ display: 'none' }} />
              {item.val ? <Check size={12} style={{ stroke: 'var(--accent-blue)' }} aria-hidden="true" /> : <item.Icon size={12} style={{ stroke: 'var(--text-muted)' }} aria-hidden="true" />}
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '13px' }}>{item.label}</span>
            </label>
          ))}
        </div>
      </Acc>
    </aside>
  );
}

// ── Page ──────────────────────────────────────────────────────
export default function Directory() {
  const [sp] = useSearchParams();
  const [query, setQuery] = useState(sp.get('q') || '');
  const [cityFilter, setCityFilter] = useState(sp.get('city') || '');
  const [boards, setBoards] = useState<string[]>(sp.get('board') ? [sp.get('board')!] : []);
  const [maxFees, setMaxFees] = useState(500000);
  const [hostel, setHostel] = useState(false);
  const [hostelOnly, setHostelOnly] = useState(false);
  const [relocFriendly, setRelocFriendly] = useState(false);
  const [sort, setSort] = useState('Relevance');
  const [view, setView] = useState<'list' | 'grid'>('list');
  const [showWizard, setShowWizard] = useState(false);
  const navigate = useNavigate();

  const toggle = (arr: string[], val: string, set: (v: string[]) => void) =>
    set(arr.includes(val) ? arr.filter(x => x !== val) : [...arr, val]);

  const reset = () => { setBoards([]); setCityFilter(''); setMaxFees(500000); setHostel(false); setHostelOnly(false); setRelocFriendly(false); setQuery(''); };

  const filtered = useMemo(() => {
    let arr = [...mockSchools];
    if (query) arr = arr.filter(s => s.name.toLowerCase().includes(query.toLowerCase()) || s.city.toLowerCase().includes(query.toLowerCase()) || s.board.toLowerCase().includes(query.toLowerCase()) || s.area.toLowerCase().includes(query.toLowerCase()));
    if (cityFilter) arr = arr.filter(s => s.city === cityFilter);
    if (boards.length) arr = arr.filter(s => boards.includes(s.board));
    arr = arr.filter(s => s.feesAnnual <= maxFees);
    if (hostel) arr = arr.filter(s => s.hostel);
    if (relocFriendly) arr = arr.filter(s => s.relocationScore >= 8);
    if (sort === 'Rating ↓') arr = [...arr].sort((a, b) => b.rating - a.rating);
    if (sort === 'Fees: Low → High') arr = [...arr].sort((a, b) => a.feesAnnual - b.feesAnnual);
    if (sort === 'Fees: High → Low') arr = [...arr].sort((a, b) => b.feesAnnual - a.feesAnnual);
    if (sort === 'Relocation Score') arr = [...arr].sort((a, b) => b.relocationScore - a.relocationScore);
    return arr;
  }, [query, cityFilter, boards, maxFees, hostel, relocFriendly, sort]);

  const activeFilterCount = boards.length + (hostel ? 1 : 0) + (relocFriendly ? 1 : 0) + (maxFees < 500000 ? 1 : 0) + (cityFilter ? 1 : 0);

  return (
    <main className="page-enter" style={{ background: 'var(--bg-base)', minHeight: '100vh', paddingBottom: '120px' }}>

      {/* ── Page Header ── */}
      <header style={{ background: 'var(--bg-surface)', borderBottom: '1px solid var(--border-subtle)', paddingTop: '88px', paddingBottom: '20px' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 56px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '16px', flexWrap: 'wrap', marginBottom: '20px' }}>
            <div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '12px', color: 'var(--text-muted)', marginBottom: '4px' }}>Home / Schools</div>
              <h1 style={{ fontSize: 'clamp(22px,3vw,28px)', margin: 0 }}>School Directory</h1>
              <p style={{ fontFamily: "'DM Sans', sans-serif", color: 'var(--text-muted)', fontSize: '14px', marginTop: '4px' }}>
                Verified schools across India for relocating families
              </p>
            </div>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <button
                className="btn btn-gold btn-sm"
                onClick={() => setShowWizard(true)}
                style={{ animation: 'glowPulse 3s ease infinite' }}
              >
                <Zap size={14} aria-hidden="true" /> Smart Match
              </button>
              <div className="glass" style={{ borderRadius: 'var(--radius-full)', padding: '6px 16px', fontSize: '13px', color: 'var(--text-secondary)', fontFamily: "'DM Sans', sans-serif", display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Building2 size={13} aria-hidden="true" />
                {filtered.length} schools
              </div>
            </div>
          </div>

          {/* City cluster tabs */}
          <CityCluster active={cityFilter} onChange={setCityFilter} />
        </div>
      </header>

      {/* ── Toolbar ── */}
      <div style={{ background: 'var(--bg-base)', borderBottom: '1px solid var(--border-subtle)', padding: '12px 56px', position: 'sticky', top: '58px', zIndex: 50 }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          {/* Search */}
          <div style={{ flex: 1, minWidth: '200px', display: 'flex', alignItems: 'center', gap: '8px', background: 'var(--bg-elevated)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-full)', padding: '8px 16px' }}>
            <Search size={15} style={{ stroke: 'var(--text-muted)', flexShrink: 0 }} aria-hidden="true" />
            <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search by name, city, board, area..." aria-label="Search schools" style={{ background: 'none', border: 'none', color: 'var(--text-primary)', fontSize: '14px', flex: 1, minWidth: 0, fontFamily: "'DM Sans', sans-serif" }} />
            {query && <button onClick={() => setQuery('')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', lineHeight: 1, padding: 0 }}><X size={13} aria-hidden="true" /></button>}
          </div>

          {/* Sort */}
          <select value={sort} onChange={e => setSort(e.target.value)} aria-label="Sort schools" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-full)', color: 'var(--text-secondary)', padding: '8px 14px', fontSize: '13px', fontFamily: "'DM Sans', sans-serif", cursor: 'pointer' }}>
            {SORTS.map(s => <option key={s} value={s} style={{ background: 'var(--bg-elevated)' }}>{s}</option>)}
          </select>

          {/* Active filter count */}
          {activeFilterCount > 0 && (
            <span style={{ background: 'rgba(59,130,246,0.15)', border: '1px solid rgba(59,130,246,0.3)', borderRadius: 'var(--radius-full)', padding: '4px 10px', fontFamily: "'DM Mono', monospace", fontSize: '12px', color: 'var(--accent-blue)' }}>
              {activeFilterCount} filter{activeFilterCount > 1 ? 's' : ''} active
            </span>
          )}

          {/* View toggle */}
          <div role="group" aria-label="View mode" style={{ display: 'flex', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
            {[{ mode: 'list' as const, Icon: LayoutList, label: 'List view' }, { mode: 'grid' as const, Icon: LayoutGrid, label: 'Grid view' }].map(({ mode, Icon, label }) => (
              <button key={mode} onClick={() => setView(mode)} aria-pressed={view === mode} aria-label={label} style={{ padding: '8px 14px', background: view === mode ? 'var(--bg-elevated)' : 'none', border: 'none', cursor: 'pointer', color: view === mode ? 'var(--accent-blue)' : 'var(--text-muted)', display: 'flex', alignItems: 'center', transition: 'all var(--duration-fast) var(--ease)' }}>
                <Icon size={16} aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Main Layout ── */}
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '24px 56px', display: 'grid', gridTemplateColumns: '280px 1fr', gap: '24px', alignItems: 'start' }} id="dir-layout">
        <Sidebar
          boards={boards} onBoard={(b: string) => toggle(boards, b, setBoards)}
          maxFees={maxFees} onMaxFees={setMaxFees}
          hostel={hostel} onHostel={setHostel}
          hostelOnly={hostelOnly} onHostelOnly={setHostelOnly}
          reloc={relocFriendly} onReloc={setRelocFriendly}
          onReset={reset}
        />

        <div>
          {/* City insight banner */}
          {cityFilter && (() => {
            const school = mockSchools.find(s => s.city === cityFilter);
            const insights = school?.areaInsights;
            if (!insights) return null;
            return (
              <div style={{ background: 'rgba(59,130,246,0.06)', border: '1px solid rgba(59,130,246,0.15)', borderRadius: 'var(--radius-lg)', padding: '16px 20px', marginBottom: '16px', display: 'flex', gap: '20px', flexWrap: 'wrap', alignItems: 'center' }}>
                <div>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '11px', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--accent-blue)', marginBottom: '4px' }}>
                    {cityFilter} at a glance
                  </div>
                  <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                    {insights.map(i => (
                      <div key={i.label}>
                        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '11px', color: 'var(--text-muted)' }}>{i.label}: </span>
                        <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '12px', color: 'var(--text-primary)' }}>{i.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <button onClick={() => setCityFilter('')} className="btn-icon" style={{ marginLeft: 'auto' }} aria-label="Clear city filter"><X size={14} aria-hidden="true" /></button>
              </div>
            );
          })()}

          {filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '80px 20px' }}>
              <Search size={48} style={{ stroke: 'var(--text-muted)', margin: '0 auto 16px', display: 'block' }} aria-hidden="true" />
              <h2 style={{ fontSize: '22px', marginBottom: '8px' }}>No schools found</h2>
              <p style={{ fontFamily: "'DM Sans', sans-serif", color: 'var(--text-muted)', fontSize: '15px' }}>Try adjusting your filters or search.</p>
              <button className="btn btn-primary btn-md" onClick={reset} style={{ marginTop: '20px' }}>Reset Filters</button>
            </div>
          ) : view === 'list' ? (
            filtered.map(s => <ListCard key={s.id} school={s} />)
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '14px' }} id="grid-view">
              {filtered.map(s => <GridCard key={s.id} school={s} />)}
            </div>
          )}
        </div>
      </div>

      {showWizard && <SmartMatchWizard onClose={() => setShowWizard(false)} />}

      <style>{`
        @media(max-width:1100px){ #dir-layout{ grid-template-columns:1fr!important; padding:24px!important; } aside[aria-label="Filters"]{ position:static!important; } }
        @media(max-width:768px){ header>div{ padding:0 24px!important; } div[style*="padding: 12px 56px"]{ padding:12px 24px!important; } }
        @media(max-width:640px){ #grid-view{ grid-template-columns:1fr 1fr!important; } }
      `}</style>
    </main>
  );
}