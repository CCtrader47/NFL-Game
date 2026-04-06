import { NextResponse } from 'next/server';
import { connection } from 'next/server';
import type { PlayerData, Position } from '@/data/types';

const TEAM_NAMES: Record<string, string> = {
  ARI: 'Arizona Cardinals',   ATL: 'Atlanta Falcons',      BAL: 'Baltimore Ravens',
  BUF: 'Buffalo Bills',       CAR: 'Carolina Panthers',    CHI: 'Chicago Bears',
  CIN: 'Cincinnati Bengals',  CLE: 'Cleveland Browns',     DAL: 'Dallas Cowboys',
  DEN: 'Denver Broncos',      DET: 'Detroit Lions',        GB:  'Green Bay Packers',
  HOU: 'Houston Texans',      IND: 'Indianapolis Colts',   JAX: 'Jacksonville Jaguars',
  KC:  'Kansas City Chiefs',  LAC: 'LA Chargers',          LAR: 'LA Rams',
  LV:  'Las Vegas Raiders',   MIA: 'Miami Dolphins',       MIN: 'Minnesota Vikings',
  NE:  'New England Patriots',NO:  'New Orleans Saints',   NYG: 'New York Giants',
  NYJ: 'New York Jets',       PHI: 'Philadelphia Eagles',  PIT: 'Pittsburgh Steelers',
  SEA: 'Seattle Seahawks',    SF:  'San Francisco 49ers',  TB:  'Tampa Bay Buccaneers',
  TEN: 'Tennessee Titans',    WAS: 'Washington Commanders',
};

// ── In-memory cache ────────────────────────────────────────────────────────────
const CACHE_TTL = 4 * 60 * 60 * 1000; // 4 hours
let cache: { data: PlayerData[]; at: number } | null = null;

function rating(pos: string, s: Record<string, number>): number {
  switch (pos) {
    case 'QB': return Math.round((s.pass_yd || 0) / 35 + (s.pass_td || 0) * 5 - (s.pass_int || 0) * 3);
    case 'WR': return Math.round((s.rec_yd  || 0) / 9  + (s.rec_td  || 0) * 9);
    case 'TE': return Math.round((s.rec_yd  || 0) / 9  + (s.rec_td  || 0) * 9);
    case 'RB': return Math.round((s.rush_yd || 0) / 11 + (s.rush_td || 0) * 9 + (s.rec_yd || 0) / 20);
    default:   return 0;
  }
}

function hasStats(pos: string, s: Record<string, number>): boolean {
  switch (pos) {
    case 'QB': return (s.pass_yd || 0) >= 200;
    case 'WR':
    case 'TE': return (s.rec_yd  || 0) >= 50;
    case 'RB': return ((s.rush_yd || 0) + (s.rec_yd || 0)) >= 50;
    default:   return false;
  }
}

export async function GET() {
  await connection();

  const now = Date.now();
  if (cache && now - cache.at < CACHE_TTL) {
    return NextResponse.json(cache.data);
  }

  try {
    const [pRes, sRes] = await Promise.all([
      fetch('https://api.sleeper.app/v1/players/nfl',               { next: { revalidate: 86400 } }),
      fetch('https://api.sleeper.app/v1/stats/nfl/regular/2025',    { next: { revalidate: 3600  } }),
    ]);

    if (!pRes.ok || !sRes.ok) throw new Error('Sleeper fetch failed');

    const players: Record<string, Record<string, unknown>> = await pRes.json();
    const stats:   Record<string, Record<string, number>>  = await sRes.json();

    const POSITIONS = new Set<string>(['QB', 'WR', 'RB', 'TE']);

    const result: PlayerData[] = Object.entries(players)
      .filter(([id, p]) => {
        const s = stats[id] ?? {};
        return (
          p.active !== false &&
          typeof p.position === 'string' && POSITIONS.has(p.position) &&
          typeof p.team === 'string' && p.team &&
          typeof p.full_name === 'string' && p.full_name &&
          hasStats(p.position as string, s)
        );
      })
      .map(([id, p]) => {
        const s     = stats[id] ?? {};
        const pos   = p.position as string;
        const abbr  = p.team as string;

        // Completion % — compute from attempts/completions if field missing
        let cmpPct: number | undefined;
        if (s.cmp_pct !== undefined) {
          cmpPct = s.cmp_pct > 1 ? Math.round(s.cmp_pct * 10) / 10 : Math.round(s.cmp_pct * 1000) / 10;
        } else if (s.pass_att && s.pass_att > 0) {
          cmpPct = Math.round((s.pass_cmp || 0) / s.pass_att * 1000) / 10;
        }

        return {
          id,
          name:      p.full_name as string,
          firstName: (p.first_name as string) ?? '',
          lastName:  (p.last_name  as string) ?? '',
          team:      TEAM_NAMES[abbr] ?? abbr,
          teamAbbr:  abbr,
          position:  pos as Position,
          photoUrl:      `https://sleepercdn.com/content/nfl/players/thumb/${id}.jpg`,
          rating:        rating(pos, s),
          jerseyNumber:  typeof p.number === 'number' ? p.number : (p.number ? Number(p.number) : undefined),
          stats: {
            passingYards:   s.pass_yd  ? Math.round(s.pass_yd)  : undefined,
            passingTDs:     s.pass_td  !== undefined ? Math.round(s.pass_td)  : undefined,
            interceptions:  s.pass_int !== undefined ? Math.round(s.pass_int) : undefined,
            completionPct:  cmpPct,
            receivingYards: s.rec_yd   ? Math.round(s.rec_yd)   : undefined,
            receivingTDs:   s.rec_td   !== undefined ? Math.round(s.rec_td)   : undefined,
            receptions:     s.rec      ? Math.round(s.rec)      : undefined,
            rushingYards:   s.rush_yd  ? Math.round(s.rush_yd)  : undefined,
            rushingTDs:     s.rush_td  !== undefined ? Math.round(s.rush_td)  : undefined,
          },
        };
      })
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 300);

    cache = { data: result, at: now };
    return NextResponse.json(result);

  } catch (err) {
    console.error('[players]', err);
    if (cache) return NextResponse.json(cache.data);
    return NextResponse.json([]);
  }
}
