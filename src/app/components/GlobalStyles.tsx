import { useEffect } from 'react';

export function GlobalStyles() {
  useEffect(() => {
    // Cursor glow
    const glow = document.createElement('div');
    glow.id = 'cursor-glow';
    glow.style.cssText = `
      position:fixed;width:20px;height:20px;border-radius:50%;pointer-events:none;
      z-index:99999;background:rgba(59,130,246,0.18);filter:blur(12px);
      top:0;left:0;transform:translate(-50%,-50%);transition:opacity 0.3s;
    `;
    document.body.appendChild(glow);
    let x = 0, y = 0, tx = 0, ty = 0;
    const onMove = (e: MouseEvent) => { tx = e.clientX; ty = e.clientY; };
    const animate = () => {
      x += (tx - x) * 0.1; y += (ty - y) * 0.1;
      glow.style.left = `${x}px`; glow.style.top = `${y}px`;
      requestAnimationFrame(animate);
    };
    window.addEventListener('mousemove', onMove);
    animate();
    return () => { window.removeEventListener('mousemove', onMove); glow.remove(); };
  }, []);

  return (
    <style>{`
      :root {
        --bg-base:        #070B14;
        --bg-surface:     #0D1424;
        --bg-elevated:    #131C30;
        --bg-overlay:     rgba(255,255,255,0.04);

        --border-subtle:  rgba(255,255,255,0.06);
        --border-default: rgba(255,255,255,0.10);
        --border-strong:  rgba(255,255,255,0.18);

        --text-primary:   #F0F4FF;
        --text-secondary: #8A94AD;
        --text-muted:     #4E5872;
        --text-inverse:   #070B14;

        --accent-blue:      #3B82F6;
        --accent-blue-dim:  #1D4ED8;
        --accent-blue-glow: rgba(59,130,246,0.25);

        --accent-gold:      #F59E0B;
        --accent-gold-dim:  #B45309;
        --accent-gold-glow: rgba(245,158,11,0.20);

        --accent-green:     #10B981;
        --accent-green-dim: #065F46;
        --accent-red:       #EF4444;

        --grad-hero: linear-gradient(135deg,#070B14 0%,#0F1E3D 50%,#0A1628 100%);
        --grad-blue: linear-gradient(135deg,#1D4ED8,#3B82F6);
        --grad-gold: linear-gradient(135deg,#B45309,#F59E0B);
        --grad-text: linear-gradient(90deg,#3B82F6,#F59E0B);
        --grad-card: linear-gradient(145deg,rgba(59,130,246,0.08),rgba(245,158,11,0.04));

        --shadow-sm:   0 1px 3px rgba(0,0,0,0.4);
        --shadow-md:   0 4px 16px rgba(0,0,0,0.5);
        --shadow-lg:   0 12px 40px rgba(0,0,0,0.6);
        --shadow-blue: 0 8px 32px rgba(59,130,246,0.25);
        --shadow-gold: 0 8px 32px rgba(245,158,11,0.20);

        --radius-sm:   6px;
        --radius-md:   10px;
        --radius-lg:   16px;
        --radius-xl:   24px;
        --radius-full: 9999px;

        --ease: cubic-bezier(0.4,0,0.2,1);
        --duration-fast: 150ms;
        --duration-base: 250ms;
        --duration-slow: 400ms;
      }

      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
      html { scroll-behavior: smooth; }

      body {
        background: var(--bg-base);
        color: var(--text-primary);
        font-family: 'DM Sans', -apple-system, sans-serif;
        font-size: 15px;
        line-height: 1.6;
        overflow-x: hidden;
        -webkit-font-smoothing: antialiased;
      }

      ::-webkit-scrollbar { width: 3px; }
      ::-webkit-scrollbar-track { background: var(--bg-base); }
      ::-webkit-scrollbar-thumb { background: var(--accent-blue); border-radius: 2px; }

      /* ── Typography ── */
      h1, h2, h3, h4, h5, h6 { font-family: 'Syne', sans-serif; font-weight: 700; color: var(--text-primary); line-height: 1.15; }
      p { color: var(--text-secondary); }

      .font-display { font-family: 'Syne', sans-serif; }
      .font-mono    { font-family: 'DM Mono', monospace; }

      .gradient-text {
        background: var(--grad-text);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }

      /* ── Glass ── */
      .glass {
        background: rgba(13,20,36,0.7);
        backdrop-filter: blur(20px) saturate(160%);
        -webkit-backdrop-filter: blur(20px) saturate(160%);
        border: 1px solid var(--border-default);
        border-radius: var(--radius-lg);
      }

      .glass-card {
        background: rgba(13,20,36,0.7);
        backdrop-filter: blur(20px) saturate(160%);
        -webkit-backdrop-filter: blur(20px) saturate(160%);
        border: 1px solid var(--border-default);
        border-radius: var(--radius-lg);
        transition: all var(--duration-base) var(--ease);
        position: relative;
        overflow: hidden;
      }
      .glass-card:hover {
        border-color: var(--border-strong);
        box-shadow: var(--shadow-blue);
        transform: translateY(-4px);
      }
      .glass-card::after {
        content: '';
        position: absolute; inset: 0;
        background: linear-gradient(105deg,transparent 40%,rgba(255,255,255,0.04) 50%,transparent 60%);
        transform: translateX(-100%);
        transition: transform 600ms var(--ease);
        pointer-events: none;
      }
      .glass-card:hover::after { transform: translateX(100%); }

      /* ── Buttons ── */
      .btn {
        display: inline-flex; align-items: center; gap: 8px;
        border-radius: var(--radius-full); cursor: pointer; border: none;
        font-family: 'DM Sans', sans-serif; font-size: 14px; font-weight: 500;
        transition: all var(--duration-fast) var(--ease);
        text-decoration: none; white-space: nowrap;
      }
      .btn-md { padding: 10px 22px; }
      .btn-sm { padding: 8px 16px; font-size: 13px; }
      .btn-lg { padding: 14px 32px; font-size: 15px; }

      .btn-primary {
        background: var(--grad-blue);
        color: #fff;
        box-shadow: var(--shadow-blue);
      }
      .btn-primary:hover { filter: brightness(1.12); transform: translateY(-1px); box-shadow: 0 12px 40px rgba(59,130,246,0.4); }

      .btn-gold {
        background: var(--grad-gold);
        color: var(--text-inverse);
        box-shadow: var(--shadow-gold);
      }
      .btn-gold:hover { filter: brightness(1.08); transform: translateY(-1px); }

      .btn-secondary {
        background: transparent;
        border: 1px solid var(--border-strong);
        color: var(--text-primary);
      }
      .btn-secondary:hover { background: var(--bg-overlay); border-color: var(--accent-blue); }

      .btn-ghost {
        background: transparent;
        border: none;
        color: var(--text-secondary);
      }
      .btn-ghost:hover { color: var(--text-primary); }

      .btn-icon {
        width: 36px; height: 36px; padding: 0;
        display: inline-flex; align-items: center; justify-content: center;
        background: transparent; border: 1px solid var(--border-default);
        border-radius: var(--radius-full); cursor: pointer;
        color: var(--text-secondary); transition: all var(--duration-fast) var(--ease);
      }
      .btn-icon:hover { border-color: var(--border-strong); color: var(--text-primary); background: var(--bg-overlay); }

      /* ── Board badges ── */
      .badge {
        display: inline-flex; align-items: center; gap: 5px;
        border-radius: var(--radius-full);
        font-family: 'DM Sans', sans-serif; font-size: 12px; font-weight: 500;
        padding: 4px 10px;
      }
      .badge-cbse    { background: rgba(59,130,246,0.12); color: #60A5FA; border: 1px solid rgba(59,130,246,0.25); }
      .badge-icse    { background: rgba(16,185,129,0.12); color: #34D399; border: 1px solid rgba(16,185,129,0.25); }
      .badge-state   { background: rgba(245,158,11,0.12); color: #FCD34D; border: 1px solid rgba(245,158,11,0.25); }
      .badge-ib      { background: rgba(168,85,247,0.12); color: #C084FC; border: 1px solid rgba(168,85,247,0.25); }
      .badge-govt    { background: rgba(239,68,68,0.12);  color: #FCA5A5; border: 1px solid rgba(239,68,68,0.25); }

      .badge-meta { background: var(--bg-elevated); color: var(--text-secondary); border: 1px solid var(--border-default); }
      .badge-success { background: rgba(16,185,129,0.12); color: #34D399; border: 1px solid rgba(16,185,129,0.25); }
      .badge-warn    { background: rgba(245,158,11,0.12); color: #FCD34D; border: 1px solid rgba(245,158,11,0.25); }
      .badge-error   { background: rgba(239,68,68,0.12);  color: #FCA5A5; border: 1px solid rgba(239,68,68,0.25); }

      /* ── Chip filters ── */
      .chip {
        display: inline-flex; align-items: center; gap: 6px;
        background: var(--bg-elevated); border: 1px solid var(--border-default);
        border-radius: var(--radius-full); padding: 7px 16px;
        font-family: 'DM Sans', sans-serif; font-size: 13px; font-weight: 500;
        color: var(--text-secondary); cursor: pointer; white-space: nowrap;
        transition: all var(--duration-fast) var(--ease);
      }
      .chip:hover, .chip.active {
        border-color: var(--accent-blue);
        background: rgba(59,130,246,0.10);
        color: var(--text-primary);
      }

      /* ── Pill toggles (sidebar filters) ── */
      .pill-filter {
        display: flex; align-items: center; gap: 10px;
        padding: 8px 14px; border-radius: var(--radius-full);
        border: 1px solid var(--border-default); background: transparent;
        font-family: 'DM Sans', sans-serif; font-size: 13px;
        color: var(--text-secondary); cursor: pointer; width: 100%;
        transition: all var(--duration-fast) var(--ease);
      }
      .pill-filter.active {
        background: rgba(59,130,246,0.10);
        border-color: var(--accent-blue);
        color: var(--text-primary);
      }

      /* ── Nav link ── */
      .nav-link {
        position: relative;
        font-family: 'DM Sans', sans-serif; font-size: 14px; font-weight: 500;
        color: var(--text-secondary); background: none; border: none; cursor: pointer;
        padding: 4px 0; transition: color var(--duration-fast) var(--ease);
        text-decoration: none;
      }
      .nav-link::after {
        content: ''; position: absolute; bottom: -2px; left: 0;
        width: 0; height: 2px; background: var(--accent-blue);
        transition: width var(--duration-base) var(--ease);
      }
      .nav-link:hover, .nav-link.active { color: var(--text-primary); }
      .nav-link:hover::after, .nav-link.active::after { width: 100%; }

      /* ── Scroll reveal ── */
      .animate-ready {
        opacity: 0;
        transform: translateY(32px);
        transition: opacity 500ms var(--ease), transform 500ms var(--ease);
      }
      .animated { opacity: 1 !important; transform: translateY(0) !important; }

      /* ── Stagger children ── */
      .stagger-children > *:nth-child(1) { transition-delay: 0ms; }
      .stagger-children > *:nth-child(2) { transition-delay: 80ms; }
      .stagger-children > *:nth-child(3) { transition-delay: 160ms; }
      .stagger-children > *:nth-child(4) { transition-delay: 240ms; }
      .stagger-children > *:nth-child(5) { transition-delay: 320ms; }
      .stagger-children > *:nth-child(6) { transition-delay: 400ms; }

      /* ── Page transitions ── */
      .page-enter {
        animation: pageEnter 250ms var(--ease) 50ms both;
      }
      @keyframes pageEnter {
        from { opacity: 0; transform: translateY(16px); }
        to   { opacity: 1; transform: translateY(0); }
      }

      /* ── Animations ── */
      @keyframes meshFloat1 {
        0%,100% { transform: translate(0,0) scale(1); }
        33%      { transform: translate(48px,-40px) scale(1.12); }
        66%      { transform: translate(-24px,28px) scale(0.92); }
      }
      @keyframes meshFloat2 {
        0%,100% { transform: translate(0,0) scale(1); }
        40%      { transform: translate(-52px,32px) scale(1.08); }
        80%      { transform: translate(28px,-20px) scale(0.96); }
      }
      @keyframes meshFloat3 {
        0%,100% { transform: translate(0,0) scale(1); }
        50%      { transform: translate(20px,48px) scale(1.15); }
      }
      @keyframes scrollBounce {
        0%,100% { transform: translateX(-50%) translateY(0); }
        50%      { transform: translateX(-50%) translateY(8px); }
      }
      @keyframes dotPulse {
        0%,100% { transform: scale(1); opacity: 1; }
        50%      { transform: scale(1.8); opacity: 0.3; }
      }
      @keyframes glowPulse {
        0%,100% { box-shadow: var(--shadow-blue); }
        50%      { box-shadow: 0 0 40px rgba(59,130,246,0.6), 0 0 80px rgba(59,130,246,0.2); }
      }
      @keyframes floatY {
        0%,100% { transform: translateY(0); }
        50%      { transform: translateY(-14px); }
      }
      @keyframes ripple {
        0%   { transform: scale(1); opacity: 0.7; }
        100% { transform: scale(3.5); opacity: 0; }
      }
      @keyframes compareSlideUp {
        from { transform: translateY(100%); }
        to   { transform: translateY(0); }
      }
      @keyframes blinkCursor {
        0%,100% { opacity: 1; }
        50%      { opacity: 0; }
      }
      @keyframes slideDown {
        from { opacity: 0; transform: translateY(-8px); }
        to   { opacity: 1; transform: translateY(0); }
      }
      @keyframes spinSlow {
        from { transform: rotate(0deg); }
        to   { transform: rotate(360deg); }
      }
      @keyframes fadeUp {
        from { opacity: 0; transform: translateY(24px); }
        to   { opacity: 1; transform: translateY(0); }
      }

      /* ── Flip card ── */
      .flip-card { perspective: 800px; }
      .flip-card-inner {
        position: relative; height: 100%;
        transform-style: preserve-3d;
        transition: transform 400ms var(--ease);
      }
      .flip-card:hover .flip-card-inner { transform: rotateY(180deg); }
      .flip-card-front, .flip-card-back {
        position: absolute; inset: 0;
        backface-visibility: hidden; -webkit-backface-visibility: hidden;
      }
      .flip-card-back { transform: rotateY(180deg); }

      /* ── Star rating ── */
      .star-filled { fill: #F59E0B; stroke: #F59E0B; }
      .star-empty  { fill: transparent; stroke: var(--text-muted); }

      /* ── Inputs ── */
      input, select, textarea {
        font-family: 'DM Sans', sans-serif;
        outline: none;
        transition: border-color var(--duration-fast) var(--ease),
                    box-shadow var(--duration-fast) var(--ease);
      }
      input:focus, select:focus, textarea:focus {
        border-color: var(--accent-blue) !important;
        box-shadow: 0 0 0 3px var(--accent-blue-glow) !important;
      }

      /* ── Leaflet dark ── */
      .leaflet-container { background: var(--bg-base) !important; }
      .leaflet-control-attribution { display: none !important; }
      .leaflet-control-zoom {
        border: 1px solid var(--border-default) !important;
        background: var(--bg-elevated) !important;
      }
      .leaflet-control-zoom a {
        background: var(--bg-elevated) !important;
        color: var(--text-primary) !important;
        border-color: var(--border-default) !important;
      }
      .dark-popup .leaflet-popup-content-wrapper {
        background: var(--bg-elevated) !important;
        border: 1px solid var(--border-default) !important;
        border-radius: var(--radius-md) !important;
        box-shadow: var(--shadow-lg) !important;
        color: var(--text-primary) !important;
      }
      .dark-popup .leaflet-popup-tip { background: var(--bg-elevated) !important; }
    `}</style>
  );
}
