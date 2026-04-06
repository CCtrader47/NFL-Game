export type Position = 'QB' | 'WR' | 'RB' | 'TE';

export interface PlayerData {
  id: string;
  name: string;
  firstName: string;
  lastName: string;
  team: string;
  teamAbbr: string;
  position: Position;
  photoUrl: string;
  rating: number;
  jerseyNumber?: number;
  stats: {
    passingYards?: number;
    passingTDs?: number;
    interceptions?: number;
    completionPct?: number;
    receivingYards?: number;
    receivingTDs?: number;
    receptions?: number;
    rushingYards?: number;
    rushingTDs?: number;
  };
}

export function getStatLines(player: PlayerData, includeTeam: boolean): string[] {
  const lines: string[] = [];
  const s = player.stats;
  if (player.position === 'QB') {
    if (s.passingYards)            lines.push(`${s.passingYards.toLocaleString()} passing yards`);
    if (s.passingTDs   !== undefined) lines.push(`${s.passingTDs} touchdowns`);
    if (s.interceptions !== undefined) lines.push(`${s.interceptions} interceptions`);
    if (s.completionPct)           lines.push(`${s.completionPct}% completion rate`);
  } else if (player.position === 'WR' || player.position === 'TE') {
    if (s.receivingYards)          lines.push(`${s.receivingYards.toLocaleString()} receiving yards`);
    if (s.receivingTDs !== undefined) lines.push(`${s.receivingTDs} touchdowns`);
    if (s.receptions)              lines.push(`${s.receptions} receptions`);
  } else {
    if (s.rushingYards)            lines.push(`${s.rushingYards.toLocaleString()} rushing yards`);
    if (s.rushingTDs !== undefined) lines.push(`${s.rushingTDs} touchdowns`);
    if (s.receptions)              lines.push(`${s.receptions} receptions`);
  }
  if (includeTeam) lines.push(`Plays for the ${player.team}`);
  return lines;
}

// ── NBA ───────────────────────────────────────────────────────────────────────
export type NBAPosition = 'PG' | 'SG' | 'SF' | 'PF' | 'C';

export interface NBAPlayer {
  id: string;
  name: string;
  firstName: string;
  lastName: string;
  team: string;
  teamAbbr: string;
  position: NBAPosition;
  nbaId: number;
  jerseyNumber: number;
  rating: number;
  stats: { points: number; rebounds: number; assists: number; steals?: number; blocks?: number };
}

export function getNBAStatLines(player: NBAPlayer, includeTeam: boolean): string[] {
  const s = player.stats;
  const lines = [
    `${s.points} points per game`,
    `${s.rebounds} rebounds per game`,
    `${s.assists} assists per game`,
  ];
  if (s.steals) lines.push(`${s.steals} steals per game`);
  if (includeTeam) lines.push(`Plays for the ${player.team}`);
  return lines;
}
