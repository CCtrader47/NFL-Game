'use client';
import { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import type { PlayerData } from '@/data/types';

function PlayerPhoto({ photoUrl, name, size = 80 }: { photoUrl: string; name: string; size?: number }) {
  const [err, setErr] = useState(false);
  return (
    <div style={{ width: size, height: size, borderRadius: '50%', overflow: 'hidden', background: 'linear-gradient(135deg,#1e3a5f,#0f172a)', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: size * 0.45, border: '2px solid rgba(255,255,255,0.18)' }}>
      {err ? '🏈'
        // eslint-disable-next-line @next/next/no-img-element
        : <img src={photoUrl} alt={name} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} onError={() => setErr(true)} />}
    </div>
  );
}

function shuffle<T>(arr: T[]): T[] { return [...arr].sort(() => Math.random() - 0.5); }

function buildRound(all: PlayerData[]) {
  const withNum = all.filter(p => p.jerseyNumber !== undefined && p.jerseyNumber !== null);
  if (withNum.length < 4) return null;
  const answer = shuffle(withNum)[0];
  const samePos = withNum.filter(p => p.position === answer.position && p.id !== answer.id);
  const distractors = shuffle(samePos).slice(0, 3);
  if (distractors.length < 3) return null;
  return { answer, choices: shuffle([answer, ...distractors]) };
}

export default function GuessTheNumber() {
  const [all,    setAll]    = useState<PlayerData[]>([]);
  const [loading, setLoad]  = useState(true);
  const [round,  setRound]  = useState<ReturnType<typeof buildRound>>(null);
  const [picked, setPicked] = useState<string | null>(null);
  const [score,  setScore]  = useState(0);
  const [total,  setTotal]  = useState(0);
  const [streak, setStreak] = useState(0);
  const [best,   setBest]   = useState(0);
  const allRef = useRef(all);
  allRef.current = all;

  useEffect(() => {
    fetch('/api/players').then(r => r.json()).then((d: PlayerData[]) => {
      setAll(d); allRef.current = d;
      setRound(buildRound(d));
      setLoad(false);
    }).catch(() => setLoad(false));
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
    } else { setStreak(0); }
  }, [picked, round]);

  const handleNext = useCallback(() => {
    setPicked(null);
    setRound(buildRound(allRef.current));
  }, []);

  if (loading) return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(160deg,#0a0e1a,#1a1000,#0a0e1a)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 16 }}>
      <div style={{ fontSize: 48 }}>🔢</div>
      <div style={{ fontSize: 20, fontWeight: 900, color: '#94a3b8' }}>Loading players…</div>
    </div>
  );
  if (!round) return (
    <div style={{ minHeight: '100vh', background: '#0a0e1a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ color: '#ef4444', fontSize: 18, fontWeight: 700 }}>Couldn't load players.</div>
    </div>
  );

  const accuracy = total > 0 ? Math.round(score / total * 100) : 0;

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(160deg,#0a0e1a 0%,#1a1000 60%,#0a0e1a 100%)', display: 'flex', flexDirection: 'column', padding: '16px', gap: 14, maxWidth: 620, margin: '0 auto', width: '100%' }}>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Link href="/" style={{ textDecoration: 'none' }}>
          <div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: 12, padding: '8px 16px', fontSize: 14, fontWeight: 700, color: '#94a3b8' }}>← Home</div>
        </Link>
        <div style={{ fontSize: 18, fontWeight: 900, color: '#fff' }}>🔢 GUESS THE NUMBER</div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 16, fontWeight: 900, color: '#f5a623' }}>{score}/{total}</div>
          <div style={{ fontSize: 11, color: '#64748b', fontWeight: 700 }}>{accuracy}%</div>
        </div>
      </div>

      {streak >= 2 && (
        <div style={{ textAlign: 'center', fontSize: 15, fontWeight: 900, color: '#f5a623', background: 'rgba(245,166,35,0.1)', border: '1px solid rgba(245,166,35,0.3)', borderRadius: 12, padding: '7px' }}>
          🔥 {streak} in a row!
        </div>
      )}

      {/* Number clue card */}
      <div style={{ background: 'linear-gradient(135deg,#1a1a00,#16180e)', borderRadius: 20, padding: '28px 20px', border: '2px solid rgba(245,166,35,0.3)', textAlign: 'center' }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: '#64748b', letterSpacing: '1px', marginBottom: 16 }}>
          🏈 NFL — WHO WEARS THIS NUMBER?
        </div>
        <div style={{ fontSize: 80, fontWeight: 900, color: '#f5a623', lineHeight: 1, letterSpacing: '-2px', textShadow: '0 0 40px rgba(245,166,35,0.4)' }}>
          #{round.answer.jerseyNumber}
        </div>
        <div style={{ marginTop: 16, fontSize: 20, fontWeight: 700, color: '#e2e8f0' }}>
          {round.answer.team}
        </div>
        <div style={{ marginTop: 6, fontSize: 14, color: '#64748b', fontWeight: 600 }}>
          Position: <span style={{ color: '#60a5fa' }}>{round.answer.position}</span>
        </div>
      </div>

      {/* Result banner */}
      {isRevealed && (
        <div className="animate-bounce-in" style={{ textAlign: 'center', padding: '13px', borderRadius: 16, background: isCorrect ? 'rgba(34,197,94,0.15)' : 'rgba(239,68,68,0.15)', border: `2px solid ${isCorrect ? '#22c55e' : '#ef4444'}`, fontSize: 22, fontWeight: 900, color: isCorrect ? '#22c55e' : '#ef4444' }}>
          {isCorrect ? '✅ CORRECT!' : `❌ It was ${round.answer.name}!`}
          {isCorrect && streak > 1 && <div style={{ fontSize: 14, color: '#f5a623', marginTop: 3, fontWeight: 700 }}>🔥 {streak} streak!</div>}
        </div>
      )}

      {/* Choice cards */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        {round.choices.map(player => {
          const isAnswer = player.id === round.answer.id;
          const isChosen = picked === player.id;
          const isWrong  = isChosen && !isAnswer;
          let border = 'rgba(255,255,255,0.12)';
          let bg     = 'rgba(255,255,255,0.04)';
          let glow   = '';
          if (isRevealed) {
            if (isAnswer)     { border = '#22c55e'; bg = 'rgba(34,197,94,0.12)';  glow = 'correct-glow'; }
            else if (isWrong) { border = '#ef4444'; bg = 'rgba(239,68,68,0.12)';  glow = 'wrong-glow animate-shake'; }
            else              { border = 'rgba(255,255,255,0.05)'; bg = 'rgba(255,255,255,0.02)'; }
          }
          return (
            <button key={player.id} onClick={() => handlePick(player.id)} disabled={isRevealed} className={glow}
              style={{ padding: '14px 10px', borderRadius: 16, border: `2px solid ${border}`, background: bg, cursor: isRevealed ? 'default' : 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, opacity: isRevealed && !isAnswer && !isChosen ? 0.45 : 1 }}>
              <PlayerPhoto photoUrl={player.photoUrl} name={player.name} size={72} />
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 14, fontWeight: 900, color: '#fff', lineHeight: 1.2 }}>{player.name}</div>
              </div>
              {isRevealed && isAnswer && <div style={{ fontSize: 22 }}>✅</div>}
              {isRevealed && isWrong  && <div style={{ fontSize: 22 }}>❌</div>}
            </button>
          );
        })}
      </div>

      {isRevealed && (
        <button onClick={handleNext} className="animate-bounce-in" style={{ width: '100%', padding: '18px', borderRadius: 18, border: 'none', background: 'linear-gradient(135deg,#92400e,#78350f)', color: '#fff', fontSize: 20, fontWeight: 900, cursor: 'pointer', letterSpacing: '1px', boxShadow: '0 4px 20px rgba(146,64,14,0.4)' }}>
          NEXT NUMBER →
        </button>
      )}
      {best >= 3 && <div style={{ textAlign: 'center', fontSize: 12, color: '#475569', fontWeight: 700 }}>Best streak: 🔥 {best}</div>}
    </div>
  );
}
