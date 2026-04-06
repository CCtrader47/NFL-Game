import Link from 'next/link';

const NFL_GAMES = [
  { href: '/whos-better',       icon: '⚡', label: "WHO'S BETTER?",     sub: 'Compare two players and pick the best one!',       bg: 'linear-gradient(135deg,#1e3a5f,#2563eb)', border: 'rgba(37,99,235,0.6)',  shadow: 'rgba(37,99,235,0.3)',  subColor: '#93c5fd' },
  { href: '/guess-the-player',  icon: '🔍', label: 'GUESS THE PLAYER', sub: 'Read the stats and figure out who it is!',          bg: 'linear-gradient(135deg,#3b1a1a,#b91c1c)', border: 'rgba(185,28,28,0.6)',  shadow: 'rgba(185,28,28,0.3)',  subColor: '#fca5a5' },
  { href: '/guess-the-number',  icon: '🔢', label: 'GUESS THE NUMBER', sub: "See the team and jersey number — guess the player!", bg: 'linear-gradient(135deg,#3b2800,#92400e)', border: 'rgba(146,64,14,0.6)', shadow: 'rgba(146,64,14,0.3)',  subColor: '#fcd34d' },
];

const NBA_GAMES = [
  { href: '/nba-whos-better',   icon: '⚡', label: "WHO'S BETTER?",     sub: 'Compare two NBA stars and pick the best one!',      bg: 'linear-gradient(135deg,#0d2e0d,#166534)', border: 'rgba(22,101,52,0.6)',  shadow: 'rgba(22,101,52,0.3)',  subColor: '#86efac' },
  { href: '/nba-guess-player',  icon: '🔍', label: 'GUESS THE PLAYER', sub: 'Read the stats and figure out who it is!',          bg: 'linear-gradient(135deg,#1a1a3b,#4f46e5)', border: 'rgba(79,70,229,0.6)',  shadow: 'rgba(79,70,229,0.3)',  subColor: '#c4b5fd' },
  { href: '/nba-guess-number',  icon: '🔢', label: 'GUESS THE NUMBER', sub: "See the team and jersey number — guess the player!", bg: 'linear-gradient(135deg,#0d2e2e,#0f766e)', border: 'rgba(15,118,110,0.6)', shadow: 'rgba(15,118,110,0.3)', subColor: '#5eead4' },
];

function GameCard({ href, icon, label, sub, bg, border, shadow, subColor }: typeof NFL_GAMES[0]) {
  return (
    <Link href={href} style={{ textDecoration: 'none' }}>
      <div style={{
        background: bg, borderRadius: 18, padding: '18px 16px',
        display: 'flex', alignItems: 'center', gap: 14,
        border: `2px solid ${border}`,
        boxShadow: `0 4px 20px ${shadow}`,
        cursor: 'pointer',
        WebkitTapHighlightColor: 'transparent',
      }}>
        <div style={{ fontSize: 34, flexShrink: 0 }}>{icon}</div>
        <div>
          <div style={{ fontSize: 15, fontWeight: 900, color: '#fff', letterSpacing: '-0.3px' }}>{label}</div>
          <div style={{ fontSize: 11, color: subColor, marginTop: 3, fontWeight: 600, lineHeight: 1.3 }}>{sub}</div>
        </div>
      </div>
    </Link>
  );
}

export default function Home() {
  // 20 yard-line rows for SVG hash marks
  const hashRows = Array.from({ length: 20 }, (_, i) => i);

  return (
    <div style={{ position: 'relative', minHeight: '100vh', overflow: 'hidden',
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      padding: '28px 16px 48px', gap: 28 }}>

      {/* ═══════════════════════════════════════════
          BACKGROUND LAYER — fixed, behind everything
          ═══════════════════════════════════════════ */}

      {/* Left half — Football field: alternating mow strips + yard lines */}
      <div style={{
        position: 'fixed', top: 0, left: 0, bottom: 0, width: '50%', zIndex: 0,
        background: `
          repeating-linear-gradient(
            180deg,
            rgba(255,255,255,0.07) 0px, rgba(255,255,255,0.07) 1.5px,
            transparent 1.5px, transparent 52px
          ),
          repeating-linear-gradient(
            180deg,
            #1e7028 0px, #1e7028 26px,
            #196022 26px, #196022 52px
          )
        `,
      }} />
      {/* Hash marks overlay on field */}
      <div style={{ position: 'fixed', top: 0, left: 0, bottom: 0, width: '50%', zIndex: 0, pointerEvents: 'none' }}>
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          {hashRows.map(i => {
            const y = 62 + i * 52;
            return (
              <g key={i}>
                <line x1="28%" y1={y} x2="28%" y2={y + 10} stroke="white" strokeWidth="2" strokeOpacity="0.22"/>
                <line x1="72%" y1={y} x2="72%" y2={y + 10} stroke="white" strokeWidth="2" strokeOpacity="0.22"/>
              </g>
            );
          })}
        </svg>
      </div>
      {/* Field edge vignettes */}
      <div style={{
        position: 'fixed', top: 0, left: 0, bottom: 0, width: '50%', zIndex: 0,
        background: 'linear-gradient(90deg, rgba(0,0,0,0.55) 0%, transparent 25%, transparent 70%, rgba(0,0,0,0.3) 100%)',
      }} />

      {/* Right half — Basketball court: hardwood planks */}
      <div style={{
        position: 'fixed', top: 0, right: 0, bottom: 0, width: '50%', zIndex: 0,
        background: `
          repeating-linear-gradient(
            90deg,
            transparent 0px, transparent 22px,
            rgba(0,0,0,0.11) 22px, rgba(0,0,0,0.11) 23px
          ),
          repeating-linear-gradient(
            90deg,
            #c8813c 0px, #c8813c 11px,
            #bf7834 11px, #bf7834 23px
          )
        `,
      }} />
      {/* Horizontal seam lines between plank rows */}
      <div style={{ position: 'fixed', top: 0, right: 0, bottom: 0, width: '50%', zIndex: 0, pointerEvents: 'none' }}>
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          {hashRows.map(i => {
            const y = 48 + i * 68;
            return <line key={i} x1="0" y1={y} x2="100%" y2={y} stroke="rgba(0,0,0,0.12)" strokeWidth="1"/>;
          })}
          {/* Three-point arc (bottom area) */}
          <path d="M 12% 105% A 42% 55% 0 0 1 88% 105%" stroke="rgba(255,255,255,0.2)" strokeWidth="3" fill="none"/>
          {/* Lane lines */}
          <line x1="28%" y1="60%" x2="28%" y2="105%" stroke="rgba(255,255,255,0.15)" strokeWidth="2"/>
          <line x1="72%" y1="60%" x2="72%" y2="105%" stroke="rgba(255,255,255,0.15)" strokeWidth="2"/>
          {/* Free throw circle */}
          <ellipse cx="50%" cy="63%" rx="14%" ry="8%" stroke="rgba(255,255,255,0.15)" strokeWidth="2" fill="none"/>
          {/* Center circle top */}
          <ellipse cx="50%" cy="8%" rx="11%" ry="6%" stroke="rgba(255,255,255,0.12)" strokeWidth="2" fill="none"/>
        </svg>
      </div>
      {/* Court edge vignettes */}
      <div style={{
        position: 'fixed', top: 0, right: 0, bottom: 0, width: '50%', zIndex: 0,
        background: 'linear-gradient(90deg, rgba(0,0,0,0.3) 0%, transparent 25%, transparent 70%, rgba(0,0,0,0.55) 100%)',
      }} />

      {/* Subtle warm sheen over court */}
      <div style={{
        position: 'fixed', top: 0, right: 0, bottom: 0, width: '50%', zIndex: 0,
        background: 'linear-gradient(180deg, rgba(255,180,80,0.07) 0%, transparent 50%, rgba(0,0,0,0.15) 100%)',
      }} />

      {/* Center divider line */}
      <div style={{
        position: 'fixed', top: 0, bottom: 0, left: '50%', width: 3,
        transform: 'translateX(-50%)', zIndex: 1,
        background: 'linear-gradient(180deg, transparent 0%, rgba(255,255,255,0.35) 10%, rgba(255,255,255,0.35) 90%, transparent 100%)',
      }} />

      {/* Top dark gradient for title readability */}
      <div style={{
        position: 'fixed', top: 0, left: 0, right: 0, height: 220, zIndex: 1,
        background: 'linear-gradient(180deg, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.35) 60%, transparent 100%)',
        pointerEvents: 'none',
      }} />

      {/* ═══════════════════════════════════════════
          CONTENT LAYER
          ═══════════════════════════════════════════ */}
      <div style={{ position: 'relative', zIndex: 2, width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 28 }}>

        {/* Title */}
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 52, lineHeight: 1, marginBottom: 6 }}>🏆</div>
          <div style={{ fontSize: 'clamp(26px,6vw,48px)', fontWeight: 900, letterSpacing: '-1px', lineHeight: 1.1, color: '#fff', textShadow: '0 2px 20px rgba(0,0,0,0.8)' }}>
            EMMITT'S
            <span style={{ color: '#f5a623' }}> ALL STAR</span>
          </div>
          <div style={{ fontSize: 'clamp(26px,6vw,48px)', fontWeight: 900, letterSpacing: '-1px', color: '#fff', textShadow: '0 2px 20px rgba(0,0,0,0.8)' }}>
            SHOWDOWN
          </div>
          <div style={{ fontSize: 16, color: 'rgba(255,255,255,0.7)', marginTop: 8, fontWeight: 700, textShadow: '0 1px 8px rgba(0,0,0,0.7)' }}>Pick a game! 🏈🏀</div>
        </div>

        {/* Two-column grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, width: '100%', maxWidth: 880 }}>

          {/* NFL column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4,
              background: 'rgba(0,0,0,0.5)',
              borderRadius: 14, padding: '10px 14px',
              border: '1px solid rgba(255,255,255,0.12)',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
            }}>
              <span style={{ fontSize: 26 }}>🏈</span>
              <div>
                <div style={{ fontSize: 15, fontWeight: 900, color: '#fff', letterSpacing: '2px' }}>NFL</div>
                <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.45)', fontWeight: 700, letterSpacing: '0.5px' }}>2025 SEASON</div>
              </div>
            </div>
            {NFL_GAMES.map(g => <GameCard key={g.href} {...g} />)}
          </div>

          {/* NBA column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4,
              background: 'rgba(0,0,0,0.5)',
              borderRadius: 14, padding: '10px 14px',
              border: '1px solid rgba(255,255,255,0.12)',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
            }}>
              <span style={{ fontSize: 26 }}>🏀</span>
              <div>
                <div style={{ fontSize: 15, fontWeight: 900, color: '#fff', letterSpacing: '2px' }}>NBA</div>
                <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.45)', fontWeight: 700, letterSpacing: '0.5px' }}>2024-25 SEASON</div>
              </div>
            </div>
            {NBA_GAMES.map(g => <GameCard key={g.href} {...g} />)}
          </div>

        </div>
      </div>
    </div>
  );
}
