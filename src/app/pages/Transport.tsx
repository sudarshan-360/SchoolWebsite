import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router';
import {
  MapPin, Car, Bus, Footprints, ChevronDown, ChevronUp,
  ArrowLeft, Crosshair, Navigation, Clock, Train,
  AlertCircle, Check, Info, TrendingUp,
} from 'lucide-react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { mockSchools } from '../data/mockData';

// ── Commute calculator state ──────────────────────────────────
interface CommuteResult {
  km: number;
  byCar: string;
  byBus: string;
  byWalk: string;
  recommendation: string;
}

// Simulated distance calculation based on area selection
function simulateCommute(area: string, school: typeof mockSchools[0]): CommuteResult {
  const seed = area.length % 5;
  const km = parseFloat((2 + seed * 2.3 + Math.sin(area.charCodeAt(0) * 0.1) * 3).toFixed(1));
  const carMin = Math.ceil(km * 3);
  const busMin = Math.ceil(km * 6);
  const walkMin = Math.ceil(km * 13);
  let recommendation = '';
  if (km <= 3) recommendation = 'Walking or cycling is feasible. School transport not essential.';
  else if (km <= 8) recommendation = 'School bus or app-based auto recommended. Avoid peak-hour driving.';
  else recommendation = 'School bus strongly recommended. Distance makes daily commuting by private vehicle stressful.';
  return {
    km,
    byCar: carMin < 60 ? `${carMin} min` : `${Math.floor(carMin / 60)}h ${carMin % 60}m`,
    byBus: busMin < 60 ? `${busMin} min` : `${Math.floor(busMin / 60)}h ${busMin % 60}m`,
    byWalk: walkMin < 60 ? `${walkMin} min` : `${Math.floor(walkMin / 60)}h ${walkMin % 60}m`,
    recommendation,
  };
}

export default function Transport() {
  const { id } = useParams();
  const navigate = useNavigate();
  const school = mockSchools.find(s => s.id === id) || mockSchools[0];
  const mapRef = useRef<HTMLDivElement>(null);
  const [selectedArea, setSelectedArea] = useState('');
  const [customArea, setCustomArea] = useState('');
  const [commute, setCommute] = useState<CommuteResult | null>(null);
  const [detecting, setDetecting] = useState(false);
  const [expandedRoute, setExpandedRoute] = useState<string | null>(school.busRoutes[0]?.id ?? null);
  const [activeMode, setActiveMode] = useState<'car' | 'bus' | 'walk'>('car');
  const [mapReady, setMapReady] = useState(false);

  useEffect(() => {
    let map: any;
    let mounted = true;
    const initMap = async () => {
      if (!mounted || !mapRef.current) return;
      delete (L.Icon.Default.prototype as any)._getIconUrl;
      map = L.map(mapRef.current, { center: [school.lat, school.lng], zoom: 14 });
      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', { subdomains: 'abcd', maxZoom: 20 }).addTo(map);

      // School marker
      const schoolIcon = L.divIcon({
        html: `<div style="position:relative;width:28px;height:28px;"><div style="position:absolute;inset:0;border-radius:50%;background:rgba(59,130,246,0.4);animation:ripple 2s ease infinite;"></div><div style="position:absolute;inset:4px;border-radius:50%;background:#3B82F6;border:2px solid #fff;box-shadow:0 0 16px rgba(59,130,246,0.6);"></div></div>`,
        iconSize: [28, 28], iconAnchor: [14, 14], className: '',
      });
      L.marker([school.lat, school.lng], { icon: schoolIcon }).addTo(map)
        .bindPopup(`<div style="background:#131C30;color:#F0F4FF;border-radius:8px;padding:10px;font-family:'DM Sans',sans-serif;"><strong style="color:#3B82F6;">${school.name}</strong><br/><small style="color:#8A94AD;">${school.area}, ${school.city}</small></div>`, { className: 'dark-popup' });

      // Landmark markers
      const lmColors: Record<string, string> = { hospital: '#EF4444', market: '#F59E0B', bus: '#10B981' };
      school.landmarks.forEach(lm => {
        const icon = L.divIcon({ html: `<div style="width:12px;height:12px;border-radius:50%;background:${lmColors[lm.type]};border:2px solid #fff;"></div>`, iconSize: [12, 12], iconAnchor: [6, 6], className: '' });
        L.marker([lm.lat, lm.lng], { icon }).addTo(map).bindPopup(`<div style="background:#131C30;color:#F0F4FF;border-radius:6px;padding:8px;font-family:'DM Sans',sans-serif;font-size:12px;">${lm.name}</div>`, { className: 'dark-popup' });
      });

      // Route polylines
      [
        { coords: [[school.lat + 0.035, school.lng - 0.045], [school.lat + 0.018, school.lng - 0.022], [school.lat, school.lng]], color: '#F59E0B' },
        { coords: [[school.lat - 0.042, school.lng + 0.02], [school.lat - 0.02, school.lng + 0.01], [school.lat, school.lng]], color: '#10B981' },
        { coords: [[school.lat + 0.01, school.lng - 0.06], [school.lat + 0.005, school.lng - 0.03], [school.lat, school.lng]], color: '#3B82F6' },
      ].forEach(r => L.polyline(r.coords, { color: r.color, weight: 2.5, opacity: 0.65, dashArray: '8,6' }).addTo(map));

      setMapReady(true);
    };
    initMap();
    return () => { mounted = false; if (map) { map.remove(); map = null; } };
  }, [school]);

  const handleCalculate = (area: string) => {
    const a = area || customArea;
    if (!a) return;
    setSelectedArea(a);
    setCommute(simulateCommute(a, school));
  };

  const detectLocation = () => {
    setDetecting(true);
    setTimeout(() => {
      setDetecting(false);
      handleCalculate('Detected Location');
    }, 800);
  };

  const commuteTime = commute ? { car: commute.byCar, bus: commute.byBus, walk: commute.byWalk }[activeMode] : null;
  // per-school data
  const transportRoutes = school.busRoutes;
  const nearbyLandmarks = school.landmarks;
  const COMMON_AREAS = school.commonAreas;

  return (
    <main className="page-enter" style={{ background: 'var(--bg-base)', minHeight: '100vh', paddingTop: '68px', paddingBottom: '80px' }}>

      {/* ── Header ── */}
      <header style={{ background: 'var(--bg-surface)', borderBottom: '1px solid var(--border-subtle)', padding: '16px 40px', display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
        <button onClick={() => navigate(`/school/${school.id}`)} className="btn btn-secondary btn-sm"><ArrowLeft size={14} aria-hidden="true" />Back</button>
        <div>
          <h1 style={{ fontSize: '18px', fontWeight: 700, margin: 0 }}>Transport & Commute Planner</h1>
          <p style={{ fontFamily: "'DM Sans', sans-serif", color: 'var(--text-muted)', fontSize: '13px', margin: 0 }}>{school.name} · {school.city}</p>
        </div>
      </header>

      {/* ── Commute Calculator ── */}
      <section aria-labelledby="commute-heading" style={{ background: 'var(--bg-surface)', borderBottom: '1px solid var(--border-subtle)', padding: '24px 40px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
            <Clock size={16} style={{ stroke: 'var(--accent-blue)' }} aria-hidden="true" />
            <h2 id="commute-heading" style={{ fontSize: '16px', fontWeight: 700, margin: 0 }}>Commute Calculator</h2>
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '12px', color: 'var(--text-muted)' }}>— Enter your area to see travel time</span>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr auto auto', gap: '10px', marginBottom: '14px', alignItems: 'center' }} id="calc-grid">
            {/* Input */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'var(--bg-elevated)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-full)', padding: '10px 16px' }}>
              <MapPin size={15} style={{ stroke: 'var(--text-muted)', flexShrink: 0 }} aria-hidden="true" />
              <input
                value={customArea}
                onChange={e => setCustomArea(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleCalculate(customArea)}
                placeholder="Type your area, neighbourhood or pin code..."
                aria-label="Your area or location"
                style={{ background: 'none', border: 'none', color: 'var(--text-primary)', fontSize: '14px', flex: 1, minWidth: 0, fontFamily: "'DM Sans', sans-serif" }}
              />
            </div>
            <button onClick={() => handleCalculate(customArea)} className="btn btn-primary btn-md" disabled={!customArea}>
              <Navigation size={15} aria-hidden="true" />Calculate
            </button>
            <button onClick={detectLocation} className="btn btn-secondary btn-md" aria-label="Auto-detect location">
              <Crosshair size={15} style={{ animation: detecting ? 'spinSlow 1s linear infinite' : 'none' }} aria-hidden="true" />Detect
            </button>
          </div>

          {/* Quick area chips */}
          <div style={{ display: 'flex', gap: '7px', overflowX: 'auto', paddingBottom: '4px' }}>
            {COMMON_AREAS.map(area => (
              <button key={area} className={`chip ${selectedArea === area ? 'active' : ''}`} onClick={() => handleCalculate(area)} style={{ whiteSpace: 'nowrap', fontSize: '12px', padding: '5px 12px' }}>{area}</button>
            ))}
          </div>

          {/* Result */}
          {commute && (
            <div style={{ marginTop: '16px', display: 'grid', gridTemplateColumns: '1fr auto', gap: '16px', alignItems: 'start' }} id="commute-result">
              <div>
                {/* Mode toggle */}
                <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }} role="group" aria-label="Travel mode">
                  {[
                    { mode: 'car' as const, Icon: Car, label: 'By Car', time: commute.byCar },
                    { mode: 'bus' as const, Icon: Bus, label: 'By Bus', time: commute.byBus },
                    { mode: 'walk' as const, Icon: Footprints, label: 'Walking', time: commute.byWalk },
                  ].map(({ mode, Icon, label, time }) => (
                    <button
                      key={mode}
                      onClick={() => setActiveMode(mode)}
                      aria-pressed={activeMode === mode}
                      className="glass-card"
                      style={{ flex: 1, padding: '12px', textAlign: 'center', cursor: 'pointer', border: activeMode === mode ? '1px solid var(--accent-blue)' : '1px solid var(--border-default)', background: activeMode === mode ? 'rgba(59,130,246,0.08)' : 'transparent', transform: 'none' }}
                    >
                      <Icon size={18} style={{ stroke: activeMode === mode ? 'var(--accent-blue)' : 'var(--text-muted)', margin: '0 auto 5px', display: 'block' }} aria-hidden="true" />
                      <div style={{ fontFamily: "'DM Mono', monospace", fontSize: '14px', color: activeMode === mode ? 'var(--text-primary)' : 'var(--text-muted)', fontWeight: 500 }}>{time}</div>
                      <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '10px', color: 'var(--text-muted)', marginTop: '2px' }}>{label}</div>
                    </button>
                  ))}
                </div>

                {/* Distance + recommendation */}
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', background: 'rgba(59,130,246,0.06)', border: '1px solid rgba(59,130,246,0.15)', borderRadius: 'var(--radius-md)', padding: '14px 16px' }}>
                  <Info size={15} style={{ stroke: 'var(--accent-blue)', flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
                  <div>
                    <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700, fontSize: '15px', color: 'var(--text-primary)', marginBottom: '4px' }}>{commute.km} km from {selectedArea}</div>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '13px', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.6 }}>{commute.recommendation}</p>
                  </div>
                </div>
              </div>

              {/* Score card */}
              <div style={{ minWidth: '120px', textAlign: 'center', background: 'var(--bg-elevated)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-lg)', padding: '16px' }}>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '10px', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', marginBottom: '6px' }}>Commute Score</div>
                <div style={{ fontFamily: "'Syne', sans-serif", fontWeight: 800, fontSize: '36px', color: commute.km <= 5 ? 'var(--accent-green)' : commute.km <= 10 ? 'var(--accent-gold)' : 'var(--accent-red)', lineHeight: 1 }}>
                  {commute.km <= 3 ? 'A+' : commute.km <= 5 ? 'A' : commute.km <= 8 ? 'B' : commute.km <= 12 ? 'C' : 'D'}
                </div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px' }}>
                  {commute.km <= 5 ? 'Excellent' : commute.km <= 10 ? 'Manageable' : 'Far'}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ── Map + Sidebar ── */}
      <div style={{ display: 'grid', gridTemplateColumns: '58% 42%', minHeight: '480px' }} id="transport-layout">
        {/* Map */}
        <div style={{ position: 'relative' }}>
          <div ref={mapRef} style={{ width: '100%', height: '100%', minHeight: '420px' }} role="application" aria-label="School location and routes map" />
          {/* Legend */}
          <div className="glass" style={{ position: 'absolute', bottom: '16px', left: '16px', borderRadius: 'var(--radius-md)', padding: '10px 14px', zIndex: 1000 }}>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '10px', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-muted)', marginBottom: '7px' }}>Routes</div>
            {[['Route A', '#F59E0B'], ['Route B', '#10B981'], ['Route C', '#3B82F6']].map(([name, color]) => (
              <div key={name} style={{ display: 'flex', alignItems: 'center', gap: '7px', marginBottom: '4px' }}>
                <div style={{ width: '18px', height: '2px', background: color, borderRadius: '1px' }} aria-hidden="true" />
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '11px', color: 'var(--text-secondary)' }}>{name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right panel */}
        <div style={{ overflowY: 'auto', maxHeight: '600px', padding: '20px 24px', borderLeft: '1px solid var(--border-subtle)', background: 'var(--bg-base)' }}>

          {/* Bus routes */}
          <div style={{ marginBottom: '20px' }}>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '11px', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', marginBottom: '12px', display: 'flex', justifyContent: 'space-between' }}>
              School Bus Routes
              <span style={{ fontFamily: "'DM Mono', monospace", fontSize: '11px', color: 'var(--accent-blue)' }}>{school.transportRouteCount} routes</span>
            </div>

            {school.transport ? transportRoutes.map(route => (
              <div key={route.id} className="glass-card" style={{ marginBottom: '8px', overflow: 'hidden' }}>
                <button onClick={() => setExpandedRoute(expandedRoute === route.id ? null : route.id)} aria-expanded={expandedRoute === route.id} style={{ width: '100%', padding: '13px 16px', background: 'none', border: 'none', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', textAlign: 'left' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: (route as any).color, flexShrink: 0 }} aria-hidden="true" />
                    <div>
                      <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: '13px', color: 'var(--text-primary)' }}>{route.name}</div>
                      <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '11px', color: 'var(--text-muted)' }}>Departs {route.timing}</div>
                    </div>
                  </div>
                  {expandedRoute === route.id ? <ChevronUp size={14} style={{ stroke: 'var(--text-muted)' }} aria-hidden="true" /> : <ChevronDown size={14} style={{ stroke: 'var(--text-muted)' }} aria-hidden="true" />}
                </button>

                {expandedRoute === route.id && (
                  <div style={{ padding: '0 16px 14px', borderTop: '1px solid var(--border-subtle)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '12px', overflowX: 'auto', paddingBottom: '4px' }}>
                      {route.stops.map((stop, i) => (
                        <div key={stop} style={{ display: 'flex', alignItems: 'center', gap: '6px', flexShrink: 0 }}>
                          <div style={{ textAlign: 'center' }}>
                            <div style={{ width: '26px', height: '26px', borderRadius: '50%', background: stop === 'School' ? 'var(--accent-blue)' : 'var(--bg-elevated)', border: `2px solid ${stop === 'School' ? 'var(--accent-blue)' : 'var(--border-default)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 4px', fontFamily: "'DM Mono', monospace", fontSize: '9px', color: stop === 'School' ? '#fff' : 'var(--text-muted)' }}>
                              {stop === 'School' ? <MapPin size={10} aria-hidden="true" /> : i + 1}
                            </div>
                            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '9px', color: 'var(--text-muted)', maxWidth: '56px', textAlign: 'center', lineHeight: 1.3 }}>{stop}</div>
                          </div>
                          {i < route.stops.length - 1 && <div style={{ width: '16px', height: '1px', background: 'var(--border-default)', flexShrink: 0 }} aria-hidden="true" />}
                        </div>
                      ))}
                    </div>
                    <div style={{ display: 'flex', gap: '12px', marginTop: '10px' }}>
                      <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '11px', color: 'var(--text-muted)' }}>Return: <span style={{ color: 'var(--text-secondary)' }}>{route.returnTime}</span></div>
                    </div>
                  </div>
                )}
              </div>
            )) : (
              <div className="glass-card" style={{ padding: '16px', textAlign: 'center', color: 'var(--text-muted)', fontFamily: "'DM Sans', sans-serif", fontSize: '13px' }}>
                <Bus size={22} style={{ stroke: 'var(--text-muted)', margin: '0 auto 8px', display: 'block' }} aria-hidden="true" />
                No school bus service available
              </div>
            )}
          </div>

          {/* Public transport */}
          <div style={{ marginBottom: '20px' }}>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '11px', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', marginBottom: '12px' }}>Public Transport Options</div>
            {[
              { type: 'Metro', line: 'Blue Line', stop: `${school.areaInsights[1]?.value?.split(' ')[0] || school.area} Station`, dist: '1.2 km', Icon: Train, color: '#60A5FA' },
              { type: 'City Bus', line: 'Route 23C', stop: `${school.area} Bus Stop`, dist: '0.3 km', Icon: Bus, color: '#34D399' },
              { type: 'City Bus', line: 'Route 47B', stop: `${school.area} Main Road`, dist: '0.5 km', Icon: Bus, color: '#34D399' },
              { type: 'Auto', line: 'App-based', stop: 'Available throughout area', dist: 'On demand', Icon: Car, color: '#FBBF24' },
            ].map(item => (
              <div key={item.line} className="glass-card" style={{ padding: '12px 14px', marginBottom: '7px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <item.Icon size={16} style={{ stroke: item.color, flexShrink: 0 }} aria-hidden="true" />
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: '13px', color: 'var(--text-primary)' }}>{item.line}</div>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '11px', color: 'var(--text-muted)' }}>{item.stop}</div>
                </div>
                <span className="badge badge-success" style={{ fontFamily: "'DM Mono', monospace", fontSize: '10px' }}>{item.dist}</span>
              </div>
            ))}
          </div>

          {/* Nearby landmarks */}
          <div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '11px', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', marginBottom: '12px' }}>Nearby Landmarks</div>
            {nearbyLandmarks.map(lm => {
              const colors: Record<string, string> = { hospital: 'var(--accent-red)', market: 'var(--accent-gold)', bus: 'var(--accent-green)' };
              return (
                <div key={lm.name} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 0', borderBottom: '1px solid var(--border-subtle)' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: colors[lm.type], flexShrink: 0 }} aria-hidden="true" />
                  <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '12px', color: 'var(--text-secondary)' }}>{lm.name}</span>
                  <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '11px', color: 'var(--text-muted)', marginLeft: 'auto', textTransform: 'capitalize' }}>{lm.type}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Area insights ── */}
      {school.areaInsights && (
        <section aria-label="Area insights" style={{ padding: '24px 40px', borderTop: '1px solid var(--border-subtle)', background: 'var(--bg-surface)' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '11px', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', marginBottom: '14px' }}>{school.area} Area Insights</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '10px' }} id="area-insights-grid">
              {school.areaInsights.map(a => (
                <div key={a.label} className="glass-card" style={{ padding: '14px 16px' }}>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '11px', color: 'var(--text-muted)', marginBottom: '4px' }}>{a.label}</div>
                  <div style={{ fontFamily: "'DM Mono', monospace", fontSize: '13px', color: 'var(--text-primary)', fontWeight: 500 }}>{a.value}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <style>{`
        @media(max-width:900px){ #transport-layout{ grid-template-columns:1fr!important; } }
        @media(max-width:768px){ #calc-grid{ grid-template-columns:1fr!important; } #area-insights-grid{ grid-template-columns:1fr 1fr!important; } section,header{ padding-left:24px!important; padding-right:24px!important; } }
        @media(max-width:640px){ #commute-result{ grid-template-columns:1fr!important; } }
      `}</style>
    </main>
  );
}