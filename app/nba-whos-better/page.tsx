'use client';
import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import type { NBAPlayer, NBAPosition } from '@/data/types';

const POSITIONS: NBAPosition[] = ['PG', 'SG', 'SF', 'PF', 'C'];
const POS_LABELS: Record<NBAPosition, string> = { PG: '🎯 PG', SG: '🔥 SG', SF: '⚡ SF', PF: '💪 PF', C: '🏔 C' };

function PlayerPhoto({ player, size = 120 }: { player: NBAPlayer & { photoUrl?: string }; size?: number }) {
  const [err, setErr] = useState(false);
  useEffect(() => setErr(false), [player.id]);
  const url = player.photoUrl ?? `https://cdn.nba.com/headshots/nba/latest/260x190/${player.nbaId}.png`;
  return (
    <div style={{ width: size, height: size, borderRadius: '50%', overflow: 'hidden', background: 'linear-gradient(135deg,#1a2a1a,#0a1a0a)', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: size * 0.45, border: '3px solid rgba(255,255,255,0.15)' }}>
      {err ? '🏀'
        // eslint-disable-next-line @next/next/no-img-element
        : <img src={url} alt={player.name} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} onError={() => setErr(true)} />}
    </div>
  );
}

function StatsReveal({ player, isWinner }: { player: NBAPlayer; isWinner: boolean }) {
  const s = player.stats;
  const rows: [string, string][] = [
    ['Points/Game',   String(s.points)],
    ['Rebounds/Game', String(s.rebounds)],
    ['Assists/Game',  String(s.assists)],
  ];
  if (s.blocks) rows.push(['Blocks/Game', String(s.blocks)]);
  return (
    <div style={{ marginTop: 10, width: '100%' }}>
      {rows.map(([label, val]) => (
        <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '5px 10px', background: 'rgba(255,255,255,0.06)', borderRadius: 7, marginBottom: 3, fontSize: 13 }}>
          <span style={{ color: '#94a3b8', fontWeight: 600 }}>{label}</span>
          <span style={{ fontWeight: 900, color: isWinner ? '#f5a623' : '#fff' }}>{val}</span>
        </div>
      ))}
      <div style={{ marginTop: 6, padding: '5px 10px', background: isWinner ? 'rgba(245,166,35,0.15)' : 'rgba(255,255,255,0.04)', borderRadius: 7, display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
        <span style={{ color: '#94a3b8', fontWeight: 600 }}>Season Rating</span>
        <span style={{ fontWeight: 900, color: isWinner ? '#f5a623' : '#fff' }}>{player.rating}</span>
      </div>
    </div>
  );
}

type NBAPlayerWithPhoto = NBAPlayer & { photoUrl?: string };

function shuffle<T>(arr: T[]): T[] { return [...arr].sort(() => Math.random() - 0.5); }
function pickPair(pool: NBAPlayerWithPhoto[]): [NBAPlayerWithPhoto, NBAPlayerWithPhoto] {
  const s = shuffle(pool); return [s[0], s[1]];
}

export default function NBAWhosBetter() {
  const [all,    setAll]    = useState<NBAPlayerWithPhoto[]>([]);
  const [loading, setLoad]  = useState(true);
  const [pos,    setPos]    = useState<NBAPosition>('PG');
  const [pair,   setPair]   = useState<[NBAPlayerWithPhoto, NBAPlayerWithPhoto] | null>(null);
  const [picked, setPicked] = useState<string | null>(null);
  const [score,  setScore]  = useState(0);
  const [total,  setTotal]  = useState(0);

  useEffect(() => {
    fetch('/api/nba-players').then(r => r.json()).then((d: NBAPlayerWithPhoto[]) => {
      setAll(d);
      const pool = d.filter(p => p.position === 'PG');
      if (pool.length >= 2) setPair(pickPair(pool));
      setLoad(false);
    }).catch(() => setLoad(false));
  }, []);

  const pool   = all.filter(p => p.position === pos);
  const winner = pair ? (pair[0].rating >= pair[1].rating ? pair[0] : pair[1]) : null;
  const isRevealed = picked !== null;
  const isCorrect  = picked === winner?.id;

  const handlePick = useCallback((id: string) => {
    if (picked || !winner) return;
    setPicked(id); setTotal(t => t + 1);
    if (id === winner.id) setScore(s => s + 1);
  }, [picked, winner]);

  const handleNext = useCallback(() => {
    setPicked(null);
    if (pool.length >= 2) setPair(pickPair(pool));
  }, [pool]);

  const handlePos = (p: NBAPosition) => {
    setPos(p); setPicked(null);
    const np = all.filter(x => x.position === p);
    if (np.length >= 2) setPair(pickPair(np));
  };

  if (loading) return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(160deg,#0a0e1a,#001a0a,#0a0e1a)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 16 }}>
      <div style={{ fontSize: 48 }}>🏀</div>
      <div style={{ fontSize: 20, fontWeight: 900, color: '#94a3b8' }}>Loading players…</div>
    </div>
  );
  if (!pair) return <div style={{ minHeight: '100vh', background: '#0a0e1a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><div style={{ color: '#ef4444' }}>Couldn't load.</div></div>;

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(160deg,#0a0e1a 0%,#001a0a 60%,#0a0e1a 100%)', display: 'flex', flexDirection: 'column', padding: '16px', gap: 14, maxWidth: 620, margin: '0 auto', width: '100%' }}>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Link href="/" style={{ textDecoration: 'none' }}>
          <div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: 12, padding: '8px 16px', fontSize: 14, fontWeight: 700, color: '#94a3b8' }}>← Home</div>
        </Link>
        <div style={{ fontSize: 20, fontWeight: 900, color: '#fff' }}>⚡ WHO'S BETTER?</div>
        <div style={{ background: 'rgba(245,166,35,0.15)', border: '1px solid rgba(245,166,35,0.4)', borderRadius: 12, padding: '8px 16px', fontSize: 14, fontWeight: 900, color: '#f5a623' }}>{score}/{total}</div>
      </div>

      <div style={{ display: 'flex', gap: 6 }}>
        {POSITIONS.map(p => (
          <button key={p} onClick={() => handlePos(p)} style={{ flex: 1, padding: '9px 2px', borderRadius: 12, border: pos === p ? '2px solid #22c55e' : '2px solid rgba(255,255,255,0.1)', background: pos === p ? 'rgba(34,197,94,0.2)' : 'rgba(255,255,255,0.05)', color: pos === p ? '#4ade80' : '#64748b', fontWeight: 900, fontSize: 12, cursor: 'pointer' }}>
            {POS_LABELS[p]}
          </button>
        ))}
      </div>

      {!isRevealed
        ? <div style={{ textAlign: 'center', fontSize: 17, fontWeight: 700, color: '#cbd5e1' }}>Tap the player with the better 2024-25 season!</div>
        : <div className="animate-bounce-in" style={{ textAlign: 'center', padding: '13px', borderRadius: 16, background: isCorrect ? 'rgba(34,197,94,0.15)' : 'rgba(239,68,68,0.15)', border: `2px solid ${isCorrect ? '#22c55e' : '#ef4444'}`, fontSize: 20, fontWeight: 900, color: isCorrect ? '#22c55e' : '#ef4444' }}>
            {isCorrect ? `✅ CORRECT! ${winner!.name} wins!` : `❌ ${winner!.name} had the better season!`}
          </div>
      }

      <div style={{ display: 'flex', gap: 12, flex: 1 }}>
        {pair.map((player, i) => {
          const isWinner  = player.id === winner?.id;
          const isChosen  = picked === player.id;
          const glowClass = !isRevealed ? '' : isWinner ? 'winner-glow' : isChosen ? 'animate-shake' : '';
          return (
            <button key={player.id} onClick={() => handlePick(player.id)} disabled={isRevealed} className={glowClass}
              style={{ flex: 1, borderRadius: 20, cursor: isRevealed ? 'default' : 'pointer', border: isRevealed ? (isWinner ? '3px solid #f5a623' : '3px solid rgba(255,255,255,0.08)') : '3px solid rgba(255,255,255,0.15)', background: isRevealed ? (isWinner ? 'linear-gradient(160deg,#2a1f00,#1a1400)' : 'rgba(255,255,255,0.03)') : 'linear-gradient(160deg,#0d1f0d,#0a1a0a)', padding: '18px 12px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, position: 'relative', overflow: 'hidden' }}>
              {i === 0 && !isRevealed && <div style={{ position: 'absolute', top: '44%', right: -18, background: '#f5a623', color: '#000', fontWeight: 900, fontSize: 12, padding: '3px 7px', borderRadius: 7, zIndex: 10 }}>VS</div>}
              {isRevealed && isWinner && <div style={{ position: 'absolute', top: 10, right: 12, fontSize: 26 }}>🏆</div>}
              <PlayerPhoto player={player} size={120} />
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 'clamp(13px,3.5vw,17px)', fontWeight: 900, color: '#fff', lineHeight: 1.2 }}>{player.name}</div>
                <div style={{ fontSize: 12, color: '#94a3b8', fontWeight: 600, marginTop: 3 }}>{player.teamAbbr} · {player.position}</div>
              </div>
              {isRevealed && <StatsReveal player={player} isWinner={isWinner} />}
            </button>
          );
        })}
      </div>

      {isRevealed && (
        <button onClick={handleNext} className="animate-bounce-in" style={{ width: '100%', padding: '18px', borderRadius: 18, border: 'none', background: 'linear-gradient(135deg,#16a34a,#15803d)', color: '#fff', fontSize: 20, fontWeight: 900, cursor: 'pointer', letterSpacing: '1px', boxShadow: '0 4px 20px rgba(22,163,74,0.4)' }}>
          NEXT MATCHUP →
        </button>
      )}
      <div style={{ textAlign: 'center', fontSize: 12, color: '#334155', fontWeight: 600 }}>{pool.length} {pos}s loaded · 2024-25 Season</div>
    </div>
  );
}
