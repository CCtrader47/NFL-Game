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
  return (
    <div style={{
      minHeight: '100vh',
      background: 'radial-gradient(ellipse at 50% 0%, #0d1929 0%, #060810 100%)',
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      padding: '28px 16px 48px', gap: 28,
    }}>

      {/* Title */}
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: 52, lineHeight: 1, marginBottom: 6 }}>🏆</div>
        <div style={{ fontSize: 'clamp(26px,6vw,48px)', fontWeight: 900, letterSpacing: '-1px', lineHeight: 1.1, color: '#fff', textShadow: '0 2px 20px rgba(0,0,0,0.5)' }}>
          EMMITT'S
          <span style={{ color: '#f5a623' }}> ALL STAR</span>
        </div>
        <div style={{ fontSize: 'clamp(26px,6vw,48px)', fontWeight: 900, letterSpacing: '-1px', color: '#fff' }}>
          SHOWDOWN
        </div>
        <div style={{ fontSize: 16, color: '#94a3b8', marginTop: 8, fontWeight: 700 }}>Pick a game! 🏈🏀</div>
      </div>

      {/* Two-column game grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, width: '100%', maxWidth: 880 }}>

        {/* ── NFL Column — Football Field ── */}
        <div style={{
          position: 'relative',
          borderRadius: 28,
          overflow: 'hidden',
          border: '2px solid rgba(74,222,128,0.2)',
          boxShadow: '0 16px 56px rgba(0,0,0,0.75)',
        }}>
          {/* Alternating mow-stripe turf + yard lines */}
          <div style={{
            position: 'absolute', inset: 0,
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
          {/* Dark vignette at edges */}
          <div style={{
            position: 'absolute', inset: 0,
            background: 'radial-gradient(ellipse at 50% 50%, transparent 35%, rgba(0,0,0,0.5) 100%)',
          }} />
          {/* Hash marks (left + right, mid-row) */}
          <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.22 }}>
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
              {/* Left hash marks at every 52px row, 28% in from left */}
              {[78, 130, 182, 234, 286, 338, 390, 442].map(y => (
                <line key={`lh${y}`} x1="28%" y1={y} x2="28%" y2={y + 10} stroke="white" strokeWidth="2"/>
              ))}
              {/* Right hash marks at 72% */}
              {[78, 130, 182, 234, 286, 338, 390, 442].map(y => (
                <line key={`rh${y}`} x1="72%" y1={y} x2="72%" y2={y + 10} stroke="white" strokeWidth="2"/>
              ))}
            </svg>
          </div>
          {/* Field goal posts — top right, decorative */}
          <div style={{ position: 'absolute', top: 10, right: 14, opacity: 0.14, pointerEvents: 'none', width: 48, height: 68 }}>
            <svg viewBox="0 0 48 68" fill="none" xmlns="http://www.w3.org/2000/svg">
              <line x1="24" y1="68" x2="24" y2="34" stroke="white" strokeWidth="4" strokeLinecap="round"/>
              <line x1="24" y1="34" x2="4"  y2="34" stroke="white" strokeWidth="3" strokeLinecap="round"/>
              <line x1="24" y1="34" x2="44" y2="34" stroke="white" strokeWidth="3" strokeLinecap="round"/>
              <line x1="4"  y1="34" x2="4"  y2="2"  stroke="white" strokeWidth="3" strokeLinecap="round"/>
              <line x1="44" y1="34" x2="44" y2="2"  stroke="white" strokeWidth="3" strokeLinecap="round"/>
            </svg>
          </div>

          {/* Content layer */}
          <div style={{ position: 'relative', padding: '20px 14px 24px', display: 'flex', flexDirection: 'column', gap: 11 }}>
            {/* Header pill */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4,
              background: 'rgba(0,0,0,0.45)',
              borderRadius: 14, padding: '10px 14px',
              border: '1px solid rgba(255,255,255,0.1)',
              backdropFilter: 'blur(10px)',
              WebkitBackdropFilter: 'blur(10px)',
            }}>
              <span style={{ fontSize: 26 }}>🏈</span>
              <div>
                <div style={{ fontSize: 15, fontWeight: 900, color: '#fff', letterSpacing: '2px' }}>NFL</div>
                <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.45)', fontWeight: 700, letterSpacing: '0.5px' }}>2025 SEASON</div>
              </div>
            </div>
            {NFL_GAMES.map(g => <GameCard key={g.href} {...g} />)}
          </div>
        </div>

        {/* ── NBA Column — Hardwood Court ── */}
        <div style={{
          position: 'relative',
          borderRadius: 28,
          overflow: 'hidden',
          border: '2px solid rgba(245,166,35,0.22)',
          boxShadow: '0 16px 56px rgba(0,0,0,0.75)',
        }}>
          {/* Hardwood floor: warm base + vertical plank lines */}
          <div style={{
            position: 'absolute', inset: 0,
            background: `
              repeating-linear-gradient(
                90deg,
                transparent 0px, transparent 22px,
                rgba(0,0,0,0.1) 22px, rgba(0,0,0,0.1) 23px
              ),
              repeating-linear-gradient(
                90deg,
                #c8813c 0px, #c8813c 11px,
                #bf7834 11px, #bf7834 23px
              )
            `,
          }} />
          {/* Subtle lengthwise sheen */}
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(180deg, rgba(255,200,100,0.08) 0%, transparent 40%, rgba(0,0,0,0.18) 100%)',
          }} />
          {/* Dark vignette at edges */}
          <div style={{
            position: 'absolute', inset: 0,
            background: 'radial-gradient(ellipse at 50% 50%, transparent 35%, rgba(0,0,0,0.5) 100%)',
          }} />
          {/* Three-point arc + key — bottom decoration */}
          <div style={{ position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)', opacity: 0.16, pointerEvents: 'none', width: 170, height: 96 }}>
            <svg viewBox="0 0 170 96" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M 9 96 A 76 76 0 0 1 161 96" stroke="white" strokeWidth="2.5"/>
              <line x1="9"   y1="0" x2="9"   y2="96" stroke="white" strokeWidth="2"/>
              <line x1="161" y1="0" x2="161" y2="96" stroke="white" strokeWidth="2"/>
              {/* Free throw lane lines */}
              <line x1="52"  y1="0" x2="52"  y2="96" stroke="white" strokeWidth="1.5"/>
              <line x1="118" y1="0" x2="118" y2="96" stroke="white" strokeWidth="1.5"/>
              {/* Free throw circle (partial) */}
              <path d="M 52 40 A 33 33 0 0 1 118 40" stroke="white" strokeWidth="1.5"/>
            </svg>
          </div>
          {/* Basketball hoop — top right, decorative */}
          <div style={{ position: 'absolute', top: 10, right: 14, opacity: 0.15, pointerEvents: 'none', width: 48, height: 56 }}>
            <svg viewBox="0 0 48 56" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Backboard */}
              <rect x="4" y="2" width="40" height="20" rx="2" stroke="white" strokeWidth="2"/>
              {/* Rim */}
              <ellipse cx="24" cy="30" rx="14" ry="4" stroke="white" strokeWidth="2"/>
              {/* Net lines */}
              <line x1="14" y1="32" x2="18" y2="54" stroke="white" strokeWidth="1.5"/>
              <line x1="24" y1="34" x2="24" y2="55" stroke="white" strokeWidth="1.5"/>
              <line x1="34" y1="32" x2="30" y2="54" stroke="white" strokeWidth="1.5"/>
              <line x1="18" y1="32" x2="18" y2="54" stroke="white" strokeWidth="1" strokeOpacity="0.6"/>
              <line x1="30" y1="32" x2="30" y2="54" stroke="white" strokeWidth="1" strokeOpacity="0.6"/>
              <line x1="14" y1="38" x2="34" y2="38" stroke="white" strokeWidth="1" strokeOpacity="0.5"/>
              <line x1="15" y1="46" x2="33" y2="46" stroke="white" strokeWidth="1" strokeOpacity="0.5"/>
            </svg>
          </div>

          {/* Content layer */}
          <div style={{ position: 'relative', padding: '20px 14px 24px', display: 'flex', flexDirection: 'column', gap: 11 }}>
            {/* Header pill */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4,
              background: 'rgba(0,0,0,0.42)',
              borderRadius: 14, padding: '10px 14px',
              border: '1px solid rgba(255,255,255,0.1)',
              backdropFilter: 'blur(10px)',
              WebkitBackdropFilter: 'blur(10px)',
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
