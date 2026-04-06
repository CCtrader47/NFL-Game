'use client';
import { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import type { NBAPlayer, NBAPosition } from '@/data/types';
import { getNBAStatLines } from '@/data/types';

const POSITIONS: NBAPosition[] = ['PG', 'SG', 'SF', 'PF', 'C'];
const ICONS = ['🏀', '🏆', '🎯', '💫'];
type P = NBAPlayer & { photoUrl?: string };

function PlayerPhoto({ player, size = 72 }: { player: P; size?: number }) {
  const [err, setErr] = useState(false);
  useEffect(() => setErr(false), [player.id]);
  const url = player.photoUrl ?? `https://cdn.nba.com/headshots/nba/latest/260x190/${player.nbaId}.png`;
  return (
    <div style={{ width: size, height: size, borderRadius: '50%', overflow: 'hidden', background: 'linear-gradient(135deg,#1a2a1a,#0a1a0a)', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: size * 0.45, border: '2px solid rgba(255,255,255,0.18)' }}>
      {err ? '🏀'
        // eslint-disable-next-line @next/next/no-img-element
        : <img src={url} alt={player.name} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} onError={() => setErr(true)} />}
    </div>
  );
}

function shuffle<T>(arr: T[]): T[] { return [...arr].sort(() => Math.random() - 0.5); }
function buildRound(all: P[], hard: boolean, pos: NBAPosition | 'ALL') {
  const pool = pos === 'ALL' ? all : all.filter(p => p.position === pos);
  if (pool.length < 4) return null;
  const [answer, ...rest] = shuffle(pool);
  const samePos = all.filter(p => p.position === answer.position && p.id !== answer.id);
  const distractors = shuffle(samePos).slice(0, 3);
  if (distractors.length < 3) return null;
  return { answer, choices: shuffle([answer, ...distractors]), statLines: getNBAStatLines(answer, !hard) };
}

export default function NBAGuessPlayer() {
  const [all,    setAll]    = useState<P[]>([]);
  const [loading, setLoad]  = useState(true);
  const [hard,   setHard]   = useState(false);
  const [pos,    setPos]    = useState<NBAPosition | 'ALL'>('ALL');
  const [round,  setRound]  = useState<ReturnType<typeof buildRound>>(null);
  const [picked, setPicked] = useState<string | null>(null);
  const [score,  setScore]  = useState(0);
  const [total,  setTotal]  = useState(0);
  const [streak, setStreak] = useState(0);
  const [best,   setBest]   = useState(0);
  const hardRef = useRef(hard); const posRef = useRef(pos); const allRef = useRef(all);
  hardRef.current = hard; posRef.current = pos; allRef.current = all;

  useEffect(() => {
    fetch('/api/nba-players').then(r => r.json()).then((d: P[]) => {
      setAll(d); allRef.current = d;
      setRound(buildRound(d, false, 'ALL'));
      setLoad(false);
    }).catch(() => setLoad(false));
  }, []);

  const isRevealed = picked !== null;
  const isCorrect  = round ? picked === round.answer.id : false;

  const handlePick = useCallback((id: string) => {
    if (picked || !round) return;
    setPicked(id); setTotal(t => t + 1);
    if (id === round.answer.id) { setScore(s => s + 1); setStreak(s => { const n = s + 1; setBest(b => Math.max(b, n)); return n; }); }
    else { setStreak(0); }
  }, [picked, round]);

  const handleNext = useCallback(() => { setPicked(null); setRound(buildRound(allRef.current, hardRef.current, posRef.current)); }, []);
  const handleHard = (h: boolean) => { setHard(h); hardRef.current = h; setPicked(null); setRound(buildRound(allRef.current, h, posRef.current)); };
  const handlePos  = (p: NBAPosition | 'ALL') => { setPos(p); posRef.current = p; setPicked(null); setRound(buildRound(allRef.current, hardRef.current, p)); };
  const accuracy = total > 0 ? Math.round(score / total * 100) : 0;

  if (loading) return <div style={{ minHeight: '100vh', background: 'linear-gradient(160deg,#0a0e1a,#001a0a,#0a0e1a)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 16 }}><div style={{ fontSize: 48 }}>🏀</div><div style={{ fontSize: 20, fontWeight: 900, color: '#94a3b8' }}>Loading…</div></div>;
  if (!round) return <div style={{ minHeight: '100vh', background: '#0a0e1a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><div style={{ color: '#ef4444' }}>Couldn't load.</div></div>;

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(160deg,#0a0e1a 0%,#001a0a 60%,#0a0e1a 100%)', display: 'flex', flexDirection: 'column', padding: '16px', gap: 14, maxWidth: 620, margin: '0 auto', width: '100%' }}>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Link href="/" style={{ textDecoration: 'none' }}><div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: 12, padding: '8px 16px', fontSize: 14, fontWeight: 700, color: '#94a3b8' }}>← Home</div></Link>
        <div style={{ fontSize: 18, fontWeight: 900, color: '#fff' }}>🔍 GUESS THE PLAYER</div>
        <div style={{ textAlign: 'right' }}><div style={{ fontSize: 16, fontWeight: 900, color: '#f5a623' }}>{score}/{total}</div><div style={{ fontSize: 11, color: '#64748b', fontWeight: 700 }}>{accuracy}%</div></div>
      </div>

      {streak >= 2 && <div style={{ textAlign: 'center', fontSize: 15, fontWeight: 900, color: '#f5a623', background: 'rgba(245,166,35,0.1)', border: '1px solid rgba(245,166,35,0.3)', borderRadius: 12, padding: '7px' }}>🔥 {streak} in a row!</div>}

      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <div style={{ display: 'flex', background: 'rgba(255,255,255,0.06)', borderRadius: 12, padding: 3 }}>
          {([false, true] as const).map(h => (
            <button key={String(h)} onClick={() => handleHard(h)} style={{ padding: '8px 14px', borderRadius: 9, border: 'none', background: hard === h ? (h ? '#b91c1c' : '#16a34a') : 'transparent', color: hard === h ? '#fff' : '#64748b', fontWeight: 900, fontSize: 13, cursor: 'pointer' }}>
              {h ? '🔥 Hard' : '⭐ Easy'}
            </button>
          ))}
        </div>
        {(['ALL', ...POSITIONS] as (NBAPosition | 'ALL')[]).map(p => (
          <button key={p} onClick={() => handlePos(p)} style={{ flex: 1, padding: '8px 2px', borderRadius: 10, border: pos === p ? '2px solid #22c55e' : '2px solid rgba(255,255,255,0.08)', background: pos === p ? 'rgba(34,197,94,0.15)' : 'rgba(255,255,255,0.04)', color: pos === p ? '#4ade80' : '#64748b', fontWeight: 900, fontSize: 11, cursor: 'pointer' }}>{p}</button>
        ))}
      </div>

      <div style={{ background: 'linear-gradient(135deg,#001a1a,#002a2a)', borderRadius: 20, padding: '18px', border: '2px solid rgba(34,197,94,0.2)' }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: '#64748b', letterSpacing: '1px', marginBottom: 10 }}>2024-25 SEASON STATS — WHO AM I?</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
          {round.statLines.map((line, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '9px 12px', background: 'rgba(255,255,255,0.05)', borderRadius: 11 }}>
              <span style={{ fontSize: 18 }}>{ICONS[i] ?? '📋'}</span>
              <span style={{ fontSize: 16, fontWeight: 700, color: '#e2e8f0' }}>{line}</span>
            </div>
          ))}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '9px 12px', background: 'rgba(255,255,255,0.05)', borderRadius: 11 }}>
            <span style={{ fontSize: 18 }}>📍</span>
            <span style={{ fontSize: 16, fontWeight: 700, color: '#94a3b8' }}>Position: <span style={{ color: '#4ade80' }}>{round.answer.position}</span></span>
          </div>
        </div>
      </div>

      {isRevealed && <div className="animate-bounce-in" style={{ textAlign: 'center', padding: '13px', borderRadius: 16, background: isCorrect ? 'rgba(34,197,94,0.15)' : 'rgba(239,68,68,0.15)', border: `2px solid ${isCorrect ? '#22c55e' : '#ef4444'}`, fontSize: 22, fontWeight: 900, color: isCorrect ? '#22c55e' : '#ef4444' }}>
        {isCorrect ? '✅ CORRECT!' : `❌ It was ${round.answer.name}!`}
        {isCorrect && streak > 1 && <div style={{ fontSize: 14, color: '#f5a623', marginTop: 3, fontWeight: 700 }}>🔥 {streak} streak!</div>}
      </div>}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        {round.choices.map(player => {
          const isAnswer = player.id === round.answer.id;
          const isChosen = picked === player.id;
          const isWrong  = isChosen && !isAnswer;
          let border = 'rgba(255,255,255,0.12)', bg = 'rgba(255,255,255,0.04)', glow = '';
          if (isRevealed) {
            if (isAnswer)     { border = '#22c55e'; bg = 'rgba(34,197,94,0.12)';  glow = 'correct-glow'; }
            else if (isWrong) { border = '#ef4444'; bg = 'rgba(239,68,68,0.12)';  glow = 'wrong-glow animate-shake'; }
            else              { border = 'rgba(255,255,255,0.05)'; bg = 'rgba(255,255,255,0.02)'; }
          }
          return (
            <button key={player.id} onClick={() => handlePick(player.id)} disabled={isRevealed} className={glow}
              style={{ padding: '14px 10px', borderRadius: 16, border: `2px solid ${border}`, background: bg, cursor: isRevealed ? 'default' : 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, opacity: isRevealed && !isAnswer && !isChosen ? 0.45 : 1 }}>
              <PlayerPhoto player={player} size={72} />
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 14, fontWeight: 900, color: '#fff', lineHeight: 1.2 }}>{player.name}</div>
              </div>
              {isRevealed && isAnswer && <div style={{ fontSize: 22 }}>✅</div>}
              {isRevealed && isWrong  && <div style={{ fontSize: 22 }}>❌</div>}
            </button>
          );
        })}
      </div>

      {isRevealed && <button onClick={handleNext} className="animate-bounce-in" style={{ width: '100%', padding: '18px', borderRadius: 18, border: 'none', background: 'linear-gradient(135deg,#166534,#14532d)', color: '#fff', fontSize: 20, fontWeight: 900, cursor: 'pointer', letterSpacing: '1px', boxShadow: '0 4px 20px rgba(22,101,52,0.4)' }}>NEXT PLAYER →</button>}
      {best >= 3 && <div style={{ textAlign: 'center', fontSize: 12, color: '#475569', fontWeight: 700 }}>Best streak: 🔥 {best}</div>}
    </div>
  );
}
