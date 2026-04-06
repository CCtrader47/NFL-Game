'use client';
import { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import type { PlayerData, Position } from '@/data/types';
import { getStatLines } from '@/data/types';

const POSITIONS: Position[] = ['QB', 'WR', 'RB', 'TE'];

function PlayerPhoto({ player, size = 72 }: { player: PlayerData; size?: number }) {
  const [errored, setErrored] = useState(false);
  const [key, setKey] = useState(0);
  useEffect(() => { setErrored(false); setKey(k => k + 1); }, [player.id]);

  return (
    <div style={{
      width: size, height: size, borderRadius: '50%', overflow: 'hidden',
      background: 'linear-gradient(135deg,#1e3a5f,#0f172a)',
      flexShrink: 0,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: size * 0.45,
      border: '2px solid rgba(255,255,255,0.18)',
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

function shuffle<T>(arr: T[]): T[] { return [...arr].sort(() => Math.random() - 0.5); }

function buildRound(all: PlayerData[], hard: boolean, posFilter: Position | 'ALL') {
  const pool = posFilter === 'ALL' ? all : all.filter(p => p.position === posFilter);
  if (pool.length < 4) return null;
  const [answer, ...rest] = shuffle(pool);
  // Distractors must be same position as answer
  const samePos = all.filter(p => p.position === answer.position && p.id !== answer.id);
  const distractors = shuffle(samePos).slice(0, 3);
  if (distractors.length < 3) return null;
  return {
    answer,
    choices: shuffle([answer, ...distractors]),
    statLines: getStatLines(answer, !hard),
  };
}

const STAT_ICONS = ['📊', '🏆', '🎯', '🏟️'];

export default function GuessThePlayer() {
  const [all,    setAll]    = useState<PlayerData[]>([]);
  const [loading, setLoad]  = useState(true);
  const [hard,   setHard]   = useState(false);
  const [pos,    setPos]    = useState<Position | 'ALL'>('ALL');
  const [round,  setRound]  = useState<ReturnType<typeof buildRound>>(null);
  const [picked, setPicked] = useState<string | null>(null);
  const [score,  setScore]  = useState(0);
  const [total,  setTotal]  = useState(0);
  const [streak, setStreak] = useState(0);
  const [best,   setBest]   = useState(0);

  // Keep refs so callbacks always see latest values
  const hardRef = useRef(hard);
  const posRef  = useRef(pos);
  const allRef  = useRef(all);
  hardRef.current = hard;
  posRef.current  = pos;
  allRef.current  = all;

  useEffect(() => {
    fetch('/api/players')
      .then(r => r.json())
      .then((data: PlayerData[]) => {
        setAll(data);
        allRef.current = data;
        setRound(buildRound(data, false, 'ALL'));
        setLoad(false);
      })
      .catch(() => setLoad(false));
  }, []);

  const isRevealed = picked !== null;
  const isCorrect  = round ? picked === round.answer.id : false;

  const handlePick = useCallback((id: string) => {
    if (picked || !round) return;
    setPicked(id);
    setTotal(t => t + 1);
    if (id === round.answer.id) {
      setScore(s => s + 1);
      setStreak(s => { const n = s + 1; setBest(b => Math.max(b, n)); return n; });
    } else {
      setStreak(0);
    }
  }, [picked, round]);

  const handleNext = useCallback(() => {
    setPicked(null);
    setRound(buildRound(allRef.current, hardRef.current, posRef.current));
  }, []);

  const handleHard = (h: boolean) => {
    setHard(h); hardRef.current = h;
    setPicked(null);
    setRound(buildRound(allRef.current, h, posRef.current));
  };

  const handlePos = (p: Position | 'ALL') => {
    setPos(p); posRef.current = p;
    setPicked(null);
    setRound(buildRound(allRef.current, hardRef.current, p));
  };

  const accuracy = total > 0 ? Math.round(score / total * 100) : 0;

  if (loading) return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(160deg,#0a0e1a,#1a0505,#0a0e1a)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 16 }}>
      <div style={{ fontSize: 48 }}>🔍</div>
      <div style={{ fontSize: 20, fontWeight: 900, color: '#94a3b8' }}>Loading players…</div>
    </div>
  );

  if (!round) return (
    <div style={{ minHeight: '100vh', background: '#0a0e1a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ color: '#ef4444', fontSize: 18, fontWeight: 700 }}>Couldn't load players. Check your connection.</div>
    </div>
  );

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(160deg,#0a0e1a 0%,#1a0505 60%,#0a0e1a 100%)',
      display: 'flex', flexDirection: 'column',
      padding: '16px', gap: 14,
      maxWidth: 620, margin: '0 auto', width: '100%',
    }}>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Link href="/" style={{ textDecoration: 'none' }}>
          <div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: 12, padding: '8px 16px', fontSize: 14, fontWeight: 700, color: '#94a3b8' }}>← Home</div>
        </Link>
        <div style={{ fontSize: 18, fontWeight: 900, color: '#fff' }}>🔍 GUESS THE PLAYER</div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 16, fontWeight: 900, color: '#f5a623' }}>{score}/{total}</div>
          <div style={{ fontSize: 11, color: '#64748b', fontWeight: 700 }}>{accuracy}%</div>
        </div>
      </div>

      {/* Streak banner */}
      {streak >= 2 && (
        <div style={{ textAlign: 'center', fontSize: 15, fontWeight: 900, color: '#f5a623', background: 'rgba(245,166,35,0.1)', border: '1px solid rgba(245,166,35,0.3)', borderRadius: 12, padding: '7px' }}>
          🔥 {streak} in a row!
        </div>
      )}

      {/* Controls */}
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        {/* Easy / Hard */}
        <div style={{ display: 'flex', background: 'rgba(255,255,255,0.06)', borderRadius: 12, padding: 3 }}>
          {([false, true] as const).map(h => (
            <button key={String(h)} onClick={() => handleHard(h)} style={{
              padding: '8px 14px', borderRadius: 9, border: 'none',
              background: hard === h ? (h ? '#b91c1c' : '#16a34a') : 'transparent',
              color: hard === h ? '#fff' : '#64748b',
              fontWeight: 900, fontSize: 13, cursor: 'pointer',
            }}>
              {h ? '🔥 Hard' : '⭐ Easy'}
            </button>
          ))}
        </div>

        {/* Position filter */}
        {(['ALL', ...POSITIONS] as (Position | 'ALL')[]).map(p => (
          <button key={p} onClick={() => handlePos(p)} style={{
            flex: 1, padding: '8px 4px', borderRadius: 10,
            border: pos === p ? '2px solid #f5a623' : '2px solid rgba(255,255,255,0.08)',
            background: pos === p ? 'rgba(245,166,35,0.15)' : 'rgba(255,255,255,0.04)',
            color: pos === p ? '#f5a623' : '#64748b',
            fontWeight: 900, fontSize: 12, cursor: 'pointer',
          }}>
            {p}
          </button>
        ))}
      </div>

      {/* Stat clue card */}
      <div style={{ background: 'linear-gradient(135deg,#1a1a2e,#16213e)', borderRadius: 20, padding: '18px', border: '2px solid rgba(255,255,255,0.1)' }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: '#64748b', letterSpacing: '1px', marginBottom: 10 }}>
          2025 SEASON STATS — WHO AM I?
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
          {round.statLines.map((line, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '9px 12px', background: 'rgba(255,255,255,0.05)', borderRadius: 11 }}>
              <span style={{ fontSize: 18 }}>{STAT_ICONS[i] ?? '📋'}</span>
              <span style={{ fontSize: 16, fontWeight: 700, color: '#e2e8f0' }}>{line}</span>
            </div>
          ))}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '9px 12px', background: 'rgba(255,255,255,0.05)', borderRadius: 11 }}>
            <span style={{ fontSize: 18 }}>📍</span>
            <span style={{ fontSize: 16, fontWeight: 700, color: '#94a3b8' }}>
              Position: <span style={{ color: '#60a5fa' }}>{round.answer.position}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Result banner */}
      {isRevealed && (
        <div className="animate-bounce-in" style={{
          textAlign: 'center', padding: '13px', borderRadius: 16,
          background: isCorrect ? 'rgba(34,197,94,0.15)' : 'rgba(239,68,68,0.15)',
          border: `2px solid ${isCorrect ? '#22c55e' : '#ef4444'}`,
          fontSize: 22, fontWeight: 900, color: isCorrect ? '#22c55e' : '#ef4444',
        }}>
          {isCorrect ? '✅ CORRECT!' : `❌ It was ${round.answer.name}!`}
          {isCorrect && streak > 1 && (
            <div style={{ fontSize: 14, color: '#f5a623', marginTop: 3, fontWeight: 700 }}>🔥 {streak} streak!</div>
          )}
        </div>
      )}

      {/* Choice cards — 2×2 grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        {round.choices.map(player => {
          const isAnswer = player.id === round.answer.id;
          const isChosen = picked === player.id;
          const isWrong  = isChosen && !isAnswer;

          let border = 'rgba(255,255,255,0.12)';
          let bg     = 'rgba(255,255,255,0.04)';
          let glow   = '';
          if (isRevealed) {
            if (isAnswer) { border = '#22c55e'; bg = 'rgba(34,197,94,0.12)'; glow = 'correct-glow'; }
            else if (isWrong) { border = '#ef4444'; bg = 'rgba(239,68,68,0.12)'; glow = 'wrong-glow animate-shake'; }
            else { border = 'rgba(255,255,255,0.05)'; bg = 'rgba(255,255,255,0.02)'; }
          }

          return (
            <button key={player.id} onClick={() => handlePick(player.id)} disabled={isRevealed}
              className={glow}
              style={{
                padding: '14px 10px', borderRadius: 16,
                border: `2px solid ${border}`, background: bg,
                cursor: isRevealed ? 'default' : 'pointer',
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
                opacity: isRevealed && !isAnswer && !isChosen ? 0.45 : 1,
                transition: 'border-color 0.2s, background 0.2s',
              }}>

              <PlayerPhoto player={player} size={72} />
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 14, fontWeight: 900, color: '#fff', lineHeight: 1.2 }}>{player.name}</div>
                <div style={{ fontSize: 12, color: '#64748b', fontWeight: 600, marginTop: 2 }}>{player.teamAbbr}</div>
              </div>
              {isRevealed && isAnswer && <div style={{ fontSize: 22 }}>✅</div>}
              {isRevealed && isWrong  && <div style={{ fontSize: 22 }}>❌</div>}
            </button>
          );
        })}
      </div>

      {/* Next button */}
      {isRevealed && (
        <button onClick={handleNext} className="animate-bounce-in" style={{
          width: '100%', padding: '18px', borderRadius: 18, border: 'none',
          background: 'linear-gradient(135deg,#b91c1c,#991b1b)', color: '#fff',
          fontSize: 20, fontWeight: 900, cursor: 'pointer', letterSpacing: '1px',
          boxShadow: '0 4px 20px rgba(185,28,28,0.4)',
        }}>
          NEXT PLAYER →
        </button>
      )}

      {best >= 3 && (
        <div style={{ textAlign: 'center', fontSize: 12, color: '#475569', fontWeight: 700 }}>
          Best streak: 🔥 {best}
        </div>
      )}
    </div>
  );
}
