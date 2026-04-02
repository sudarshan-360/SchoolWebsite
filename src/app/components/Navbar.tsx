import { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { GraduationCap, Globe, ChevronDown, Menu, X, Zap, Check } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { LANGUAGES } from '../i18n';

export function Navbar() {
  const { t, i18n } = useTranslation();
  const [scrolled, setScrolled]     = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen]     = useState(false);
  const navigate  = useNavigate();
  const location  = useLocation();
  const langRef   = useRef<HTMLDivElement>(null);

  // current language object
  const activeLang = LANGUAGES.find(l => l.code === i18n.language) ?? LANGUAGES[0];

  const NAV_LINKS = [
    { key: 'nav.home',      path: '/' },
    { key: 'nav.schools',   path: '/directory' },
    { key: 'nav.location',  path: '/#how-it-works' },
    { key: 'nav.admission', path: '/admission' },
    { key: 'nav.compare',   path: '/compare' },
  ];

  // Scroll handler
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menus on route change
  useEffect(() => { setMobileOpen(false); setLangOpen(false); }, [location]);

  // Close lang dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const isActive = (path: string) =>
    path === '/'
      ? location.pathname === '/'
      : location.pathname.startsWith(path.split('#')[0]) && path !== '/';

  const handleNav = (path: string) => {
    if (path.includes('#')) {
      navigate('/');
      setTimeout(() => {
        const el = document.getElementById(path.split('#')[1]);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      navigate(path);
    }
  };

  const changeLang = (code: string) => {
    i18n.changeLanguage(code);
    setLangOpen(false);
  };

  return (
    <>
      {/* ── Desktop Navbar ── */}
      <nav
        role="navigation"
        aria-label="Main navigation"
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
          height: scrolled ? '58px' : '68px',
          background: scrolled ? 'rgba(7,11,20,0.88)' : 'transparent',
          backdropFilter: scrolled ? 'blur(24px) saturate(150%)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(24px) saturate(150%)' : 'none',
          borderBottom: scrolled ? '1px solid var(--border-subtle)' : 'none',
          transition: 'all 300ms var(--ease)',
          display: 'flex', alignItems: 'center',
          padding: '0 56px',
        }}
      >
        {/* Logo */}
        <button
          onClick={() => navigate('/')}
          aria-label="SchoolFinder home"
          style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}
        >
          <GraduationCap size={24} style={{ stroke: 'var(--accent-blue)', strokeWidth: 2 }} aria-hidden="true" />
          <span style={{ fontFamily: "'Syne', sans-serif", fontSize: '18px', fontWeight: 600, color: 'var(--text-primary)' }}>
            School<span className="gradient-text">Finder</span>
          </span>
        </button>

        {/* Center Nav */}
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '32px' }} className="desktop-nav">
          {NAV_LINKS.map(link => (
            <button
              key={link.key}
              className={`nav-link ${isActive(link.path) ? 'active' : ''}`}
              onClick={() => handleNav(link.path)}
              aria-current={isActive(link.path) ? 'page' : undefined}
            >
              {t(link.key)}
            </button>
          ))}
        </div>

        {/* Right side */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexShrink: 0 }}>

          {/* Language selector */}
          <div style={{ position: 'relative' }} ref={langRef}>
            <button
              onClick={() => setLangOpen(o => !o)}
              className="btn btn-ghost btn-sm"
              aria-label={t('nav.selectLang')}
              aria-expanded={langOpen}
              aria-haspopup="listbox"
              style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)' }}
            >
              <Globe size={15} aria-hidden="true" />
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '13px', fontWeight: 500 }}>
                {activeLang.nativeLabel}
              </span>
              <ChevronDown
                size={12}
                aria-hidden="true"
                style={{ transition: 'transform 200ms var(--ease)', transform: langOpen ? 'rotate(180deg)' : 'none' }}
              />
            </button>

            {langOpen && (
              <div
                className="glass"
                role="listbox"
                aria-label={t('nav.selectLang')}
                style={{
                  position: 'absolute', right: 0, top: 'calc(100% + 8px)',
                  borderRadius: 'var(--radius-md)', padding: '6px',
                  minWidth: '190px', zIndex: 200,
                  animation: 'slideDown 0.18s var(--ease)',
                  maxHeight: '360px', overflowY: 'auto',
                }}
              >
                {LANGUAGES.map(lang => {
                  const isSelected = i18n.language === lang.code;
                  return (
                    <button
                      key={lang.code}
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => changeLang(lang.code)}
                      style={{
                        display: 'flex', alignItems: 'center', gap: '10px',
                        width: '100%', padding: '9px 14px',
                        background: isSelected ? 'rgba(59,130,246,0.1)' : 'none',
                        border: 'none', cursor: 'pointer',
                        color: isSelected ? 'var(--text-primary)' : 'var(--text-secondary)',
                        textAlign: 'left', borderRadius: 'var(--radius-sm)',
                        transition: 'background var(--duration-fast) var(--ease)',
                      }}
                      onMouseEnter={e => { if (!isSelected) (e.currentTarget as HTMLElement).style.background = 'var(--bg-overlay)'; }}
                      onMouseLeave={e => { if (!isSelected) (e.currentTarget as HTMLElement).style.background = 'none'; }}
                    >
                      {/* Check mark for active */}
                      <span style={{ width: '14px', flexShrink: 0, display: 'flex', alignItems: 'center' }}>
                        {isSelected && <Check size={12} style={{ stroke: 'var(--accent-blue)' }} aria-hidden="true" />}
                      </span>
                      <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '15px' }}>{lang.nativeLabel}</span>
                      <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '11px', color: 'var(--text-muted)', marginLeft: 'auto' }}>{lang.label}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Primary CTA */}
          <button
            className="btn btn-primary btn-sm desktop-cta"
            onClick={() => navigate('/directory')}
            aria-label={t('nav.findSchools')}
          >
            <Zap size={14} aria-hidden="true" />
            {t('nav.findSchools')}
          </button>

          {/* Hamburger */}
          <button
            onClick={() => setMobileOpen(o => !o)}
            className="btn-icon mobile-menu-btn"
            aria-label={mobileOpen ? t('common.close') : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            <Menu size={18} aria-hidden="true" />
          </button>
        </div>
      </nav>

      {/* ── Mobile Overlay ── */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          style={{
            position: 'fixed', inset: 0, zIndex: 99,
            background: 'var(--bg-base)',
            display: 'flex', flexDirection: 'column',
            padding: '24px',
            animation: 'fadeUp 0.25s var(--ease)',
            overflowY: 'auto',
          }}
        >
          {/* Header row */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <GraduationCap size={24} style={{ stroke: 'var(--accent-blue)' }} aria-hidden="true" />
              <span style={{ fontFamily: "'Syne', sans-serif", fontSize: '18px', fontWeight: 600 }}>
                School<span className="gradient-text">Finder</span>
              </span>
            </div>
            <button onClick={() => setMobileOpen(false)} className="btn-icon" aria-label={t('common.close')}>
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          {/* Nav links */}
          <nav aria-label="Mobile navigation" style={{ flex: 1 }}>
            {NAV_LINKS.map((link, i) => (
              <button
                key={link.key}
                onClick={() => { handleNav(link.path); setMobileOpen(false); }}
                aria-current={isActive(link.path) ? 'page' : undefined}
                style={{
                  display: 'block', width: '100%', textAlign: 'left',
                  padding: '16px 0', background: 'none', border: 'none',
                  borderBottom: '1px solid var(--border-subtle)',
                  fontFamily: "'Syne', sans-serif", fontSize: '22px', fontWeight: 700,
                  color: isActive(link.path) ? 'var(--accent-blue)' : 'var(--text-primary)',
                  cursor: 'pointer',
                  animation: `fadeUp ${200 + i * 60}ms var(--ease) both`,
                }}
              >
                {t(link.key)}
              </button>
            ))}
          </nav>

          {/* Language grid */}
          <div style={{ marginTop: '32px', marginBottom: '24px' }}>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '11px', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Globe size={12} aria-hidden="true" /> {t('nav.selectLang')}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '7px' }}>
              {LANGUAGES.map(lang => {
                const isSelected = i18n.language === lang.code;
                return (
                  <button
                    key={lang.code}
                    onClick={() => changeLang(lang.code)}
                    aria-pressed={isSelected}
                    style={{
                      padding: '10px 6px', borderRadius: 'var(--radius-md)', textAlign: 'center',
                      background: isSelected ? 'rgba(59,130,246,0.12)' : 'var(--bg-elevated)',
                      border: isSelected ? '1px solid rgba(59,130,246,0.4)' : '1px solid var(--border-default)',
                      cursor: 'pointer', transition: 'all var(--duration-fast) var(--ease)',
                    }}
                  >
                    <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '14px', color: isSelected ? 'var(--text-primary)' : 'var(--text-secondary)', marginBottom: '2px' }}>{lang.nativeLabel}</div>
                    <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '9px', color: 'var(--text-muted)' }}>{lang.label}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* CTA */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <button className="btn btn-primary btn-lg" onClick={() => { navigate('/directory'); setMobileOpen(false); }} style={{ justifyContent: 'center', width: '100%' }}>
              <Zap size={16} aria-hidden="true" />
              {t('nav.findSchools')}
            </button>
          </div>
        </div>
      )}

      <style>{`
        @media (min-width: 769px) { .mobile-menu-btn { display: none !important; } }
        @media (max-width: 768px) { .desktop-nav { display: none !important; } .desktop-cta { display: none !important; } }
        @media (max-width: 1024px) { nav[role="navigation"] { padding: 0 24px !important; } }
      `}</style>
    </>
  );
}
