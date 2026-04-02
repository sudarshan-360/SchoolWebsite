import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import {
  Search, Star, MapPin, ChevronsDown, ArrowRight,
  Zap, GitCompare, FileUp, Navigation,
  Building2, Landmark, Home as HomeIcon, BookOpen,
  Users, Globe, GraduationCap,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { LANGUAGES } from '../i18n';
import { mockSchools, boardGradient, boardBadgeClass } from '../data/mockData';

// ── Intersection Observer reveal ──────────────────────────────
function useScrollReveal() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('animated'); }),
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    );
    document.querySelectorAll('.animate-ready').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

// ── Typewriter hook ───────────────────────────────────────────
const PHRASES = [
  'Search CBSE schools in Chennai...',
  'Find schools with hostel in Bangalore...',
  'Compare IB schools near Mylapore...',
  'Government schools with great facilities...',
];

function useTypewriter(phrases: string[], speed = 72) {
  const [text, setText] = useState('');
  const [pi, setPi] = useState(0);
  const [ci, setCi] = useState(0);
  const [del, setDel] = useState(false);
  useEffect(() => {
    const cur = phrases[pi];
    const t = setTimeout(() => {
      if (!del) {
        if (ci < cur.length) { setText(cur.slice(0, ci + 1)); setCi(i => i + 1); }
        else setTimeout(() => setDel(true), 2000);
      } else {
        if (ci > 0) { setText(cur.slice(0, ci - 1)); setCi(i => i - 1); }
        else { setDel(false); setPi(i => (i + 1) % phrases.length); }
      }
    }, del ? 36 : speed);
    return () => clearTimeout(t);
  }, [ci, del, pi, phrases, speed]);
  return text;
}

// ── Counter hook ──────────────────────────────────────────────
function useCounter(target: number, duration = 1200) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => { if (entries[0].isIntersecting && !started) setStarted(true); },
      { threshold: 0.5 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [started]);
  useEffect(() => {
    if (!started) return;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const e = 1 - Math.pow(1 - p, 3);
      setCount(Math.floor(e * target));
      if (p < 1) requestAnimationFrame(tick); else setCount(target);
    };
    requestAnimationFrame(tick);
  }, [started, target, duration]);
  return { count, ref };
}

// ── Star Rating ───────────────────────────────────────────────
function StarRating({ value, count }: { value: number; count?: number }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
      {[1, 2, 3, 4, 5].map(s => (
        <Star
          key={s} size={13}
          className={s <= Math.round(value) ? 'star-filled' : 'star-empty'}
          aria-hidden="true"
        />
      ))}
      <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '13px', color: 'var(--text-primary)', marginLeft: '4px' }}>{value}</span>
      {count !== undefined && (
        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '12px', color: 'var(--text-muted)' }}>({count})</span>
      )}
    </div>
  );
}

// ── BoardBadge ────────────────────────────────────────────────
function BoardBadge({ board }: { board: string }) {
  return (
    <span className={boardBadgeClass[board] || 'badge badge-cbse'}>
      <BookOpen size={11} aria-hidden="true" />
      {board}
    </span>
  );
}

// ══════════════════════════════════════════════════════════════
//   HERO
// ══════════════════════════════════════════════════════════════
const CHIPS = [
  { label: 'CBSE',       Icon: BookOpen },
  { label: 'ICSE',       Icon: BookOpen },
  { label: 'State Board',Icon: Landmark },
  { label: 'IB',         Icon: BookOpen },
  { label: 'Government', Icon: Building2 },
  { label: 'With Hostel',Icon: HomeIcon },
];

function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef(0);
  const typeText = useTypewriter(PHRASES);
  const [activeChip, setActiveChip] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const { t } = useTranslation();

  // Particle canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener('resize', resize);
    type P = { x: number; y: number; r: number; vx: number; vy: number; o: number };
    const pts: P[] = Array.from({ length: 80 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 1.6 + 0.3,
      vx: (Math.random() - 0.5) * 0.2,
      vy: (Math.random() - 0.5) * 0.2,
      o: Math.random() * 0.4 + 0.1,
    }));
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pts.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width)  p.vx = -p.vx;
        if (p.y < 0 || p.y > canvas.height) p.vy = -p.vy;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(59,130,246,${p.o})`;
        ctx.fill();
      });
      animRef.current = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(animRef.current); window.removeEventListener('resize', resize); };
  }, []);

  const handleSearch = () => {
    const p = new URLSearchParams();
    if (query) p.set('q', query);
    if (activeChip) p.set('board', activeChip);
    navigate(`/directory?${p}`);
  };

  return (
    <section
      aria-label="Hero — search for schools"
      style={{
        minHeight: '100vh', position: 'relative', overflow: 'hidden',
        background: 'var(--grad-hero)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}
    >
      {/* Animated mesh blobs */}
      <div aria-hidden="true" style={{ position: 'absolute', inset: 0, zIndex: 1, overflow: 'hidden' }}>
        <div style={{
          position: 'absolute', width: '72vw', height: '72vw', borderRadius: '50%',
          background: 'radial-gradient(circle,rgba(59,130,246,0.16) 0%,transparent 70%)',
          top: '-22%', left: '-12%', animation: 'meshFloat1 14s ease infinite alternate', opacity: 0.6,
        }} />
        <div style={{
          position: 'absolute', width: '60vw', height: '60vw', borderRadius: '50%',
          background: 'radial-gradient(circle,rgba(99,60,180,0.12) 0%,transparent 70%)',
          top: '8%', right: '-15%', animation: 'meshFloat2 18s ease infinite alternate', opacity: 0.6,
        }} />
        <div style={{
          position: 'absolute', width: '50vw', height: '50vw', borderRadius: '50%',
          background: 'radial-gradient(circle,rgba(20,148,166,0.08) 0%,transparent 70%)',
          bottom: '-12%', left: '28%', animation: 'meshFloat3 22s ease infinite alternate', opacity: 0.6,
        }} />
        {/* Grain */}
        <div style={{
          position: 'absolute', inset: 0, opacity: 0.035, pointerEvents: 'none',
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }} />
      </div>

      {/* Particle canvas */}
      <canvas ref={canvasRef} aria-hidden="true" style={{ position: 'absolute', inset: 0, zIndex: 2 }} />

      {/* Content */}
      <div
        style={{
          position: 'relative', zIndex: 3,
          maxWidth: '860px', width: '100%',
          margin: '0 auto', padding: '120px 24px 80px',
          textAlign: 'center',
        }}
      >
        {/* Eyebrow */}
        <div
          className="animate-ready"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            border: '1px solid var(--border-strong)',
            background: 'var(--bg-overlay)',
            borderRadius: 'var(--radius-full)',
            padding: '6px 16px', marginBottom: '28px',
            animation: 'fadeUp 0.6s var(--ease) both',
          }}
        >
          <Zap size={12} style={{ stroke: 'var(--accent-gold)' }} aria-hidden="true" />
          <span style={{
            fontFamily: "'DM Sans', sans-serif", fontSize: '12px', fontWeight: 500,
            color: 'var(--text-secondary)', letterSpacing: '0.05em',
          }}>
            {t('hero.badge')}
          </span>
        </div>

        {/* Headline */}
        <h1 style={{ marginBottom: '16px', animation: 'fadeUp 0.7s var(--ease) 0.1s both' }}>
          <span style={{ display: 'block', fontSize: 'clamp(38px,6vw,56px)', fontWeight: 800, color: 'var(--text-primary)' }}>
            {t('hero.title1')}
          </span>
          <span className="gradient-text" style={{ display: 'block', fontSize: 'clamp(38px,6vw,56px)', fontWeight: 800 }}>
            {t('hero.title2')}
          </span>
        </h1>

        {/* Subheadline */}
        <p style={{
          fontSize: '17px', lineHeight: 1.5, color: 'var(--text-secondary)',
          maxWidth: '580px', margin: '0 auto 36px',
          animation: 'fadeUp 0.7s var(--ease) 0.2s both',
        }}>
          {t('hero.subtitle')}
        </p>

        {/* Search bar */}
        <div style={{ animation: 'fadeUp 0.7s var(--ease) 0.3s both', maxWidth: '640px', margin: '0 auto 16px' }}>
          <div
            className="glass"
            style={{
              display: 'flex', alignItems: 'center', gap: '12px',
              borderRadius: 'var(--radius-full)', padding: '8px 8px 8px 20px',
              transition: 'border-color var(--duration-fast) var(--ease), box-shadow var(--duration-fast) var(--ease)',
            }}
            onFocusCapture={e => {
              (e.currentTarget as HTMLElement).style.borderColor = 'var(--accent-blue)';
              (e.currentTarget as HTMLElement).style.boxShadow = '0 0 0 3px var(--accent-blue-glow)';
            }}
            onBlurCapture={e => {
              (e.currentTarget as HTMLElement).style.borderColor = '';
              (e.currentTarget as HTMLElement).style.boxShadow = '';
            }}
          >
            <Search size={18} style={{ stroke: 'var(--text-muted)', flexShrink: 0 }} aria-hidden="true" />
            <input
              value={query}
              onChange={e => setQuery(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSearch()}
              placeholder={typeText || 'Search for schools...'}
              aria-label="Search for schools"
              style={{
                flex: 1, background: 'transparent', border: 'none',
                fontFamily: "'DM Sans', sans-serif", fontSize: '15px', color: 'var(--text-primary)',
                minWidth: 0,
              }}
            />
            <span
              aria-hidden="true"
              style={{
                display: 'inline-block', width: '1.5px', height: '16px',
                background: 'var(--accent-blue)', animation: 'blinkCursor 1s ease infinite', flexShrink: 0,
              }}
            />
            <button
              onClick={handleSearch}
              className="btn btn-primary btn-sm"
              aria-label="Search schools"
            >
              {t('hero.searchBtn')}
              <ArrowRight size={14} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Filter chips */}
        <div
          style={{
            display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center',
            animation: 'fadeUp 0.7s var(--ease) 0.4s both',
          }}
          role="group"
          aria-label="Quick filter by board type"
        >
          {CHIPS.map(({ label, Icon }) => (
            <button
              key={label}
              className={`chip ${activeChip === label ? 'active' : ''}`}
              onClick={() => setActiveChip(p => p === label ? null : label)}
              aria-pressed={activeChip === label}
            >
              <Icon size={13} aria-hidden="true" />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute', bottom: '32px', left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px',
          zIndex: 4, animation: 'scrollBounce 2s ease-in-out infinite',
        }}
      >
        <ChevronsDown size={18} style={{ stroke: 'var(--text-muted)' }} />
        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '12px', color: 'var(--text-muted)' }}>
          {t('hero.scrollHint')}
        </span>
      </div>
    </section>
  );
}

// ══════════════════════════════════════════════════════════════
//   STATS RIBBON
// ══════════════════════════════════════════════════════════════
const STATS = [
  { value: 500,   suffix: '+',  label: 'Verified Schools', Icon: Building2 },
  { value: 25,    suffix: '+',  label: 'Cities Covered',   Icon: MapPin },
  { value: 8,     suffix: '',   label: 'Languages',        Icon: Globe },
  { value: 10000, suffix: '+',  label: 'Families Helped',  Icon: Users },
];

function StatItem({ value, suffix, label, Icon }: typeof STATS[0]) {
  const { count, ref } = useCounter(value, 1200);
  const { t } = useTranslation();
  return (
    <div
      ref={ref}
      style={{
        textAlign: 'center', padding: '28px 0',
        borderRight: '1px solid var(--border-subtle)',
      }}
    >
      <Icon size={16} style={{ stroke: 'var(--text-muted)', margin: '0 auto 10px' }} aria-hidden="true" />
      <div style={{
        fontFamily: "'Syne', sans-serif", fontWeight: 800,
        fontSize: 'clamp(32px,4vw,42px)',
        background: 'var(--grad-text)',
        WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
        lineHeight: 1.1, marginBottom: '6px',
      }}>
        {count.toLocaleString('en-IN')}{suffix}
      </div>
      <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '13px', color: 'var(--text-muted)' }}>
        {t(label as any) ?? label}
      </div>
    </div>
  );
}

function StatsRibbon() {
  return (
    <section
      aria-label="Platform statistics"
      style={{
        background: 'var(--bg-surface)',
        borderTop: '1px solid var(--border-subtle)',
        borderBottom: '1px solid var(--border-subtle)',
      }}
    >
      <div style={{
        maxWidth: '1200px', margin: '0 auto',
        display: 'grid', gridTemplateColumns: 'repeat(4,1fr)',
        padding: '0 56px',
      }} className="stats-grid">
        {STATS.map(s => <StatItem key={s.label} {...s} />)}
      </div>
      <style>{`@media(max-width:768px){ .stats-grid{ grid-template-columns:repeat(2,1fr)!important; padding:0 24px!important; } }`}</style>
    </section>
  );
}

// ══════════════════════════════════════════════════════════════
//   FEATURED SCHOOLS — BENTO GRID
// ══════════════════════════════════════════════════════════════
function FeaturedCard({ school, large = false }: { school: typeof mockSchools[0]; large?: boolean }) {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const gradient = boardGradient[school.board];

  return (
    <article
      className="glass-card"
      onClick={() => navigate(`/school/${school.id}`)}
      style={{
        cursor: 'pointer', overflow: 'hidden',
        gridColumn: large ? 'span 1' : undefined,
        gridRow: large ? 'span 2' : undefined,
      }}
    >
      {/* Thumbnail */}
      <div style={{
        height: large ? '200px' : '120px',
        background: gradient, position: 'relative',
        display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden',
      }}>
        <span
          aria-hidden="true"
          style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: large ? '96px' : '64px',
            fontWeight: 800,
            color: 'rgba(255,255,255,0.15)',
            lineHeight: 1,
            userSelect: 'none',
          }}
        >
          {school.name[0]}
        </span>
        {/* Board badge overlay */}
        <div style={{ position: 'absolute', bottom: '12px', left: '12px' }}>
          <BoardBadge board={school.board} />
        </div>
        {/* Bookmark btn */}
        <button
          onClick={e => e.stopPropagation()}
          className="btn-icon"
          aria-label={`Bookmark ${school.name}`}
          style={{ position: 'absolute', top: '10px', right: '10px', borderColor: 'rgba(255,255,255,0.15)', background: 'rgba(7,11,20,0.5)' }}
        >
          <BookOpen size={14} aria-hidden="true" />
        </button>
      </div>

      <div style={{ padding: '18px 20px' }}>
        {/* Name */}
        <div style={{ fontFamily: "'Syne', sans-serif", fontSize: '17px', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '6px' }}>
          {school.name}
        </div>

        {/* Location */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: 'var(--text-secondary)', fontSize: '13px', marginBottom: '10px' }}>
          <MapPin size={12} aria-hidden="true" />
          {school.area}, {school.city}
        </div>

        {/* Rating */}
        <div style={{ marginBottom: '12px' }}>
          <StarRating value={school.rating} count={school.reviewCount} />
        </div>

        {/* Facilities row */}
        {large && (
          <div style={{ display: 'flex', gap: '10px', marginBottom: '14px', flexWrap: 'wrap' }}>
            {school.facilities.slice(0, 3).map(f => (
              <span key={f} style={{
                display: 'inline-flex', alignItems: 'center', gap: '4px',
                background: 'var(--bg-elevated)', border: '1px solid var(--border-default)',
                borderRadius: 'var(--radius-full)', padding: '3px 10px',
                fontFamily: "'DM Sans', sans-serif", fontSize: '12px', color: 'var(--text-secondary)',
              }}>
                {f}
              </span>
            ))}
          </div>
        )}

        {/* Fees */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '14px' }}>
          <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '14px', color: 'var(--accent-green)' }}>
            ₹{school.feesLabel}/yr
          </span>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            className="btn btn-primary btn-sm"
            onClick={e => { e.stopPropagation(); navigate(`/school/${school.id}`); }}
            aria-label={`View details for ${school.name}`}
          >
            {t('featured.viewDetails')}
            <ArrowRight size={13} aria-hidden="true" />
          </button>
          <button
            className="btn btn-secondary btn-sm"
            onClick={e => e.stopPropagation()}
            aria-label={`Compare ${school.name}`}
          >
            <GitCompare size={13} aria-hidden="true" />
            {t('dir.compare')}
          </button>
        </div>
      </div>
    </article>
  );
}

function FeaturedSchools() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const featured = mockSchools.slice(0, 3);

  return (
    <section
      id="featured"
      aria-labelledby="featured-heading"
      style={{ padding: '80px 56px', maxWidth: '1400px', margin: '0 auto' }}
    >
      <div className="animate-ready" style={{ marginBottom: '36px' }}>
        <div style={{
          fontFamily: "'DM Sans', sans-serif", fontSize: '11px', fontWeight: 500,
          textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--accent-blue)',
          marginBottom: '10px',
        }}>
          {t('featured.title')}
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '16px', flexWrap: 'wrap' }}>
          <h2 id="featured-heading" style={{ fontSize: 'clamp(24px,3.5vw,32px)', margin: 0 }}>
            {t('featured.title')}
          </h2>
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => navigate('/directory')}
            aria-label="Browse all 500+ schools"
          >
            {t('featured.viewAll')}
            <ArrowRight size={14} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        className="animate-ready"
        style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr',
          gridTemplateRows: 'auto auto',
          gap: '16px',
        }}
        id="bento-grid"
      >
        {/* Large card — spans 2 rows */}
        <FeaturedCard school={featured[0]} large />
        <FeaturedCard school={featured[1]} />
        <FeaturedCard school={featured[2]} />
      </div>

      <style>{`
        @media(max-width:900px) { #bento-grid{ grid-template-columns:1fr!important; grid-template-rows:auto!important; } }
        @media(max-width:768px) { section#featured{ padding:60px 24px!important; } }
      `}</style>
    </section>
  );
}

// ══════════════════════════════════════════════════════════════
//   HOW IT WORKS
// ══════════════════════════════════════════════════════════════
const HOW_STEPS = [
  { n: '01', label: 'Search',  title: 'Search Your City',       desc: 'Enter your destination city and instantly browse verified schools filtered by board, fees, and facilities.',                             Icon: Search },
  { n: '02', label: 'Compare', title: 'Compare Side by Side',   desc: 'Evaluate schools across fees, facilities, ratings, and board type with our powerful comparison tool.',                                  Icon: GitCompare },
  { n: '03', label: 'Locate',  title: 'Plan Your Route',        desc: 'Use the interactive map to calculate distance, explore transport routes, and plan school visits before you move.',                     Icon: Navigation },
  { n: '04', label: 'Apply',   title: 'Apply with Confidence',  desc: 'Track admission deadlines, complete document checklists, and get guided through every step of the application — in your language.',  Icon: FileUp },
];

function HowItWorks() {
  const { t } = useTranslation();
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-heading"
      style={{ padding: '80px 56px', background: 'var(--bg-surface)' }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div className="animate-ready" style={{ textAlign: 'center', marginBottom: '56px' }}>
          <div style={{
            fontFamily: "'DM Sans', sans-serif", fontSize: '11px', fontWeight: 500,
            textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--accent-blue)', marginBottom: '10px',
          }}>
            {t('how.title')}
          </div>
          <h2 id="how-heading" style={{ fontSize: 'clamp(24px,3.5vw,32px)' }}>
            <span className="gradient-text">SchoolFinder</span> {t('how.subtitle')}
          </h2>
        </div>

        <div
          className="animate-ready stagger-children"
          style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '16px' }}
          id="how-grid"
        >
          {[
            { n: '01', titleKey: 'how.step1Title', descKey: 'how.step1Desc', Icon: Search },
            { n: '02', titleKey: 'how.step2Title', descKey: 'how.step2Desc', Icon: GitCompare },
            { n: '03', titleKey: 'how.step3Title', descKey: 'how.step3Desc', Icon: Navigation },
            { n: '04', titleKey: 'how.step4Title', descKey: 'how.step4Desc', Icon: FileUp },
          ].map(step => (
            <div key={step.n} className="glass-card" style={{ padding: '24px', position: 'relative' }}>
              {/* Ghost step number */}
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute', top: '12px', right: '16px',
                  fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '80px',
                  color: 'rgba(255,255,255,0.03)', lineHeight: 1, userSelect: 'none',
                }}
              >
                {step.n}
              </div>

              {/* Icon circle */}
              <div style={{
                width: '48px', height: '48px', borderRadius: '50%',
                background: 'var(--bg-elevated)', border: '1px solid var(--border-default)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px',
              }}>
                <step.Icon size={22} style={{ stroke: 'var(--accent-blue)' }} aria-hidden="true" />
              </div>

              <div style={{
                fontFamily: "'DM Sans', sans-serif", fontSize: '11px', fontWeight: 500,
                textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--accent-blue)', marginBottom: '6px',
              }}>
                {step.n}
              </div>
              <h3 style={{ fontSize: '17px', fontWeight: 700, marginBottom: '10px', color: 'var(--text-primary)' }}>{t(step.titleKey as any)}</h3>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.65 }}>{t(step.descKey as any)}</p>
            </div>
          ))}
        </div>
      </div>

      <style>{`@media(max-width:900px){ #how-grid{ grid-template-columns:repeat(2,1fr)!important; } } @media(max-width:600px){ #how-grid{ grid-template-columns:1fr!important; } } @media(max-width:768px){ section#how-it-works{ padding:60px 24px!important; } }`}</style>
    </section>
  );
}

// ══════════════════════════════════════════════════════════════
//   CTA BANNER
// ══════════════════════════════════════════════════════════════
function CTABanner() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  return (
    <section aria-label="Call to action" style={{ padding: '80px 56px' }}>
      <div style={{
        maxWidth: '900px', margin: '0 auto',
        borderRadius: 'var(--radius-xl)', padding: '64px 48px', textAlign: 'center',
        background: 'linear-gradient(135deg,rgba(59,130,246,0.18) 0%,rgba(139,92,246,0.12) 50%,rgba(7,11,20,0.8) 100%)',
        border: '1px solid rgba(59,130,246,0.2)',
        position: 'relative', overflow: 'hidden',
      }}>
        <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 0%,rgba(59,130,246,0.1),transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <GraduationCap size={40} style={{ stroke: 'var(--accent-blue)', margin: '0 auto 16px', display: 'block' }} aria-hidden="true" />
          <h2 style={{ fontSize: 'clamp(22px,4vw,38px)', marginBottom: '12px' }}>
            {t('cta.title')}
          </h2>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '16px', color: 'var(--text-secondary)', marginBottom: '32px' }}>
            {t('cta.subtitle')}
          </p>
          <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn btn-primary btn-lg" onClick={() => navigate('/directory')} style={{ animation: 'glowPulse 3s ease infinite' }}>
              <Zap size={16} aria-hidden="true" />
              {t('cta.findSchools')}
            </button>
            <button className="btn btn-secondary btn-lg" onClick={() => navigate('/admission')}>
              {t('admission.tabTimeline')}
            </button>
          </div>
        </div>
      </div>
      <style>{`@media(max-width:768px){ section[aria-label="Call to action"]{ padding:60px 24px!important; } section[aria-label="Call to action"] > div{ padding:40px 24px!important; } }`}</style>
    </section>
  );
}

// ══════════════════════════════════════════════════════════════
//   FOOTER
// ══════════════════════════════════════════════════════════════
function Footer() {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  return (
    <footer style={{
      background: 'var(--bg-surface)',
      borderTop: '1px solid var(--border-subtle)',
      padding: '56px 56px 32px',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '40px', marginBottom: '48px' }} className="footer-grid">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
              <GraduationCap size={22} style={{ stroke: 'var(--accent-blue)' }} aria-hidden="true" />
              <span style={{ fontFamily: "'Syne', sans-serif", fontSize: '18px', fontWeight: 600 }}>
                School<span className="gradient-text">Finder</span>
              </span>
            </div>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '14px', lineHeight: 1.7, color: 'var(--text-muted)', maxWidth: '260px' }}>
              India's most trusted school discovery platform for families on the move.
            </p>
          </div>
          {[
            { title: 'Explore', items: ['Find Schools', 'Compare Schools', 'School Map', 'Top Rated'] },
            { title: 'Boards',  items: ['CBSE Schools', 'ICSE Schools', 'IB Schools', 'State Board'] },
            { title: 'Company', items: ['About Us', 'Careers', 'Contact', 'Privacy Policy'] },
          ].map(col => (
            <div key={col.title}>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '11px', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', marginBottom: '16px' }}>{col.title}</div>
              {col.items.map(item => (
                <button
                  key={item}
                  onClick={() => navigate('/directory')}
                  style={{
                    display: 'block', background: 'none', border: 'none', cursor: 'pointer', padding: '0 0 10px',
                    fontFamily: "'DM Sans', sans-serif", fontSize: '14px', color: 'var(--text-muted)',
                    transition: 'color var(--duration-fast) var(--ease)', textAlign: 'left',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.color = 'var(--text-primary)')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
                >
                  {item}
                </button>
              ))}
            </div>
          ))}
        </div>

        <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '13px', color: 'var(--text-muted)' }}>
            © 2026 SchoolFinder. Made for Indian families.
          </span>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            {LANGUAGES.map((l) => (
              <button key={l.code} onClick={() => i18n.changeLanguage(l.code)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: "'DM Sans', sans-serif", fontSize: '12px', color: i18n.language === l.code ? 'var(--accent-gold)' : 'var(--text-muted)', transition: 'color var(--duration-fast) var(--ease)' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent-gold)')}
                onMouseLeave={e => (e.currentTarget.style.color = i18n.language === l.code ? 'var(--accent-gold)' : 'var(--text-muted)')}
              >{l.nativeLabel}</button>
            ))}
          </div>
        </div>
      </div>
      <style>{`@media(max-width:768px){ .footer-grid{ grid-template-columns:1fr 1fr!important; } footer{ padding:48px 24px 28px!important; } }`}</style>
    </footer>
  );
}

// ══════════════════════════════════════════════════════════════
//   PAGE
// ══════════════════════════════════════════════════════════════
export default function Home() {
  useScrollReveal();
  return (
    <main className="page-enter" style={{ background: 'var(--bg-base)' }}>
      <HeroSection />
      <StatsRibbon />
      <FeaturedSchools />
      <HowItWorks />
      <CTABanner />
      <Footer />
    </main>
  );
}