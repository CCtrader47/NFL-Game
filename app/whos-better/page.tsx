'use client';
import { useState, useCallback } from 'react';
import Link from 'next/link';
import { PLAYERS, getByPosition, getPlayerPhoto, Position, Player } from '@/data/players';

const POSITIONS: Position[] = ['QB', 'WR', 'RB', 'TE'];
const POS_LABELS: Record<Position, string> = { QB: '🎯 QB', WR: '🙌 WR', RB: '💨 RB', TE: '🏆 TE' };

function PlayerPhoto({ player, size = 180 }: { player: Player; size?: number }) {
  const [errored, setErrored] = useState(false);
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        overflow: 'hidden',
        background: 'rgba(255,255,255,0.08)',
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: size * 0.5,
        border: '3px solid rgba(255,255,255,0.15)',
      }}
    >
      {errored ? (
        '🏈'
      ) : (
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

function getRandomPair(pos: Position): [Player, Player] {
  const pool = getByPosition(pos);
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return [shuffled[0], shuffled[1]];
}

function formatStat(label: string, value: number | undefined): string {
  if (value === undefined) return '';
  if (label.includes('yards')) return value.toLocaleString();
  if (label.includes('%')) return value + '%';
  return String(value);
}

function StatsReveal({ player, isWinner }: { player: Player; isWinner: boolean }) {
  const s = player.stats;
  const rows: [string, number | undefined][] = player.position === 'QB'
    ? [['Passing Yards', s.passingYards], ['Touchdowns', s.passingTDs], ['Interceptions', s.interceptions], ['Completion %', s.completionPct]]
    : player.position === 'RB'
    ? [['Rushing Yards', s.rushingYards], ['Touchdowns', s.rushingTDs]]
    : [['Receiving Yards', s.receivingYards], ['Touchdowns', s.receivingTDs], ['Receptions', s.receptions]];

  return (
    <div style={{ marginTop: 12, width: '100%' }}>
      {rows.map(([label, val]) => (
        <div
          key={label}
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            padding: '6px 12px',
            background: 'rgba(255,255,255,0.06)',
            borderRadius: 8,
            marginBottom: 4,
            fontSize: 14,
          }}
        >
          <span style={{ color: '#94a3b8', fontWeight: 600 }}>{label}</span>
          <span style={{ fontWeight: 900, color: isWinner ? '#f5a623' : '#fff' }}>
            {formatStat(label, val)}
          </span>
        </div>
      ))}
      <div
        style={{
          marginTop: 8,
          padding: '6px 12px',
          background: isWinner ? 'rgba(245,166,35,0.15)' : 'rgba(255,255,255,0.04)',
          borderRadius: 8,
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: 14,
        }}
      >
        <span style={{ color: '#94a3b8', fontWeight: 600 }}>Season Rating</span>
        <span style={{ fontWeight: 900, color: isWinner ? '#f5a623' : '#fff' }}>
          {player.rating}/100
        </span>
      </div>
    </div>
  );
}

export default function WhosBetter() {
  const [pos, setPos]         = useState<Position>('QB');
  const [pair, setPair]       = useState<[Player, Player]>(() => getRandomPair('QB'));
  const [picked, setPicked]   = useState<string | null>(null);
  const [score, setScore]     = useState(0);
  const [total, setTotal]     = useState(0);

  const winner = pair[0].rating >= pair[1].rating ? pair[0] : pair[1];
  const loser  = winner === pair[0] ? pair[1] : pair[0];

  const handlePick = useCallback((playerId: string) => {
    if (picked) return;
    setPicked(playerId);
    setTotal(t => t + 1);
    if (playerId === winner.id) setScore(s => s + 1);
  }, [picked, winner]);

  const handleNext = useCallback(() => {
    setPicked(null);
    setPair(getRandomPair(pos));
  }, [pos]);

  const handlePos = (p: Position) => {
    setPos(p);
    setPicked(null);
    setPair(getRandomPair(p));
  };

  const isCorrect  = picked === winner.id;
  const isRevealed = picked !== null;

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(160deg, #0a0e1a 0%, #01204e 60%, #0a0e1a 100%)',
        display: 'flex',
        flexDirection: 'column',
        padding: '16px',
        gap: 16,
        maxWidth: 600,
        margin: '0 auto',
        width: '100%',
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Link href="/" style={{ textDecoration: 'none' }}>
          <div
            style={{
              background: 'rgba(255,255,255,0.1)',
              borderRadius: 12,
              padding: '8px 16px',
              fontSize: 14,
              fontWeight: 700,
              color: '#94a3b8',
            }}
          >
            ← Home
          </div>
        </Link>
        <div style={{ fontSize: 22, fontWeight: 900, color: '#fff' }}>⚡ WHO'S BETTER?</div>
        <div
          style={{
            background: 'rgba(245,166,35,0.15)',
            border: '1px solid rgba(245,166,35,0.4)',
            borderRadius: 12,
            padding: '8px 16px',
            fontSize: 14,
            fontWeight: 900,
            color: '#f5a623',
          }}
        >
          {score}/{total}
        </div>
      </div>

      {/* Position selector */}
      <div style={{ display: 'flex', gap: 8 }}>
        {POSITIONS.map(p => (
          <button
            key={p}
            onClick={() => handlePos(p)}
            style={{
              flex: 1,
              padding: '10px 4px',
              borderRadius: 12,
              border: pos === p ? '2px solid #2563eb' : '2px solid rgba(255,255,255,0.1)',
              background: pos === p ? 'rgba(37,99,235,0.3)' : 'rgba(255,255,255,0.05)',
              color: pos === p ? '#93c5fd' : '#64748b',
              fontWeight: 900,
              fontSize: 14,
              cursor: 'pointer',
            }}
          >
            {POS_LABELS[p]}
          </button>
        ))}
      </div>

      {/* Prompt */}
      {!isRevealed && (
        <div style={{ textAlign: 'center', fontSize: 18, fontWeight: 700, color: '#cbd5e1' }}>
          Tap the player who had the better 2024 season!
        </div>
      )}

      {/* Result banner */}
      {isRevealed && (
        <div
          className="animate-bounce-in"
          style={{
            textAlign: 'center',
            padding: '14px',
            borderRadius: 16,
            background: isCorrect ? 'rgba(34,197,94,0.15)' : 'rgba(239,68,68,0.15)',
            border: `2px solid ${isCorrect ? '#22c55e' : '#ef4444'}`,
            fontSize: 22,
            fontWeight: 900,
            color: isCorrect ? '#22c55e' : '#ef4444',
          }}
        >
          {isCorrect
            ? `✅ CORRECT! ${winner.name} wins!`
            : `❌ ${winner.name} had the better season!`}
        </div>
      )}

      {/* Player cards */}
      <div style={{ display: 'flex', gap: 12, flex: 1 }}>
        {pair.map((player, i) => {
          const isWinner    = player.id === winner.id;
          const isPickedOne = picked === player.id;
          const glowClass   = !isRevealed ? '' : isWinner ? 'winner-glow' : isPickedOne ? 'animate-shake' : '';

          return (
            <button
              key={player.id}
              onClick={() => handlePick(player.id)}
              disabled={isRevealed}
              className={glowClass}
              style={{
                flex: 1,
                borderRadius: 20,
                border: isRevealed
                  ? isWinner
                    ? '3px solid #f5a623'
                    : '3px solid rgba(255,255,255,0.1)'
                  : '3px solid rgba(255,255,255,0.15)',
                background: isRevealed
                  ? isWinner
                    ? 'linear-gradient(160deg, #2a1f00, #1a1400)'
                    : 'rgba(255,255,255,0.03)'
                  : 'linear-gradient(160deg, #1e293b, #0f172a)',
                padding: '20px 12px',
                cursor: isRevealed ? 'default' : 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 10,
                transition: 'transform 0.15s ease',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* VS divider badge on first card */}
              {i === 0 && !isRevealed && (
                <div
                  style={{
                    position: 'absolute',
                    top: '50%',
                    right: -20,
                    transform: 'translateY(-50%)',
                    background: '#f5a623',
                    color: '#000',
                    fontWeight: 900,
                    fontSize: 13,
                    padding: '4px 8px',
                    borderRadius: 8,
                    zIndex: 10,
                  }}
                >
                  VS
                </div>
              )}

              {isRevealed && isWinner && (
                <div
                  style={{
                    fontSize: 28,
                    position: 'absolute',
                    top: 10,
                    right: 12,
                  }}
                >
                  🏆
                </div>
              )}

              <PlayerPhoto player={player} size={120} />

              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 'clamp(14px, 3.5vw, 18px)', fontWeight: 900, color: '#fff', lineHeight: 1.2 }}>
                  {player.name}
                </div>
                <div style={{ fontSize: 13, color: '#94a3b8', fontWeight: 600, marginTop: 3 }}>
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
        <button
          onClick={handleNext}
          className="animate-bounce-in"
          style={{
            width: '100%',
            padding: '18px',
            borderRadius: 18,
            border: 'none',
            background: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
            color: '#fff',
            fontSize: 20,
            fontWeight: 900,
            cursor: 'pointer',
            letterSpacing: '1px',
            boxShadow: '0 4px 20px rgba(37,99,235,0.4)',
          }}
        >
          NEXT MATCHUP →
        </button>
      )}
    </div>
  );
}
