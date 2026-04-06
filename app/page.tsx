import Link from 'next/link';

const NFL_GAMES = [
  { href: '/whos-better',       icon: '⚡', label: "WHO'S BETTER?",     sub: 'Compare two players and pick the best one!',    bg: 'linear-gradient(135deg,#1e3a5f,#2563eb)', border: 'rgba(37,99,235,0.6)',  shadow: 'rgba(37,99,235,0.3)',  subColor: '#93c5fd' },
  { href: '/guess-the-player',  icon: '🔍', label: 'GUESS THE PLAYER', sub: 'Read the stats and figure out who it is!',       bg: 'linear-gradient(135deg,#3b1a1a,#b91c1c)', border: 'rgba(185,28,28,0.6)',  shadow: 'rgba(185,28,28,0.3)',  subColor: '#fca5a5' },
  { href: '/guess-the-number',  icon: '🔢', label: 'GUESS THE NUMBER', sub: "See the team and jersey number — guess the player!", bg: 'linear-gradient(135deg,#3b2800,#92400e)', border: 'rgba(146,64,14,0.6)', shadow: 'rgba(146,64,14,0.3)',  subColor: '#fcd34d' },
];

const NBA_GAMES = [
  { href: '/nba-whos-better',   icon: '⚡', label: "WHO'S BETTER?",     sub: 'Compare two NBA stars and pick the best one!',   bg: 'linear-gradient(135deg,#0d2e0d,#166534)', border: 'rgba(22,101,52,0.6)',  shadow: 'rgba(22,101,52,0.3)',  subColor: '#86efac' },
  { href: '/nba-guess-player',  icon: '🔍', label: 'GUESS THE PLAYER', sub: 'Read the stats and figure out who it is!',       bg: 'linear-gradient(135deg,#1a1a3b,#4f46e5)', border: 'rgba(79,70,229,0.6)',  shadow: 'rgba(79,70,229,0.3)',  subColor: '#c4b5fd' },
  { href: '/nba-guess-number',  icon: '🔢', label: 'GUESS THE NUMBER', sub: "See the team and jersey number — guess the player!", bg: 'linear-gradient(135deg,#0d2e2e,#0f766e)', border: 'rgba(15,118,110,0.6)', shadow: 'rgba(15,118,110,0.3)', subColor: '#5eead4' },
];

function GameCard({ href, icon, label, sub, bg, border, shadow, subColor }: typeof NFL_GAMES[0]) {
  return (
    <Link href={href} style={{ textDecoration: 'none' }}>
      <div style={{ background: bg, borderRadius: 20, padding: '20px 18px', display: 'flex', alignItems: 'center', gap: 14, border: `2px solid ${border}`, boxShadow: `0 6px 24px ${shadow}`, cursor: 'pointer', WebkitTapHighlightColor: 'transparent' }}>
        <div style={{ fontSize: 38, flexShrink: 0 }}>{icon}</div>
        <div>
          <div style={{ fontSize: 17, fontWeight: 900, color: '#fff', letterSpacing: '-0.3px' }}>{label}</div>
          <div style={{ fontSize: 12, color: subColor, marginTop: 3, fontWeight: 600, lineHeight: 1.3 }}>{sub}</div>
        </div>
      </div>
    </Link>
  );
}

export default function Home() {
  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(160deg,#0a0e1a 0%,#01204e 50%,#0a0e1a 100%)', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '28px 16px 40px', gap: 28 }}>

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
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, width: '100%', maxWidth: 860 }}>

        {/* NFL column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
            <span style={{ fontSize: 28 }}>🏈</span>
            <div>
              <div style={{ fontSize: 16, fontWeight: 900, color: '#fff', letterSpacing: '1px' }}>NFL</div>
              <div style={{ fontSize: 11, color: '#64748b', fontWeight: 600 }}>2025 Season</div>
            </div>
          </div>
          {NFL_GAMES.map(g => <GameCard key={g.href} {...g} />)}
        </div>

        {/* NBA column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
            <span style={{ fontSize: 28 }}>🏀</span>
            <div>
              <div style={{ fontSize: 16, fontWeight: 900, color: '#fff', letterSpacing: '1px' }}>NBA</div>
              <div style={{ fontSize: 11, color: '#64748b', fontWeight: 600 }}>2024-25 Season</div>
            </div>
          </div>
          {NBA_GAMES.map(g => <GameCard key={g.href} {...g} />)}
        </div>
      </div>
    </div>
  );
}
