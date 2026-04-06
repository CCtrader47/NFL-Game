'use client';
import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import type { PlayerData, Position } from '@/data/types';

const POSITIONS: Position[] = ['QB', 'WR', 'RB', 'TE'];
const POS_LABELS: Record<Position, string> = { QB: '🎯 QB', WR: '🙌 WR', RB: '💨 RB', TE: '🏆 TE' };

// ── Player photo with fallback ─────────────────────────────────────────────────
function PlayerPhoto({ player, size = 120 }: { player: PlayerData; size?: number }) {
  const [errored, setErrored] = useState(false);
  const [key, setKey] = useState(0);

  useEffect(() => { setErrored(false); setKey(k => k + 1); }, [player.id]);

  return (
    <div style={{
      width: size, height: size, borderRadius: '50%', overflow: 'hidden',
      background: 'linear-gradient(135deg, #1e3a5f, #0f172a)',
      flexShrink: 0,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: size * 0.45,
      border: '3px solid rgba(255,255,255,0.15)',
    }}>
      {errored
        ? <span>🏈</span>
        // eslint-disable-next-line @next/next/no-img-element
        : <img key={key} src={player.photoUrl} alt={player.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
            onError={() => setErrored(true)} />
      }
    </div>
  );
}

// ── Stats after reveal ─────────────────────────────────────────────────────────
function StatsReveal({ player, isWinner }: { player: PlayerData; isWinner: boolean }) {
  const s = player.stats;
  const rows: [string, string][] =
    player.position === 'QB' ? [
      ['Passing Yards',  s.passingYards?.toLocaleString()  ?? '—'],
      ['Touchdowns',     String(s.passingTDs               ?? '—')],
      ['Interceptions',  String(s.interceptions            ?? '—')],
      ['Completion %',   s.completionPct ? `${s.completionPct}%` : '—'],
    ] : player.position === 'RB' ? [
      ['Rushing Yards',  s.rushingYards?.toLocaleString()  ?? '—'],
      ['Touchdowns',     String(s.rushingTDs               ?? '—')],
      ['Receptions',     String(s.receptions               ?? '—')],
    ] : [
      ['Receiving Yards', s.receivingYards?.toLocaleString() ?? '—'],
      ['Touchdowns',      String(s.receivingTDs              ?? '—')],
      ['Receptions',      String(s.receptions                ?? '—')],
    ];

  return (
    <div style={{ marginTop: 10, width: '100%' }}>
      {rows.map(([label, val]) => (
        <div key={label} style={{
          display: 'flex', justifyContent: 'space-between',
          padding: '5px 10px', background: 'rgba(255,255,255,0.06)',
          borderRadius: 7, marginBottom: 3, fontSize: 13,
        }}>
          <span style={{ color: '#94a3b8', fontWeight: 600 }}>{label}</span>
          <span style={{ fontWeight: 900, color: isWinner ? '#f5a623' : '#fff' }}>{val}</span>
        </div>
      ))}
      <div style={{
        marginTop: 6, padding: '5px 10px',
        background: isWinner ? 'rgba(245,166,35,0.15)' : 'rgba(255,255,255,0.04)',
        borderRadius: 7, display: 'flex', justifyContent: 'space-between', fontSize: 13,
      }}>
        <span style={{ color: '#94a3b8', fontWeight: 600 }}>Season Rating</span>
        <span style={{ fontWeight: 900, color: isWinner ? '#f5a623' : '#fff' }}>{player.rating}</span>
      </div>
    </div>
  );
}

// ── Helpers ────────────────────────────────────────────────────────────────────
function shuffle<T>(arr: T[]): T[] { return [...arr].sort(() => Math.random() - 0.5); }

function pickPair(pool: PlayerData[]): [PlayerData, PlayerData] {
  const s = shuffle(pool);
  return [s[0], s[1]];
}

// ── Main game ──────────────────────────────────────────────────────────────────
export default function WhosBetter() {
  const [all,    setAll]    = useState<PlayerData[]>([]);
  const [loading, setLoad]  = useState(true);
  const [pos,    setPos]    = useState<Position>('QB');
  const [pair,   setPair]   = useState<[PlayerData, PlayerData] | null>(null);
  const [picked, setPicked] = useState<string | null>(null);
  const [score,  setScore]  = useState(0);
  const [total,  setTotal]  = useState(0);

  // Fetch players once
  useEffect(() => {
    fetch('/api/players')
      .then(r => r.json())
      .then((data: PlayerData[]) => {
        setAll(data);
        const pool = data.filter(p => p.position === 'QB');
        if (pool.length >= 2) setPair(pickPair(pool));
        setLoad(false);
      })
      .catch(() => setLoad(false));
  }, []);

  const pool   = all.filter(p => p.position === pos);
  const winner = pair ? (pair[0].rating >= pair[1].rating ? pair[0] : pair[1]) : null;
  const isRevealed = picked !== null;

  const handlePick = useCallback((id: string) => {
    if (picked || !winner) return;
    setPicked(id);
    setTotal(t => t + 1);
    if (id === winner.id) setScore(s => s + 1);
  }, [picked, winner]);

  const handleNext = useCallback(() => {
    setPicked(null);
    if (pool.length >= 2) setPair(pickPair(pool));
  }, [pool]);

  const handlePos = (p: Position) => {
    setPos(p);
    setPicked(null);
    const newPool = all.filter(x => x.position === p);
    if (newPool.length >= 2) setPair(pickPair(newPool));
  };

  // ── Loading ──────────────────────────────────────────────────────────────────
  if (loading) return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(160deg,#0a0e1a,#01204e,#0a0e1a)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 16 }}>
      <div style={{ fontSize: 48 }}>🏈</div>
      <div style={{ fontSize: 20, fontWeight: 900, color: '#94a3b8' }}>Loading players…</div>
    </div>
  );

  if (!pair) return (
    <div style={{ minHeight: '100vh', background: '#0a0e1a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ color: '#ef4444', fontSize: 18, fontWeight: 700 }}>Couldn't load players. Check your connection.</div>
    </div>
  );

  const isCorrect = picked === winner?.id;

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(160deg, #0a0e1a 0%, #01204e 60%, #0a0e1a 100%)',
      display: 'flex', flexDirection: 'column',
      padding: '16px', gap: 14,
      maxWidth: 620, margin: '0 auto', width: '100%',
    }}>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Link href="/" style={{ textDecoration: 'none' }}>
          <div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: 12, padding: '8px 16px', fontSize: 14, fontWeight: 700, color: '#94a3b8' }}>
            ← Home
          </div>
        </Link>
        <div style={{ fontSize: 20, fontWeight: 900, color: '#fff' }}>⚡ WHO'S BETTER?</div>
        <div style={{ background: 'rgba(245,166,35,0.15)', border: '1px solid rgba(245,166,35,0.4)', borderRadius: 12, padding: '8px 16px', fontSize: 14, fontWeight: 900, color: '#f5a623' }}>
          {score}/{total}
        </div>
      </div>

      {/* Position tabs */}
      <div style={{ display: 'flex', gap: 8 }}>
        {POSITIONS.map(p => (
          <button key={p} onClick={() => handlePos(p)} style={{
            flex: 1, padding: '10px 4px', borderRadius: 12,
            border: pos === p ? '2px solid #2563eb' : '2px solid rgba(255,255,255,0.1)',
            background: pos === p ? 'rgba(37,99,235,0.3)' : 'rgba(255,255,255,0.05)',
            color: pos === p ? '#93c5fd' : '#64748b',
            fontWeight: 900, fontSize: 14, cursor: 'pointer',
          }}>
            {POS_LABELS[p]}
          </button>
        ))}
      </div>

      {/* Prompt / result banner */}
      {!isRevealed
        ? <div style={{ textAlign: 'center', fontSize: 17, fontWeight: 700, color: '#cbd5e1' }}>
            Tap the player with the better 2025 season!
          </div>
        : <div className="animate-bounce-in" style={{
            textAlign: 'center', padding: '13px', borderRadius: 16,
            background: isCorrect ? 'rgba(34,197,94,0.15)' : 'rgba(239,68,68,0.15)',
            border: `2px solid ${isCorrect ? '#22c55e' : '#ef4444'}`,
            fontSize: 20, fontWeight: 900,
            color: isCorrect ? '#22c55e' : '#ef4444',
          }}>
            {isCorrect ? `✅ CORRECT! ${winner!.name} wins!` : `❌ ${winner!.name} had the better season!`}
          </div>
      }

      {/* Cards */}
      <div style={{ display: 'flex', gap: 12, flex: 1 }}>
        {pair.map((player, i) => {
          const isWinner  = player.id === winner?.id;
          const isChosen  = picked === player.id;
          const glowClass = !isRevealed ? '' : isWinner ? 'winner-glow' : isChosen ? 'animate-shake' : '';

          return (
            <button key={player.id} onClick={() => handlePick(player.id)} disabled={isRevealed}
              className={glowClass}
              style={{
                flex: 1, borderRadius: 20, cursor: isRevealed ? 'default' : 'pointer',
                border: isRevealed ? (isWinner ? '3px solid #f5a623' : '3px solid rgba(255,255,255,0.08)') : '3px solid rgba(255,255,255,0.15)',
                background: isRevealed ? (isWinner ? 'linear-gradient(160deg,#2a1f00,#1a1400)' : 'rgba(255,255,255,0.03)') : 'linear-gradient(160deg,#1e293b,#0f172a)',
                padding: '18px 12px',
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10,
                position: 'relative', overflow: 'hidden',
              }}>

              {/* VS badge */}
              {i === 0 && !isRevealed && (
                <div style={{ position: 'absolute', top: '44%', right: -18, background: '#f5a623', color: '#000', fontWeight: 900, fontSize: 12, padding: '3px 7px', borderRadius: 7, zIndex: 10 }}>VS</div>
              )}

              {isRevealed && isWinner && (
                <div style={{ position: 'absolute', top: 10, right: 12, fontSize: 26 }}>🏆</div>
              )}

              <PlayerPhoto player={player} size={120} />

              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 'clamp(13px,3.5vw,17px)', fontWeight: 900, color: '#fff', lineHeight: 1.2 }}>
                  {player.name}
                </div>
                <div style={{ fontSize: 12, color: '#94a3b8', fontWeight: 600, marginTop: 3 }}>
                  {player.teamAbbr} · {player.position}
                </div>
              </div>

              {isRevealed && <StatsReveal player={player} isWinner={isWinner} />}
            </button>
          );
        })}
      </div>

      {/* Next button */}
      {isRevealed && (
        <button onClick={handleNext} className="animate-bounce-in" style={{
          width: '100%', padding: '18px', borderRadius: 18, border: 'none',
          background: 'linear-gradient(135deg,#2563eb,#1d4ed8)', color: '#fff',
          fontSize: 20, fontWeight: 900, cursor: 'pointer', letterSpacing: '1px',
          boxShadow: '0 4px 20px rgba(37,99,235,0.4)',
        }}>
          NEXT MATCHUP →
        </button>
      )}

      <div style={{ textAlign: 'center', fontSize: 12, color: '#334155', fontWeight: 600 }}>
        {pool.length} {pos}s loaded · 2025 Season
      </div>
    </div>
  );
}
