import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router';
import {
  Star, MapPin, Phone, Mail, MessageCircle, Bookmark, Share2,
  ArrowLeft, Check, ChevronDown, ChevronUp, GitCompare, Zap,
  Navigation, Info, Users, GraduationCap, TrendingUp, Calendar,
  BookOpen, Waves, FlaskConical, Monitor, Library, Palette, Dumbbell,
  Mic2, Home as HomeIcon, Shield, Utensils, Wifi, AlertCircle,
  Sparkles, Bus, IndianRupee, ChevronsRight, Lock, Clock,
} from 'lucide-react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  mockSchools, boardGradient, boardBadgeClass,
  mockReviews, difficultyConfig,
} from '../data/mockData';
import { useCompare } from '../context/CompareContext';

// ── Constants ─────────────────────────────────────────────────
const TABS = ['Overview', 'Highlights', 'Facilities', 'Fees', 'Hostel', 'Reviews', 'Location'];

const FAC_ICONS: Record<string, React.ElementType> = {
  Library: Library, 'Computer Lab': Monitor, 'Science Lab': FlaskConical,
  'Swimming Pool': Waves, 'Sports Ground': Dumbbell, 'Art Room': Palette,
  Auditorium: Mic2, Cafeteria: Users,
};

const FAC_CATEGORY: Record<string, string> = {
  Library: 'Academic', 'Computer Lab': 'Academic', 'Science Lab': 'Academic',
  'Swimming Pool': 'Sports', 'Sports Ground': 'Sports', 'Art Room': 'Creative',
  Auditorium: 'Infrastructure', Cafeteria: 'Infrastructure',
};

// ── Helpers ───────────────────────────────────────────────────
function Stars({ value, size = 14 }: { value: number; size?: number }) {
  return (
    <div style={{ display: 'flex', gap: '2px' }}>
      {[1,2,3,4,5].map(s => <Star key={s} size={size} className={s <= Math.round(value) ? 'star-filled' : 'star-empty'} aria-hidden="true" />)}
    </div>
  );
}

function SectionHeading({ icon: Icon, title }: { icon: React.ElementType; title: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
      <div style={{ width: '36px', height: '36px', borderRadius: 'var(--radius-sm)', background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Icon size={18} style={{ stroke: 'var(--accent-blue)' }} aria-hidden="true" />
      </div>
      <h2 style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '20px', margin: 0 }}>{title}</h2>
    </div>
  );
}

// ── Overview tab ────────────────────────────────────────────
function OverviewTab({ school }: { school: ReturnType<typeof mockSchools[0]['highlights']>[number] extends string ? typeof mockSchools[0] : never }) {
  const [expand, setExpand] = useState(false);
  return (
    <div>
      <SectionHeading icon={Info} title="About the School" />
      <div className="glass-card" style={{ padding: '24px', marginBottom: '20px' }}>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '15px', lineHeight: 1.75, color: 'var(--text-secondary)', margin: 0 }}>
          {expand ? school.about : `${school.about.slice(0, 280)}…`}
        </p>
        <button onClick={() => setExpand(v => !v)} className="btn btn-ghost btn-sm" style={{ marginTop: '10px', padding: '4px 0', color: 'var(--accent-blue)' }}>
          {expand ? <><ChevronUp size={13} aria-hidden="true" /> Show Less</> : <><ChevronDown size={13} aria-hidden="true" /> Read More</>}
        </button>
      </div>

      {/* Key metrics */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '12px', marginBottom: '20px' }} id="metric-cards">
        {[
          { Icon: Users, label: 'Students', value: school.students.toLocaleString('en-IN') },
          { Icon: GraduationCap, label: 'Teachers', value: school.teachers },
          { Icon: TrendingUp, label: 'Pass Rate', value: `${school.passRate}%` },
          { Icon: Calendar, label: 'Founded', value: school.founded },
        ].map(({ Icon, label, value }) => (
          <div key={label} className="glass-card" style={{ padding: '18px', textAlign: 'center' }}>
            <Icon size={22} style={{ stroke: 'var(--accent-blue)', margin: '0 auto 10px', display: 'block' }} aria-hidden="true" />
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '22px', background: 'var(--grad-text)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', marginBottom: '4px' }}>{value}</div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '12px', color: 'var(--text-muted)' }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Principal's quote */}
      <blockquote className="glass-card" style={{ padding: '24px', position: 'relative' }}>
        <span aria-hidden="true" style={{ position: 'absolute', top: '-4px', left: '18px', fontFamily: "'DM Sans', sans-serif", fontSize: '80px', color: 'rgba(59,130,246,0.1)', lineHeight: 1 }}>"</span>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '15px', lineHeight: 1.75, fontStyle: 'italic', color: 'var(--text-secondary)', paddingTop: '16px', position: 'relative', zIndex: 1, margin: 0 }}>{school.principalMessage}</p>
        <div style={{ marginTop: '16px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ width: '38px', height: '38px', borderRadius: '50%', background: 'var(--bg-elevated)', border: '1px solid var(--border-default)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '12px', color: 'var(--accent-blue)' }}>
            {school.principal.split(' ').map(w => w[0]).join('').slice(0, 2)}
          </div>
          <div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: '14px', color: 'var(--text-primary)' }}>{school.principal}</div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '12px', color: 'var(--text-muted)' }}>Principal</div>
          </div>
        </div>
      </blockquote>
    </div>
  );
}

// ── Highlights tab ────────────────────────────────────────────
function HighlightsTab({ school }: { school: typeof mockSchools[0] }) {
  const cfg = difficultyConfig[school.admissionDifficulty];
  return (
    <div>
      <SectionHeading icon={Sparkles} title="What Makes This School Unique" />

      {/* Highlights list */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '24px' }}>
        {school.highlights.map((h, i) => (
          <div key={i} className="glass-card" style={{ padding: '18px 20px', display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'rgba(245,158,11,0.12)', border: '1px solid rgba(245,158,11,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '1px' }}>
              <Sparkles size={13} style={{ stroke: 'var(--accent-gold)' }} aria-hidden="true" />
            </div>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '15px', color: 'var(--text-primary)', lineHeight: 1.6, margin: 0 }}>{h}</p>
          </div>
        ))}
      </div>

      {/* Info grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: '12px', marginBottom: '24px' }} id="highlights-grid">
        <div className="glass-card" style={{ padding: '20px' }}>
          <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '11px', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', marginBottom: '10px' }}>Admission Difficulty</div>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', padding: '6px 12px', borderRadius: 'var(--radius-full)', background: cfg.bg, border: `1px solid ${cfg.border}`, fontFamily: "'DM Sans', sans-serif", fontSize: '14px', color: cfg.color, fontWeight: 500 }}>
            <Lock size={13} aria-hidden="true" style={{ stroke: cfg.color }} />
            {cfg.label}
          </span>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.6, marginTop: '10px', marginBottom: 0 }}>
            {school.admissionDifficulty === 'Open' ? 'Most applicants are accepted. Rolling admissions throughout the year.' : school.admissionDifficulty === 'Moderate' ? 'Standard selection process. Good performance ensures admission.' : 'High demand. Entrance test + interview required. Apply early.'}
          </p>
        </div>

        <div className="glass-card" style={{ padding: '20px' }}>
          <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '11px', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', marginBottom: '10px' }}>Relocation Friendliness</div>
          <div style={{ display: 'flex', align: 'center', gap: '8px', marginBottom: '10px' }}>
            {[...Array(10)].map((_, i) => (
              <div key={i} style={{ flex: 1, height: '6px', borderRadius: '3px', background: i < school.relocationScore ? 'var(--accent-green)' : 'var(--border-default)', transition: 'background 0.3s' }} aria-hidden="true" />
            ))}
          </div>
          <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '20px', color: 'var(--accent-green)', marginBottom: '4px' }}>{school.relocationScore}/10</div>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '13px', color: 'var(--text-muted)', margin: 0, lineHeight: 1.6 }}>
            {school.relocationScore >= 9 ? 'Excellent — dedicated support for out-of-state families.' : school.relocationScore >= 7 ? 'Good — accommodating to transfer students.' : 'Average — standard admission process applies.'}
          </p>
        </div>
      </div>

      {/* Area insights */}
      <SectionHeading icon={MapPin} title="Area Insights" />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: '10px' }}>
        {school.areaInsights.map(a => (
          <div key={a.label} className="glass-card" style={{ padding: '16px 18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '13px', color: 'var(--text-muted)' }}>{a.label}</span>
            <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '13px', color: 'var(--text-primary)', fontWeight: 500 }}>{a.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Facilities tab ────────────────────────────────────────────
function FacilitiesTab({ school }: { school: typeof mockSchools[0] }) {
  const [cat, setCat] = useState('All');
  const cats = ['All', ...Array.from(new Set(school.facilities.map(f => FAC_CATEGORY[f] || 'Other')))];
  const shown = school.facilities.filter(f => cat === 'All' || FAC_CATEGORY[f] === cat);
  return (
    <div>
      <SectionHeading icon={Dumbbell} title="Facilities" />
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '20px' }}>
        {cats.map(c => <button key={c} className={`chip ${cat === c ? 'active' : ''}`} onClick={() => setCat(c)} aria-pressed={cat === c}>{c}</button>)}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '10px' }} id="fac-grid">
        {shown.map(f => {
          const FacIcon = FAC_ICONS[f] || BookOpen;
          return (
            <div key={f} className="glass-card" style={{ padding: '20px', textAlign: 'center' }}>
              <FacIcon size={28} style={{ stroke: 'var(--accent-blue)', margin: '0 auto 10px', display: 'block' }} aria-hidden="true" />
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '13px', fontWeight: 500, color: 'var(--text-primary)' }}>{f}</div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '11px', color: 'var(--text-muted)', marginTop: '3px' }}>{FAC_CATEGORY[f] || 'Other'}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── Fees tab ──────────────────────────────────────────────────
function FeesTab({ school }: { school: typeof mockSchools[0] }) {
  const [feeView, setFeeView] = useState<'Annual' | 'Per Term'>('Annual');
  const divisor = feeView === 'Annual' ? 1 : 3;
  const fmt = (s: string) => {
    const n = parseInt(s.replace(/[^0-9]/g, ''));
    return isNaN(n) ? s : `₹${Math.round(n / divisor).toLocaleString('en-IN')}`;
  };

  return (
    <div>
      <SectionHeading icon={IndianRupee} title="Fee Structure" />
      <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
        {(['Annual', 'Per Term'] as const).map(v => <button key={v} className={`chip ${feeView === v ? 'active' : ''}`} onClick={() => setFeeView(v)} aria-pressed={feeView === v}>{v}</button>)}
      </div>

      {/* Main fee table */}
      <div style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '1px solid var(--border-subtle)', marginBottom: '20px' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }} aria-label="Tuition fee structure">
          <thead>
            <tr style={{ background: 'var(--accent-blue)' }}>
              {['Grade', 'Tuition', 'Activities', 'Transport', 'Total'].map(h => (
                <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontFamily: "'Syne', sans-serif", fontSize: '13px', fontWeight: 600, color: '#fff' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {school.feeRows.map((row, i) => (
              <tr key={row.grade} style={{ background: i % 2 === 0 ? 'var(--bg-surface)' : 'var(--bg-overlay)', borderTop: '1px solid var(--border-subtle)' }}
                onMouseEnter={e => (e.currentTarget.style.background = 'rgba(59,130,246,0.06)')}
                onMouseLeave={e => (e.currentTarget.style.background = i % 2 === 0 ? 'var(--bg-surface)' : 'var(--bg-overlay)')}
              >
                <td style={{ padding: '12px 16px', fontFamily: "'DM Sans', sans-serif", fontSize: '14px', fontWeight: 500, color: 'var(--text-primary)' }}>{row.grade}</td>
                <td style={{ padding: '12px 16px', fontFamily: "'DM Mono', monospace", fontSize: '13px', color: 'var(--text-secondary)' }}>{fmt(row.tuition)}</td>
                <td style={{ padding: '12px 16px', fontFamily: "'DM Mono', monospace", fontSize: '13px', color: 'var(--text-secondary)' }}>{fmt(row.activity)}</td>
                <td style={{ padding: '12px 16px', fontFamily: "'DM Mono', monospace", fontSize: '13px', color: 'var(--text-secondary)' }}>{fmt(row.transport)}</td>
                <td style={{ padding: '12px 16px', fontFamily: "'DM Mono', monospace", fontSize: '14px', fontWeight: 700, color: 'var(--accent-gold)' }}>{fmt(row.total)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Hidden fees warning */}
      {school.hiddenFees.length > 0 && (
        <div style={{ marginBottom: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
            <AlertCircle size={16} style={{ stroke: 'var(--accent-gold)' }} aria-hidden="true" />
            <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 600, fontSize: '15px', color: 'var(--text-primary)' }}>Additional Charges</span>
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '12px', color: 'var(--text-muted)' }}>(not included above)</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: '8px' }} id="hidden-fees-grid">
            {school.hiddenFees.map(f => (
              <div key={f.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(245,158,11,0.05)', border: '1px solid rgba(245,158,11,0.15)', borderRadius: 'var(--radius-md)', padding: '10px 14px' }}>
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '13px', color: 'var(--text-secondary)' }}>{f.label}</span>
                <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '13px', color: 'var(--accent-gold)', fontWeight: 500 }}>{f.amount}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Activity fees */}
      {school.activityFees.length > 0 && (
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
            <Dumbbell size={16} style={{ stroke: 'var(--accent-blue)' }} aria-hidden="true" />
            <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 600, fontSize: '15px', color: 'var(--text-primary)' }}>Activity & Co-curricular Fees</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {school.activityFees.map(f => (
              <div key={f.item} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)', padding: '10px 14px' }}>
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '13px', color: 'var(--text-secondary)' }}>{f.item}</span>
                <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '13px', color: 'var(--text-primary)' }}>{f.amount}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '6px', marginTop: '16px' }}>
        <Info size={12} style={{ stroke: 'var(--text-muted)', flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '12px', color: 'var(--text-muted)', fontStyle: 'italic', margin: 0, lineHeight: 1.6 }}>Fees are indicative and subject to revision. Contact school directly for current fee schedule.</p>
      </div>
    </div>
  );
}

// ── Hostel tab ────────────────────────────────────────────────
function HostelTab({ school }: { school: typeof mockSchools[0] }) {
  const h = school.hostelDetails;
  if (!h.available) {
    return (
      <div>
        <SectionHeading icon={HomeIcon} title="Hostel Facility" />
        <div className="glass-card" style={{ padding: '40px', textAlign: 'center' }}>
          <HomeIcon size={40} style={{ stroke: 'var(--text-muted)', margin: '0 auto 14px', display: 'block' }} aria-hidden="true" />
          <h3 style={{ fontSize: '18px', marginBottom: '8px' }}>No Hostel Available</h3>
          <p style={{ fontFamily: "'DM Sans', sans-serif", color: 'var(--text-muted)', fontSize: '14px', marginBottom: '20px' }}>This school does not offer residential accommodation.</p>
          <p style={{ fontFamily: "'DM Sans', sans-serif", color: 'var(--text-secondary)', fontSize: '13px', lineHeight: 1.7, maxWidth: '400px', margin: '0 auto' }}>
            If hostel is a requirement, use the filter in the directory to show schools with hostel facility, or explore the schools in our network that offer residential options.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <SectionHeading icon={HomeIcon} title="Hostel & Residential Facility" />

      {/* Stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '12px', marginBottom: '20px' }} id="hostel-stats">
        {[
          { label: 'Capacity', value: `${h.capacity} students`, Icon: Users },
          { label: 'Fee (per term)', value: h.feesTermly, Icon: IndianRupee },
          { label: 'Meals', value: h.mealsIncluded ? 'Included' : 'Not included', Icon: Utensils },
        ].map(({ label, value, Icon }) => (
          <div key={label} className="glass-card" style={{ padding: '18px', textAlign: 'center' }}>
            <Icon size={20} style={{ stroke: 'var(--accent-blue)', margin: '0 auto 8px', display: 'block' }} aria-hidden="true" />
            <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '16px', color: 'var(--text-primary)', marginBottom: '3px' }}>{value}</div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '12px', color: 'var(--text-muted)' }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Meals */}
      <div className="glass-card" style={{ padding: '20px', marginBottom: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
          <Utensils size={16} style={{ stroke: 'var(--accent-green)' }} aria-hidden="true" />
          <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 600, fontSize: '15px' }}>Meals Plan</span>
        </div>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.7, margin: 0 }}>{h.mealsPlan}</p>
      </div>

      {/* Security */}
      <div className="glass-card" style={{ padding: '20px', marginBottom: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
          <Shield size={16} style={{ stroke: 'var(--accent-blue)' }} aria-hidden="true" />
          <span style={{ fontFamily: "'Syne', sans-serif", fontWeight: 600, fontSize: '15px' }}>Security & Safety</span>
        </div>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.7, margin: 0 }}>{h.security}</p>
      </div>

      {/* Hostel facilities */}
      <div style={{ marginBottom: '16px' }}>
        <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 600, fontSize: '15px', color: 'var(--text-primary)', marginBottom: '12px' }}>Room Facilities</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {h.facilities.map(f => (
            <span key={f} style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', background: 'var(--bg-elevated)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-full)', padding: '6px 12px', fontFamily: "'DM Sans', sans-serif", fontSize: '13px', color: 'var(--text-secondary)' }}>
              <Check size={11} style={{ stroke: 'var(--accent-green)' }} aria-hidden="true" /> {f}
            </span>
          ))}
        </div>
      </div>

      {/* Rules */}
      <div>
        <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 600, fontSize: '15px', color: 'var(--text-primary)', marginBottom: '12px' }}>Hostel Rules</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {h.rules.map((r, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', background: 'var(--bg-elevated)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)', padding: '10px 14px' }}>
              <ChevronsRight size={14} style={{ stroke: 'var(--accent-gold)', flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{r}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Reviews tab ───────────────────────────────────────────────
function ReviewsTab({ school, reviews }: { school: typeof mockSchools[0]; reviews: typeof mockReviews }) {
  const avg = reviews.reduce((s, r) => s + r.rating, 0) / reviews.length;
  return (
    <div>
      <SectionHeading icon={Star} title="Parent Reviews" />

      <div className="glass-card" style={{ padding: '24px', marginBottom: '20px', display: 'flex', gap: '32px', alignItems: 'center', flexWrap: 'wrap' }}>
        <div style={{ textAlign: 'center', minWidth: '90px' }}>
          <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '48px', lineHeight: 1, background: 'var(--grad-text)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>{avg.toFixed(1)}</div>
          <div style={{ display: 'flex', justifyContent: 'center', margin: '6px 0' }}><Stars value={Math.round(avg)} /></div>
          <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '12px', color: 'var(--text-muted)' }}>{reviews.length} reviews</div>
        </div>
        <div style={{ flex: 1, minWidth: '160px' }}>
          {[5,4,3,2,1].map(star => {
            const count = reviews.filter(r => r.rating === star).length;
            const pct = reviews.length ? (count / reviews.length) * 100 : 0;
            return (
              <div key={star} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '5px' }}>
                <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '11px', color: 'var(--text-muted)', width: '8px' }}>{star}</span>
                <Star size={9} style={{ fill: '#F59E0B', stroke: 'none', flexShrink: 0 }} aria-hidden="true" />
                <div style={{ flex: 1, height: '4px', background: 'var(--border-default)', borderRadius: '2px', overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${pct}%`, background: '#F59E0B', borderRadius: '2px' }} />
                </div>
                <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '11px', color: 'var(--text-muted)', width: '14px' }}>{count}</span>
              </div>
            );
          })}
        </div>
        {/* Relocation tag */}
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '11px', color: 'var(--text-muted)', marginBottom: '4px' }}>Relocation reviews</div>
          <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '24px', color: 'var(--accent-green)' }}>{reviews.filter(r => (r as any).relocated).length}/{reviews.length}</div>
          <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '11px', color: 'var(--text-muted)' }}>from relocating families</div>
        </div>
      </div>

      {reviews.map(r => (
        <article key={r.id} className="glass-card" style={{ padding: '18px', marginBottom: '10px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: '38px', height: '38px', borderRadius: '50%', background: r.avatarColor, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '13px', color: '#fff', flexShrink: 0 }}>{r.initials}</div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: '14px', color: 'var(--text-primary)' }}>{r.author}</span>
                  {(r as any).relocated && (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.25)', borderRadius: 'var(--radius-full)', padding: '1px 7px', fontFamily: "'DM Sans', sans-serif", fontSize: '10px', color: 'var(--accent-green)' }}>
                      <Navigation size={8} aria-hidden="true" />Relocated from {(r as any).relocatedFrom}
                    </span>
                  )}
                </div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '12px', color: 'var(--text-muted)' }}>{r.date}</div>
              </div>
            </div>
            <Stars value={r.rating} size={13} />
          </div>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '14px', lineHeight: 1.65, color: 'var(--text-secondary)', margin: 0 }}>{r.text}</p>
        </article>
      ))}
    </div>
  );
}

// ── Location tab ──────────────────────────────────────────────
function LocationTab({ school }: { school: typeof mockSchools[0] }) {
  const navigate = useNavigate();
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let map: any;
    let mounted = true;
    const initMap = async () => {
      await import('leaflet/dist/leaflet.css');
      if (!mounted || !mapRef.current) return;
      delete (L.Icon.Default.prototype as any)._getIconUrl;
      map = L.map(mapRef.current, { center: [school.lat, school.lng], zoom: 14 });
      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', { subdomains: 'abcd', maxZoom: 20 }).addTo(map);
      const icon = L.divIcon({
        html: `<div style="width:24px;height:24px;border-radius:50%;background:#3B82F6;border:3px solid #fff;box-shadow:0 0 16px rgba(59,130,246,0.6);"></div>`,
        iconSize: [24, 24], iconAnchor: [12, 12], className: '',
      });
      L.marker([school.lat, school.lng], { icon }).addTo(map)
        .bindPopup(`<div style="font-family:'DM Sans',sans-serif;color:#F0F4FF;background:#131C30;padding:10px;border-radius:8px;"><strong>${school.name}</strong><br/><small>${school.address}</small></div>`, { className: 'dark-popup' });
    };
    initMap();
    return () => { mounted = false; if (map) { map.remove(); map = null; } };
  }, [school]);

  return (
    <div>
      <SectionHeading icon={MapPin} title="Location & Map" />
      <div style={{ borderRadius: 'var(--radius-lg)', overflow: 'hidden', marginBottom: '16px', border: '1px solid var(--border-default)' }}>
        <div ref={mapRef} style={{ height: '320px' }} role="application" aria-label="School location map" />
      </div>
      <div className="glass-card" style={{ padding: '16px 20px', marginBottom: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
          <MapPin size={14} style={{ stroke: 'var(--text-muted)', flexShrink: 0 }} aria-hidden="true" />
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '14px', color: 'var(--text-secondary)' }}>{school.address}</span>
        </div>
      </div>
      <button className="btn btn-primary btn-md" onClick={() => navigate(`/school/${school.id}/transport`)} style={{ width: '100%', justifyContent: 'center' }}>
        <Bus size={15} aria-hidden="true" /> Plan Commute & Transport <ArrowLeft size={15} style={{ transform: 'rotate(180deg)' }} aria-hidden="true" />
      </button>
    </div>
  );
}

// ── Main page ─────────────────────────────────────────────────
export default function SchoolDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const school = mockSchools.find(s => s.id === id) || mockSchools[0];
  const { addToCompare, removeFromCompare, isInCompare } = useCompare();
  const inCompare = isInCompare(school.id);

  const [activeTab, setActiveTab] = useState('Overview');
  const [stickyNav, setStickyNav] = useState(false);
  const [saved, setSaved] = useState(false);

  const reviews = (() => {
    const r = mockReviews.filter(x => x.schoolId === school.id);
    return r.length ? r : mockReviews;
  })();

  useEffect(() => {
    const onScroll = () => setStickyNav(window.scrollY > 340);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { window.scrollTo(0, 0); }, [id]);

  const scrollToTab = (tab: string) => {
    setActiveTab(tab);
    document.getElementById('tab-content')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const diffCfg = difficultyConfig[school.admissionDifficulty];

  return (
    <div className="page-enter" style={{ background: 'var(--bg-base)', minHeight: '100vh', paddingTop: '68px', paddingBottom: '80px' }}>

      {/* ── Hero Banner ── */}
      <header style={{ background: 'var(--bg-surface)', borderBottom: '1px solid var(--border-subtle)', position: 'relative', overflow: 'hidden' }}>
        <div aria-hidden="true" style={{ position: 'absolute', right: '-20px', top: '50%', transform: 'translateY(-50%)', fontFamily: "'Syne', sans-serif", fontSize: 'clamp(120px,18vw,320px)', fontWeight: 800, color: 'rgba(255,255,255,0.02)', userSelect: 'none', lineHeight: 1 }}>
          {school.name[0]}
        </div>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '32px 56px' }}>
          <button onClick={() => navigate(-1)} className="btn btn-secondary btn-sm" style={{ marginBottom: '22px' }}>
            <ArrowLeft size={14} aria-hidden="true" /> Back
          </button>

          <div style={{ display: 'grid', gridTemplateColumns: '190px 1fr', gap: '28px', alignItems: 'start' }} id="detail-hero">
            {/* Thumbnail */}
            <div style={{ width: '190px', height: '150px', borderRadius: 'var(--radius-md)', background: boardGradient[school.board], display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden', flexShrink: 0 }}>
              <span style={{ fontFamily: "'Syne', sans-serif", fontSize: '72px', fontWeight: 800, color: 'rgba(255,255,255,0.18)', userSelect: 'none' }} aria-hidden="true">{school.name[0]}</span>
              <div style={{ position: 'absolute', bottom: '10px', left: '10px', display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
                <span className={boardBadgeClass[school.board] || 'badge badge-cbse'} style={{ fontSize: '10px' }}><BookOpen size={9} aria-hidden="true" />{school.board}</span>
              </div>
            </div>

            <div>
              {/* Meta */}
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '10px' }}>
                {[{ icon: Calendar, label: `Est. ${school.founded}` }, { icon: Users, label: school.type }, { icon: GraduationCap, label: school.gender }].map(b => (
                  <span key={b.label} className="badge badge-meta" style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}><b.icon size={11} aria-hidden="true" />{b.label}</span>
                ))}
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '3px 8px', borderRadius: 'var(--radius-full)', background: diffCfg.bg, border: `1px solid ${diffCfg.border}`, fontFamily: "'DM Sans', sans-serif", fontSize: '11px', color: diffCfg.color }}><Lock size={10} aria-hidden="true" style={{ stroke: diffCfg.color }} />{school.admissionDifficulty}</span>
              </div>

              <h1 style={{ fontSize: 'clamp(22px,3.5vw,36px)', fontWeight: 800, marginBottom: '8px' }}>{school.name}</h1>

              <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: 'var(--text-secondary)', fontSize: '13px', fontFamily: "'DM Sans', sans-serif", marginBottom: '12px' }}>
                <MapPin size={13} aria-hidden="true" />{school.address}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '18px', flexWrap: 'wrap' }}>
                <Stars value={school.rating} size={16} />
                <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '18px', color: 'var(--text-primary)' }}>{school.rating}</span>
                <button onClick={() => scrollToTab('Reviews')} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '13px', color: 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline' }}>{school.reviewCount} reviews</button>
                <span style={{ color: 'var(--border-default)' }}>·</span>
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '13px', color: 'var(--accent-green)' }}>Relocation {school.relocationScore}/10</span>
              </div>

              {/* Actions */}
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <a href={`tel:${school.phone}`} className="btn btn-secondary btn-md" style={{ textDecoration: 'none' }}><Phone size={14} aria-hidden="true" />Contact</a>
                <button className="btn btn-gold btn-md" onClick={() => navigate('/admission')} style={{ animation: 'glowPulse 3s ease infinite' }}><Zap size={14} aria-hidden="true" />Apply Now</button>
                <button className="btn btn-secondary btn-md" onClick={() => navigate(`/school/${school.id}/transport`)}><Navigation size={14} aria-hidden="true" />Commute</button>
                <button className="btn-icon" onClick={() => setSaved(v => !v)} aria-pressed={saved} aria-label={saved ? 'Remove bookmark' : 'Bookmark'}>
                  <Bookmark size={15} style={{ fill: saved ? 'var(--accent-blue)' : 'none', stroke: saved ? 'var(--accent-blue)' : 'var(--text-secondary)' }} aria-hidden="true" />
                </button>
                <button className="btn-icon" aria-label="Share"><Share2 size={15} aria-hidden="true" /></button>
                <button className="btn-icon" onClick={() => inCompare ? removeFromCompare(school.id) : addToCompare(school.id)} aria-pressed={inCompare} aria-label="Compare" style={inCompare ? { borderColor: 'var(--accent-blue)', color: 'var(--accent-blue)' } : {}}>
                  <GitCompare size={15} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ── Sticky Tabs ── */}
      {stickyNav && (
        <nav aria-label="Detail sections" style={{ position: 'fixed', top: '58px', left: 0, right: 0, zIndex: 80, background: 'rgba(7,11,20,0.92)', backdropFilter: 'blur(24px) saturate(150%)', borderBottom: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'center' }}>
          <div style={{ display: 'flex', overflowX: 'auto', padding: '0 24px' }}>
            {TABS.map(tab => (
              <button key={tab} onClick={() => scrollToTab(tab)} aria-current={activeTab === tab ? 'true' : undefined} style={{ background: 'none', border: 'none', padding: '13px 18px', cursor: 'pointer', fontFamily: "'Syne', sans-serif", fontWeight: activeTab === tab ? 600 : 400, fontSize: '13px', color: activeTab === tab ? 'var(--text-primary)' : 'var(--text-muted)', borderBottom: activeTab === tab ? '2px solid var(--accent-blue)' : '2px solid transparent', transition: 'all var(--duration-fast) var(--ease)', whiteSpace: 'nowrap' }}>
                {tab}
                {tab === 'Hostel' && school.hostel && <span style={{ marginLeft: '5px', width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent-green)', display: 'inline-block' }} aria-hidden="true" />}
              </button>
            ))}
          </div>
        </nav>
      )}

      {/* ── Inline tab bar (always visible) ── */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 56px' }}>
        <div style={{ display: 'flex', borderBottom: '1px solid var(--border-subtle)', overflowX: 'auto', marginTop: '24px' }} role="tablist" aria-label="School detail tabs">
          {TABS.map(tab => (
            <button key={tab} role="tab" aria-selected={activeTab === tab} onClick={() => setActiveTab(tab)} style={{ background: 'none', border: 'none', padding: '12px 20px', cursor: 'pointer', fontFamily: "'Syne', sans-serif", fontWeight: activeTab === tab ? 600 : 400, fontSize: '14px', color: activeTab === tab ? 'var(--text-primary)' : 'var(--text-muted)', borderBottom: activeTab === tab ? '2px solid var(--accent-blue)' : '2px solid transparent', marginBottom: '-1px', transition: 'all var(--duration-fast) var(--ease)', whiteSpace: 'nowrap' }}>
              {tab}
              {tab === 'Hostel' && school.hostel && <span style={{ marginLeft: '6px', width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent-green)', display: 'inline-block' }} aria-hidden="true" />}
            </button>
          ))}
        </div>
      </div>

      {/* ── Content ── */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '32px 56px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '32px', alignItems: 'start' }} id="detail-content">
          {/* Tab content */}
          <div id="tab-content" aria-live="polite">
            {activeTab === 'Overview'    && <OverviewTab school={school as any} />}
            {activeTab === 'Highlights'  && <HighlightsTab school={school} />}
            {activeTab === 'Facilities'  && <FacilitiesTab school={school} />}
            {activeTab === 'Fees'        && <FeesTab school={school} />}
            {activeTab === 'Hostel'      && <HostelTab school={school} />}
            {activeTab === 'Reviews'     && <ReviewsTab school={school} reviews={reviews as any} />}
            {activeTab === 'Location'    && <LocationTab school={school} />}
          </div>

          {/* Sticky sidebar */}
          <aside id="detail-sidebar" style={{ position: 'sticky', top: '100px' }} aria-label="Quick info">
            <div className="glass-card" style={{ padding: '22px', marginBottom: '14px' }}>
              <div style={{ textAlign: 'center', marginBottom: '18px', paddingBottom: '18px', borderBottom: '1px solid var(--border-subtle)' }}>
                <div style={{ fontFamily: "'DM Mono', monospace", fontSize: '26px', color: 'var(--accent-green)' }}>₹{school.feesLabel}</div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '11px', color: 'var(--text-muted)' }}>Annual Tuition Fee</div>
              </div>

              {[
                { Icon: Users, label: 'Students', value: school.students.toLocaleString('en-IN') },
                { Icon: GraduationCap, label: 'Teachers', value: school.teachers },
                { Icon: TrendingUp, label: 'Pass Rate', value: `${school.passRate}%` },
                { Icon: BookOpen, label: 'Board', value: school.board },
                { Icon: HomeIcon, label: 'Hostel', value: school.hostel ? 'Available' : 'Not available' },
                { Icon: Bus, label: 'Routes', value: school.transport ? `${school.transportRouteCount} routes` : 'N/A' },
              ].map(({ Icon, label, value }) => (
                <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '9px 0', borderBottom: '1px solid var(--border-subtle)' }}>
                  <Icon size={14} style={{ stroke: 'var(--text-muted)', flexShrink: 0 }} aria-hidden="true" />
                  <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '12px', color: 'var(--text-muted)', flex: 1 }}>{label}</span>
                  <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '13px', fontWeight: 500, color: label === 'Hostel' && school.hostel ? 'var(--accent-green)' : 'var(--text-primary)' }}>{value}</span>
                </div>
              ))}

              <div style={{ marginTop: '18px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <a href={`tel:${school.phone}`} className="btn btn-secondary btn-md" style={{ textDecoration: 'none', justifyContent: 'center' }}><Phone size={14} aria-hidden="true" />{school.phone}</a>
                <a href={`https://wa.me/${school.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="btn btn-md" style={{ textDecoration: 'none', justifyContent: 'center', background: 'rgba(37,211,102,0.12)', border: '1px solid rgba(37,211,102,0.3)', color: '#25D366' }}><MessageCircle size={14} aria-hidden="true" />WhatsApp</a>
                <button className="btn btn-gold btn-md" style={{ justifyContent: 'center', animation: 'glowPulse 3s ease infinite' }} onClick={() => navigate('/admission')}><Zap size={14} aria-hidden="true" />Apply Now</button>
              </div>
            </div>

            {/* Quick tab nav */}
            <div className="glass-card" style={{ padding: '16px' }}>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '11px', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', marginBottom: '10px' }}>Jump to section</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                {TABS.map(tab => (
                  <button key={tab} onClick={() => setActiveTab(tab)} style={{ display: 'flex', alignItems: 'center', gap: '8px', background: activeTab === tab ? 'rgba(59,130,246,0.08)' : 'none', border: activeTab === tab ? '1px solid rgba(59,130,246,0.2)' : '1px solid transparent', borderRadius: 'var(--radius-sm)', padding: '7px 10px', cursor: 'pointer', fontFamily: "'DM Sans', sans-serif", fontSize: '13px', color: activeTab === tab ? 'var(--accent-blue)' : 'var(--text-muted)', transition: 'all var(--duration-fast) var(--ease)', textAlign: 'left' }}>
                    <ChevronsRight size={12} aria-hidden="true" />{tab}
                    {tab === 'Hostel' && school.hostel && <span style={{ marginLeft: 'auto', width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent-green)' }} aria-hidden="true" />}
                  </button>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>

      <style>{`
        @media(max-width:1100px){ #detail-content{ grid-template-columns:1fr!important; } #detail-sidebar{ position:static!important; } #detail-hero{ grid-template-columns:1fr!important; } }
        @media(max-width:640px){ #metric-cards{ grid-template-columns:1fr 1fr!important; } #fac-grid{ grid-template-columns:1fr 1fr!important; } #hostel-stats{ grid-template-columns:1fr!important; } #highlights-grid{ grid-template-columns:1fr!important; } #hidden-fees-grid{ grid-template-columns:1fr!important; } div[style*="padding: 32px 56px"]{ padding:24px!important; } }
        @media(max-width:768px){ header>div{ padding:24px!important; } }
      `}</style>
    </div>
  );
}