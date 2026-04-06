'use client';
import { useState, useCallback, useRef } from 'react';
import Link from 'next/link';
import { PLAYERS, getStatLines, getPlayerPhoto, Position, Player } from '@/data/players';

const POSITIONS: Position[] = ['QB', 'WR', 'RB', 'TE'];

function PlayerPhoto({ player, size = 80 }: { player: Player; size?: number }) {
  const [errored, setErrored] = useState(false);
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        overflow: 'hidden',
        background: 'rgba(255,255,255,0.1)',
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: size * 0.45,
        border: '2px solid rgba(255,255,255,0.2)',
      }}
    >
      {errored ? '🏈' : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={getPlayerPhoto(player.espnId)}
          alt={player.name}
          width={size}
          height={size}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          onError={() => setErrored(true)}
        />
      )}
    </div>
  );
}

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

function buildRound(hardMode: boolean, posFilter: Position | 'ALL'): {
  answer: Player;
  choices: Player[];
  statLines: string[];
} {
  const pool = posFilter === 'ALL'
    ? PLAYERS
    : PLAYERS.filter(p => p.position === posFilter);

  const shuffled  = shuffle(pool);
  const answer    = shuffled[0];

  // Distractors: same position as answer
  const samePos   = PLAYERS.filter(p => p.position === answer.position && p.id !== answer.id);
  const distractors = shuffle(samePos).slice(0, 3);

  const choices   = shuffle([answer, ...distractors]);
  const statLines = getStatLines(answer, !hardMode);

  return { answer, choices, statLines };
}

export default function GuessThePlayer() {
  const [hard, setHard]       = useState(false);
  const [pos, setPos]         = useState<Position | 'ALL'>('ALL');
  const [round, setRound]     = useState(() => buildRound(false, 'ALL'));
  const [picked, setPicked]   = useState<string | null>(null);
  const [score, setScore]     = useState(0);
  const [total, setTotal]     = useState(0);
  const [streak, setStreak]   = useState(0);
  const [bestStreak, setBest] = useState(0);
  const hardRef               = useRef(hard);
  const posRef                = useRef(pos);
  hardRef.current = hard;
  posRef.current  = pos;

  const isRevealed = picked !== null;
  const isCorrect  = picked === round.answer.id;

  const handlePick = useCallback((playerId: string) => {
    if (picked) return;
    setPicked(playerId);
    setTotal(t => t + 1);
    if (playerId === round.answer.id) {
      setScore(s => s + 1);
      setStreak(s => {
        const next = s + 1;
        setBest(b => Math.max(b, next));
        return next;
      });
    } else {
      setStreak(0);
    }
  }, [picked, round.answer.id]);

  const handleNext = useCallback(() => {
    setPicked(null);
    setRound(buildRound(hardRef.current, posRef.current));
  }, []);

  const handleHardToggle = (newHard: boolean) => {
    setHard(newHard);
    hardRef.current = newHard;
    setPicked(null);
    setRound(buildRound(newHard, posRef.current));
  };

  const handlePos = (p: Position | 'ALL') => {
    setPos(p);
    posRef.current = p;
    setPicked(null);
    setRound(buildRound(hardRef.current, p));
  };

  const accuracy = total > 0 ? Math.round((score / total) * 100) : 0;

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(160deg, #0a0e1a 0%, #1a0505 60%, #0a0e1a 100%)',
        display: 'flex',
        flexDirection: 'column',
        padding: '16px',
        gap: 14,
        maxWidth: 600,
        margin: '0 auto',
        width: '100%',
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Link href="/" style={{ textDecoration: 'none' }}>
          <div style={{ background: 'rgba(255,255,255,0.1)', borderRadius: 12, padding: '8px 16px', fontSize: 14, fontWeight: 700, color: '#94a3b8' }}>
            ← Home
          </div>
        </Link>
        <div style={{ fontSize: 20, fontWeight: 900, color: '#fff' }}>🔍 GUESS THE PLAYER</div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 16, fontWeight: 900, color: '#f5a623' }}>{score}/{total}</div>
          <div style={{ fontSize: 11, color: '#64748b', fontWeight: 700 }}>{accuracy}%</div>
        </div>
      </div>

      {/* Streak */}
      {streak >= 2 && (
        <div
          style={{
            textAlign: 'center',
            fontSize: 16,
            fontWeight: 900,
            color: '#f5a623',
            background: 'rgba(245,166,35,0.1)',
            border: '1px solid rgba(245,166,35,0.3)',
            borderRadius: 12,
            padding: '8px',
          }}
        >
          🔥 {streak} in a row!
        </div>
      )}

      {/* Controls */}
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {/* Difficulty */}
        <div style={{ display: 'flex', background: 'rgba(255,255,255,0.06)', borderRadius: 12, padding: 3, gap: 2 }}>
          {[false, true].map(isHard => (
            <button
              key={String(isHard)}
              onClick={() => handleHardToggle(isHard)}
              style={{
                padding: '8px 16px',
                borderRadius: 10,
                border: 'none',
                background: hard === isHard ? (isHard ? '#b91c1c' : '#16a34a') : 'transparent',
                color: hard === isHard ? '#fff' : '#64748b',
                fontWeight: 900,
                fontSize: 13,
                cursor: 'pointer',
              }}
            >
              {isHard ? '🔥 Hard' : '⭐ Easy'}
            </button>
          ))}
        </div>

        {/* Position filter */}
        <div style={{ display: 'flex', gap: 4, flex: 1 }}>
          {(['ALL', ...POSITIONS] as (Position | 'ALL')[]).map(p => (
            <button
              key={p}
              onClick={() => handlePos(p)}
              style={{
                flex: 1,
                padding: '8px 4px',
                borderRadius: 10,
                border: pos === p ? '2px solid #f5a623' : '2px solid rgba(255,255,255,0.08)',
                background: pos === p ? 'rgba(245,166,35,0.15)' : 'rgba(255,255,255,0.04)',
                color: pos === p ? '#f5a623' : '#64748b',
                fontWeight: 900,
                fontSize: 12,
                cursor: 'pointer',
              }}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Stat clue card */}
      <div
        style={{
          background: 'linear-gradient(135deg, #1a1a2e, #16213e)',
          borderRadius: 20,
          padding: '20px 20px',
          border: '2px solid rgba(255,255,255,0.1)',
        }}
      >
        <div style={{ fontSize: 13, fontWeight: 700, color: '#64748b', letterSpacing: '1px', marginBottom: 12 }}>
          2024 SEASON STATS — WHO AM I?
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {round.statLines.map((line, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '10px 14px',
                background: 'rgba(255,255,255,0.05)',
                borderRadius: 12,
              }}
            >
              <span style={{ fontSize: 20 }}>
                {i === 0 ? '📊' : i === 1 ? '🏆' : i === 2 ? '🎯' : '🏟️'}
              </span>
              <span style={{ fontSize: 17, fontWeight: 700, color: '#e2e8f0' }}>{line}</span>
            </div>
          ))}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '10px 14px',
              background: 'rgba(255,255,255,0.05)',
              borderRadius: 12,
            }}
          >
            <span style={{ fontSize: 20 }}>📍</span>
            <span style={{ fontSize: 17, fontWeight: 700, color: '#94a3b8' }}>
              Position: <span style={{ color: '#60a5fa' }}>{round.answer.position}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Result overlay */}
      {isRevealed && (
        <div
          className="animate-bounce-in"
          style={{
            textAlign: 'center',
            padding: '14px',
            borderRadius: 16,
            background: isCorrect ? 'rgba(34,197,94,0.15)' : 'rgba(239,68,68,0.15)',
            border: `2px solid ${isCorrect ? '#22c55e' : '#ef4444'}`,
          }}
        >
          <div style={{ fontSize: 24, fontWeight: 900, color: isCorrect ? '#22c55e' : '#ef4444' }}>
            {isCorrect ? '✅ CORRECT!' : `❌ It was ${round.answer.name}!`}
          </div>
          {isCorrect && streak > 1 && (
            <div style={{ fontSize: 14, color: '#f5a623', marginTop: 4, fontWeight: 700 }}>
              🔥 {streak} streak!
            </div>
          )}
        </div>
      )}

      {/* Choice cards */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        {round.choices.map(player => {
          const isAnswer   = player.id === round.answer.id;
          const isChosen   = picked === player.id;
          const isWrong    = isChosen && !isAnswer;

          let borderColor = 'rgba(255,255,255,0.12)';
          let bgColor     = 'rgba(255,255,255,0.04)';
          let glowClass   = '';

          if (isRevealed) {
            if (isAnswer) {
              borderColor = '#22c55e';
              bgColor     = 'rgba(34,197,94,0.12)';
              glowClass   = 'correct-glow';
            } else if (isWrong) {
              borderColor = '#ef4444';
              bgColor     = 'rgba(239,68,68,0.12)';
              glowClass   = 'wrong-glow animate-shake';
            } else {
              borderColor = 'rgba(255,255,255,0.06)';
              bgColor     = 'rgba(255,255,255,0.02)';
            }
          }

          return (
            <button
              key={player.id}
              onClick={() => handlePick(player.id)}
              disabled={isRevealed}
              className={glowClass}
              style={{
                padding: '14px 10px',
                borderRadius: 16,
                border: `2px solid ${borderColor}`,
                background: bgColor,
                cursor: isRevealed ? 'default' : 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 8,
                transition: 'border-color 0.2s ease, background 0.2s ease',
                opacity: isRevealed && !isAnswer && !isChosen ? 0.5 : 1,
              }}
            >
              <PlayerPhoto player={player} size={70} />
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 14, fontWeight: 900, color: '#fff', lineHeight: 1.2 }}>
                  {player.name}
                </div>
                <div style={{ fontSize: 12, color: '#64748b', fontWeight: 600, marginTop: 2 }}>
                  {player.teamAbbr}
                </div>
              </div>
              {isRevealed && isAnswer && (
                <div style={{ fontSize: 20 }}>✅</div>
              )}
              {isRevealed && isWrong && (
                <div style={{ fontSize: 20 }}>❌</div>
              )}
            </button>
          );
        })}
      </div>

      {/* Next button */}
      {isRevealed && (
        <button
          onClick={handleNext}
          className="animate-bounce-in"
          style={{
            width: '100%',
            padding: '18px',
            borderRadius: 18,
            border: 'none',
            background: 'linear-gradient(135deg, #b91c1c, #991b1b)',
            color: '#fff',
            fontSize: 20,
            fontWeight: 900,
            cursor: 'pointer',
            letterSpacing: '1px',
            boxShadow: '0 4px 20px rgba(185,28,28,0.4)',
          }}
        >
          NEXT PLAYER →
        </button>
      )}

      {/* Best streak */}
      {bestStreak >= 3 && (
        <div style={{ textAlign: 'center', fontSize: 13, color: '#475569', fontWeight: 700 }}>
          Best streak: 🔥 {bestStreak}
        </div>
      )}
    </div>
  );
}
