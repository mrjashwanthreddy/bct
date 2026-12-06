import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/app/api/lib/db';

export async function POST(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await context.params;
    const body = await request.json();
    const { reason } = body;

    const team = db.teams.getById(id);

    if (!team) {
      return NextResponse.json(
        { error: 'Team not found' },
        { status: 404 }
      );
    }

    const updatedTeam = db.teams.updateById(id, {
      status: 'REJECTED',
      rejected_reason: reason || 'No reason provided',
      rejected_at: new Date().toISOString()
    });

    return NextResponse.json({
      success: true,
      team: updatedTeam,
      message: 'Team rejected'
    });

  } catch (error) {
    console.error('Reject team error:', error);
    return NextResponse.json(
      { error: 'Failed to reject team' },
      { status: 500 }
    );
  }
}
