import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/app/api/lib/db';

export async function GET() {
  try {
    const allTeams = db.teams.getAll().sort((a: any, b: any) =>
      new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );

    return NextResponse.json({
      success: true,
      teams: allTeams
    });
  } catch (error) {
    console.error('Fetch teams error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch teams' },
      { status: 500 }
    );
  }
}