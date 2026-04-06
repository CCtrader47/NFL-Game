import Link from 'next/link';

export default function Home() {
  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(160deg, #0a0e1a 0%, #01204e 60%, #0a0e1a 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '32px 20px',
        gap: 40,
      }}
    >
      {/* Logo */}
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: 72, lineHeight: 1, marginBottom: 8 }}>🏈</div>
        <div
          style={{
            fontSize: 'clamp(36px, 8vw, 64px)',
            fontWeight: 900,
            letterSpacing: '-1px',
            lineHeight: 1.1,
            color: '#fff',
            textShadow: '0 2px 20px rgba(0,0,0,0.5)',
          }}
        >
          EMMITT'S
          <span style={{ color: '#f5a623' }}> GRIDIRON SHOWDOWN</span>
        </div>
        <div style={{ fontSize: 20, color: '#94a3b8', marginTop: 8, fontWeight: 700 }}>
          Pick a game, Emmitt! 🏆
        </div>
      </div>

      {/* Game cards */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
          width: '100%',
          maxWidth: 480,
        }}
      >
        <Link href="/whos-better" style={{ textDecoration: 'none' }}>
          <div
            style={{
              background: 'linear-gradient(135deg, #1e3a5f, #2563eb)',
              borderRadius: 24,
              padding: '28px 32px',
              display: 'flex',
              alignItems: 'center',
              gap: 20,
              border: '2px solid rgba(37,99,235,0.6)',
              boxShadow: '0 8px 32px rgba(37,99,235,0.3)',
              cursor: 'pointer',
              transition: 'transform 0.15s ease',
              WebkitTapHighlightColor: 'transparent',
            }}
          >
            <div style={{ fontSize: 52, flexShrink: 0 }}>⚡</div>
            <div>
              <div
                style={{
                  fontSize: 26,
                  fontWeight: 900,
                  color: '#fff',
                  letterSpacing: '-0.5px',
                }}
              >
                WHO'S BETTER?
              </div>
              <div style={{ fontSize: 15, color: '#93c5fd', marginTop: 4, fontWeight: 600 }}>
                Compare two players and pick the best one!
              </div>
            </div>
          </div>
        </Link>

        <Link href="/guess-the-player" style={{ textDecoration: 'none' }}>
          <div
            style={{
              background: 'linear-gradient(135deg, #3b1a1a, #b91c1c)',
              borderRadius: 24,
              padding: '28px 32px',
              display: 'flex',
              alignItems: 'center',
              gap: 20,
              border: '2px solid rgba(185,28,28,0.6)',
              boxShadow: '0 8px 32px rgba(185,28,28,0.3)',
              cursor: 'pointer',
              WebkitTapHighlightColor: 'transparent',
            }}
          >
            <div style={{ fontSize: 52, flexShrink: 0 }}>🔍</div>
            <div>
              <div
                style={{
                  fontSize: 26,
                  fontWeight: 900,
                  color: '#fff',
                  letterSpacing: '-0.5px',
                }}
              >
                GUESS THE PLAYER
              </div>
              <div style={{ fontSize: 15, color: '#fca5a5', marginTop: 4, fontWeight: 600 }}>
                Read the stats and figure out who it is!
              </div>
            </div>
          </div>
        </Link>
      </div>

      <div style={{ fontSize: 13, color: '#475569', fontWeight: 600 }}>
        2024 NFL Season Stats
      </div>
    </div>
  );
}
