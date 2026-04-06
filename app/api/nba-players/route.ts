import { NextResponse } from 'next/server';
import { NBA_PLAYERS, getNBAPhoto } from '@/data/nba-players';

export async function GET() {
  const data = NBA_PLAYERS.map(p => ({ ...p, photoUrl: getNBAPhoto(p.nbaId) }));
  return NextResponse.json(data);
}
