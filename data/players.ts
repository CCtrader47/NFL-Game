export type Position = 'QB' | 'WR' | 'RB' | 'TE';

export interface Player {
  id: string;
  name: string;
  firstName: string;
  lastName: string;
  team: string;
  teamAbbr: string;
  position: Position;
  espnId: string;
  rating: number; // 0-100 based on 2024 season performance
  stats: {
    // QB
    passingYards?: number;
    passingTDs?: number;
    interceptions?: number;
    completionPct?: number;
    // WR / TE
    receivingYards?: number;
    receivingTDs?: number;
    receptions?: number;
    // RB
    rushingYards?: number;
    rushingTDs?: number;
  };
}

export const PLAYERS: Player[] = [
  // ── Quarterbacks ──────────────────────────────────────────────────────────
  {
    id: 'mahomes', name: 'Patrick Mahomes', firstName: 'Patrick', lastName: 'Mahomes',
    team: 'Kansas City Chiefs', teamAbbr: 'KC', position: 'QB', espnId: '3139477', rating: 92,
    stats: { passingYards: 3928, passingTDs: 26, interceptions: 11, completionPct: 63.6 },
  },
  {
    id: 'allen', name: 'Josh Allen', firstName: 'Josh', lastName: 'Allen',
    team: 'Buffalo Bills', teamAbbr: 'BUF', position: 'QB', espnId: '3918298', rating: 93,
    stats: { passingYards: 3731, passingTDs: 28, interceptions: 6, completionPct: 63.6 },
  },
  {
    id: 'lamar', name: 'Lamar Jackson', firstName: 'Lamar', lastName: 'Jackson',
    team: 'Baltimore Ravens', teamAbbr: 'BAL', position: 'QB', espnId: '3916387', rating: 99,
    stats: { passingYards: 4172, passingTDs: 41, interceptions: 4, completionPct: 67.2 },
  },
  {
    id: 'burrow', name: 'Joe Burrow', firstName: 'Joe', lastName: 'Burrow',
    team: 'Cincinnati Bengals', teamAbbr: 'CIN', position: 'QB', espnId: '3915511', rating: 96,
    stats: { passingYards: 4641, passingTDs: 43, interceptions: 10, completionPct: 67.4 },
  },
  {
    id: 'hurts', name: 'Jalen Hurts', firstName: 'Jalen', lastName: 'Hurts',
    team: 'Philadelphia Eagles', teamAbbr: 'PHI', position: 'QB', espnId: '4040715', rating: 85,
    stats: { passingYards: 2903, passingTDs: 18, interceptions: 3, completionPct: 65.9 },
  },
  {
    id: 'stroud', name: 'C.J. Stroud', firstName: 'C.J.', lastName: 'Stroud',
    team: 'Houston Texans', teamAbbr: 'HOU', position: 'QB', espnId: '4432577', rating: 80,
    stats: { passingYards: 2669, passingTDs: 17, interceptions: 5, completionPct: 62.5 },
  },
  {
    id: 'prescott', name: 'Dak Prescott', firstName: 'Dak', lastName: 'Prescott',
    team: 'Dallas Cowboys', teamAbbr: 'DAL', position: 'QB', espnId: '2577417', rating: 82,
    stats: { passingYards: 3475, passingTDs: 25, interceptions: 12, completionPct: 66.3 },
  },
  {
    id: 'purdy', name: 'Brock Purdy', firstName: 'Brock', lastName: 'Purdy',
    team: 'San Francisco 49ers', teamAbbr: 'SF', position: 'QB', espnId: '4360310', rating: 83,
    stats: { passingYards: 3864, passingTDs: 20, interceptions: 12, completionPct: 67.1 },
  },
  {
    id: 'darnold', name: 'Sam Darnold', firstName: 'Sam', lastName: 'Darnold',
    team: 'Minnesota Vikings', teamAbbr: 'MIN', position: 'QB', espnId: '3123076', rating: 84,
    stats: { passingYards: 4319, passingTDs: 35, interceptions: 12, completionPct: 66.9 },
  },
  {
    id: 'cousins', name: 'Kirk Cousins', firstName: 'Kirk', lastName: 'Cousins',
    team: 'Atlanta Falcons', teamAbbr: 'ATL', position: 'QB', espnId: '14880', rating: 74,
    stats: { passingYards: 3508, passingTDs: 18, interceptions: 16, completionPct: 68.4 },
  },
  {
    id: 'tua', name: 'Tua Tagovailoa', firstName: 'Tua', lastName: 'Tagovailoa',
    team: 'Miami Dolphins', teamAbbr: 'MIA', position: 'QB', espnId: '4241479', rating: 78,
    stats: { passingYards: 2099, passingTDs: 16, interceptions: 8, completionPct: 71.3 },
  },
  {
    id: 'geno', name: 'Geno Smith', firstName: 'Geno', lastName: 'Smith',
    team: 'Las Vegas Raiders', teamAbbr: 'LV', position: 'QB', espnId: '15864', rating: 71,
    stats: { passingYards: 3124, passingTDs: 15, interceptions: 10, completionPct: 62.6 },
  },

  // ── Wide Receivers ────────────────────────────────────────────────────────
  {
    id: 'chase', name: "Ja'Marr Chase", firstName: "Ja'Marr", lastName: 'Chase',
    team: 'Cincinnati Bengals', teamAbbr: 'CIN', position: 'WR', espnId: '4262921', rating: 99,
    stats: { receivingYards: 1708, receivingTDs: 17, receptions: 100 },
  },
  {
    id: 'jefferson', name: 'Justin Jefferson', firstName: 'Justin', lastName: 'Jefferson',
    team: 'Minnesota Vikings', teamAbbr: 'MIN', position: 'WR', espnId: '4262116', rating: 96,
    stats: { receivingYards: 1533, receivingTDs: 10, receptions: 103 },
  },
  {
    id: 'hill', name: 'Tyreek Hill', firstName: 'Tyreek', lastName: 'Hill',
    team: 'Miami Dolphins', teamAbbr: 'MIA', position: 'WR', espnId: '3054211', rating: 84,
    stats: { receivingYards: 1084, receivingTDs: 7, receptions: 81 },
  },
  {
    id: 'lamb', name: 'CeeDee Lamb', firstName: 'CeeDee', lastName: 'Lamb',
    team: 'Dallas Cowboys', teamAbbr: 'DAL', position: 'WR', espnId: '4241389', rating: 92,
    stats: { receivingYards: 1194, receivingTDs: 11, receptions: 101 },
  },
  {
    id: 'ajbrown', name: 'A.J. Brown', firstName: 'A.J.', lastName: 'Brown',
    team: 'Philadelphia Eagles', teamAbbr: 'PHI', position: 'WR', espnId: '3925348', rating: 83,
    stats: { receivingYards: 1079, receivingTDs: 7, receptions: 67 },
  },
  {
    id: 'stbrown', name: 'Amon-Ra St. Brown', firstName: 'Amon-Ra', lastName: 'St. Brown',
    team: 'Detroit Lions', teamAbbr: 'DET', position: 'WR', espnId: '4374302', rating: 88,
    stats: { receivingYards: 1263, receivingTDs: 8, receptions: 111 },
  },
  {
    id: 'nacua', name: 'Puka Nacua', firstName: 'Puka', lastName: 'Nacua',
    team: 'Los Angeles Rams', teamAbbr: 'LAR', position: 'WR', espnId: '4433774', rating: 82,
    stats: { receivingYards: 1025, receivingTDs: 4, receptions: 86 },
  },
  {
    id: 'london', name: 'Drake London', firstName: 'Drake', lastName: 'London',
    team: 'Atlanta Falcons', teamAbbr: 'ATL', position: 'WR', espnId: '4432800', rating: 86,
    stats: { receivingYards: 1271, receivingTDs: 7, receptions: 102 },
  },
  {
    id: 'gwilson', name: 'Garrett Wilson', firstName: 'Garrett', lastName: 'Wilson',
    team: 'New York Jets', teamAbbr: 'NYJ', position: 'WR', espnId: '4430807', rating: 83,
    stats: { receivingYards: 1067, receivingTDs: 7, receptions: 87 },
  },
  {
    id: 'waddle', name: 'Jaylen Waddle', firstName: 'Jaylen', lastName: 'Waddle',
    team: 'Miami Dolphins', teamAbbr: 'MIA', position: 'WR', espnId: '4362628', rating: 79,
    stats: { receivingYards: 917, receivingTDs: 6, receptions: 72 },
  },
  {
    id: 'djmoore', name: 'D.J. Moore', firstName: 'D.J.', lastName: 'Moore',
    team: 'Chicago Bears', teamAbbr: 'CHI', position: 'WR', espnId: '3915397', rating: 85,
    stats: { receivingYards: 1364, receivingTDs: 6, receptions: 96 },
  },
  {
    id: 'mclaurin', name: 'Terry McLaurin', firstName: 'Terry', lastName: 'McLaurin',
    team: 'Tennessee Titans', teamAbbr: 'TEN', position: 'WR', espnId: '3915416', rating: 82,
    stats: { receivingYards: 1096, receivingTDs: 8, receptions: 79 },
  },
  {
    id: 'zflowers', name: 'Zay Flowers', firstName: 'Zay', lastName: 'Flowers',
    team: 'Baltimore Ravens', teamAbbr: 'BAL', position: 'WR', espnId: '4362934', rating: 78,
    stats: { receivingYards: 969, receivingTDs: 6, receptions: 76 },
  },
  {
    id: 'deebo', name: 'Deebo Samuel', firstName: 'Deebo', lastName: 'Samuel',
    team: 'San Francisco 49ers', teamAbbr: 'SF', position: 'WR', espnId: '4047646', rating: 74,
    stats: { receivingYards: 670, receivingTDs: 6, receptions: 62 },
  },

  // ── Running Backs ─────────────────────────────────────────────────────────
  {
    id: 'barkley', name: 'Saquon Barkley', firstName: 'Saquon', lastName: 'Barkley',
    team: 'Philadelphia Eagles', teamAbbr: 'PHI', position: 'RB', espnId: '3929630', rating: 99,
    stats: { rushingYards: 2005, rushingTDs: 13 },
  },
  {
    id: 'henry', name: 'Derrick Henry', firstName: 'Derrick', lastName: 'Henry',
    team: 'Baltimore Ravens', teamAbbr: 'BAL', position: 'RB', espnId: '3054037', rating: 97,
    stats: { rushingYards: 1921, rushingTDs: 16 },
  },
  {
    id: 'achane', name: "De'Von Achane", firstName: "De'Von", lastName: 'Achane',
    team: 'Miami Dolphins', teamAbbr: 'MIA', position: 'RB', espnId: '4426401', rating: 87,
    stats: { rushingYards: 906, rushingTDs: 8 },
  },
  {
    id: 'brobinson', name: 'Bijan Robinson', firstName: 'Bijan', lastName: 'Robinson',
    team: 'Atlanta Falcons', teamAbbr: 'ATL', position: 'RB', espnId: '4430737', rating: 85,
    stats: { rushingYards: 914, rushingTDs: 10 },
  },
  {
    id: 'bhall', name: 'Breece Hall', firstName: 'Breece', lastName: 'Hall',
    team: 'New York Jets', teamAbbr: 'NYJ', position: 'RB', espnId: '4360438', rating: 82,
    stats: { rushingYards: 885, rushingTDs: 7 },
  },
  {
    id: 'jacobs', name: 'Josh Jacobs', firstName: 'Josh', lastName: 'Jacobs',
    team: 'Green Bay Packers', teamAbbr: 'GB', position: 'RB', espnId: '3925340', rating: 88,
    stats: { rushingYards: 1329, rushingTDs: 13 },
  },
  {
    id: 'gibbs', name: 'Jahmyr Gibbs', firstName: 'Jahmyr', lastName: 'Gibbs',
    team: 'Detroit Lions', teamAbbr: 'DET', position: 'RB', espnId: '4433772', rating: 87,
    stats: { rushingYards: 1082, rushingTDs: 10 },
  },
  {
    id: 'jcook', name: 'James Cook', firstName: 'James', lastName: 'Cook',
    team: 'Buffalo Bills', teamAbbr: 'BUF', position: 'RB', espnId: '4362940', rating: 88,
    stats: { rushingYards: 1009, rushingTDs: 16 },
  },
  {
    id: 'dmontgomery', name: 'David Montgomery', firstName: 'David', lastName: 'Montgomery',
    team: 'Detroit Lions', teamAbbr: 'DET', position: 'RB', espnId: '3916141', rating: 76,
    stats: { rushingYards: 858, rushingTDs: 6 },
  },
  {
    id: 'pollard', name: 'Tony Pollard', firstName: 'Tony', lastName: 'Pollard',
    team: 'Tennessee Titans', teamAbbr: 'TEN', position: 'RB', espnId: '3916940', rating: 74,
    stats: { rushingYards: 851, rushingTDs: 3 },
  },
  {
    id: 'ajones', name: 'Aaron Jones', firstName: 'Aaron', lastName: 'Jones',
    team: 'Minnesota Vikings', teamAbbr: 'MIN', position: 'RB', espnId: '3054003', rating: 73,
    stats: { rushingYards: 696, rushingTDs: 3 },
  },
  {
    id: 'rwhite', name: 'Rachaad White', firstName: 'Rachaad', lastName: 'White',
    team: 'Tampa Bay Buccaneers', teamAbbr: 'TB', position: 'RB', espnId: '4240525', rating: 72,
    stats: { rushingYards: 461, rushingTDs: 3 },
  },

  // ── Tight Ends ────────────────────────────────────────────────────────────
  {
    id: 'kelce', name: 'Travis Kelce', firstName: 'Travis', lastName: 'Kelce',
    team: 'Kansas City Chiefs', teamAbbr: 'KC', position: 'TE', espnId: '2580895', rating: 88,
    stats: { receivingYards: 823, receivingTDs: 3, receptions: 97 },
  },
  {
    id: 'bowers', name: 'Brock Bowers', firstName: 'Brock', lastName: 'Bowers',
    team: 'Las Vegas Raiders', teamAbbr: 'LV', position: 'TE', espnId: '4432596', rating: 95,
    stats: { receivingYards: 1194, receivingTDs: 5, receptions: 112 },
  },
  {
    id: 'laporta', name: 'Sam LaPorta', firstName: 'Sam', lastName: 'LaPorta',
    team: 'Detroit Lions', teamAbbr: 'DET', position: 'TE', espnId: '4426476', rating: 80,
    stats: { receivingYards: 668, receivingTDs: 4, receptions: 61 },
  },
  {
    id: 'andrews', name: 'Mark Andrews', firstName: 'Mark', lastName: 'Andrews',
    team: 'Baltimore Ravens', teamAbbr: 'BAL', position: 'TE', espnId: '3054117', rating: 82,
    stats: { receivingYards: 671, receivingTDs: 6, receptions: 55 },
  },
  {
    id: 'kittle', name: 'George Kittle', firstName: 'George', lastName: 'Kittle',
    team: 'San Francisco 49ers', teamAbbr: 'SF', position: 'TE', espnId: '3054233', rating: 93,
    stats: { receivingYards: 1106, receivingTDs: 10, receptions: 88 },
  },
  {
    id: 'njoku', name: 'David Njoku', firstName: 'David', lastName: 'Njoku',
    team: 'Cleveland Browns', teamAbbr: 'CLE', position: 'TE', espnId: '3054161', rating: 83,
    stats: { receivingYards: 793, receivingTDs: 6, receptions: 79 },
  },
  {
    id: 'goedert', name: 'Dallas Goedert', firstName: 'Dallas', lastName: 'Goedert',
    team: 'Philadelphia Eagles', teamAbbr: 'PHI', position: 'TE', espnId: '3047856', rating: 81,
    stats: { receivingYards: 744, receivingTDs: 4, receptions: 64 },
  },
  {
    id: 'kincaid', name: 'Dalton Kincaid', firstName: 'Dalton', lastName: 'Kincaid',
    team: 'Buffalo Bills', teamAbbr: 'BUF', position: 'TE', espnId: '4431478', rating: 70,
    stats: { receivingYards: 390, receivingTDs: 2, receptions: 40 },
  },
];

export function getByPosition(pos: Position): Player[] {
  return PLAYERS.filter(p => p.position === pos);
}

export function getPlayerPhoto(espnId: string): string {
  return `https://a.espn.com/combiner/i?img=/i/headshots/nfl/players/full/${espnId}.png&w=426&h=320`;
}

export function getStatLines(player: Player, includeTeam: boolean): string[] {
  const lines: string[] = [];
  const s = player.stats;

  if (player.position === 'QB') {
    lines.push(`${s.passingYards?.toLocaleString()} passing yards`);
    lines.push(`${s.passingTDs} touchdowns`);
    lines.push(`${s.interceptions} interceptions`);
    lines.push(`${s.completionPct}% completion rate`);
  } else if (player.position === 'WR' || player.position === 'TE') {
    lines.push(`${s.receivingYards?.toLocaleString()} receiving yards`);
    lines.push(`${s.receivingTDs} touchdowns`);
    lines.push(`${s.receptions} receptions`);
  } else if (player.position === 'RB') {
    lines.push(`${s.rushingYards?.toLocaleString()} rushing yards`);
    lines.push(`${s.rushingTDs} touchdowns`);
  }

  if (includeTeam) lines.push(`Plays for the ${player.team}`);
  return lines;
}
