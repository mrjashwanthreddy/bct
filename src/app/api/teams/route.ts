import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/app/api/lib/db';

export async function GET() {
  try {
    // Return only approved teams for public view
    const approvedTeams = db.teams.getByStatus('APPROVED')
      .sort((a: any, b: any) => a.team_name.localeCompare(b.team_name));

    return NextResponse.json({
      success: true,
      teams: approvedTeams.map((t: any) => ({
        id: t.id,
        team_name: t.team_name,
        captain_name: t.captain_name,
        city: t.city,
        status: t.status,
        group: t.group,
        players: t.players || [],
        created_at: t.created_at
      }))
    });

  } catch (error) {
    console.error('Fetch teams error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch teams' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      team_name,
      captain_name,
      captain_phone,
      city,
      utr_id,
      payment_screenshot_url,
      players
    } = body;

    // Validate required fields
    if (!team_name || !captain_name || !captain_phone || !utr_id || !payment_screenshot_url || !players) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    // Validate exactly 6 players
    if (!Array.isArray(players) || players.length !== 6) {
      return NextResponse.json(
        { error: 'Team must have exactly 6 players' },
        { status: 400 }
      );
    }

    // Validate phone number
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(captain_phone)) {
      return NextResponse.json(
        { error: 'Invalid phone number format' },
        { status: 400 }
      );
    }

    // Check for duplicate team name
    const existing = db.teams.getAll();
    if (existing.some((t: any) => t.team_name.toLowerCase() === team_name.toLowerCase())) {
      return NextResponse.json(
        { error: 'Team name already exists' },
        { status: 409 }
      );
    }

    // Create new team
    const newTeam = {
      id: Date.now().toString(), // In production, use UUID
      team_name,
      captain_name,
      captain_phone,
      city,
      utr_id,
      payment_screenshot_url,
      status: 'PENDING',
      players: players.map((p: any, idx: number) => ({
        id: (Date.now() + idx).toString(),
        full_name: p.full_name || '',
        phone_number: p.phone_number || '',
        player_role: p.player_role || 'Batsman'
      })),
      group: null,
      rejected_reason: null,
      created_at: new Date().toISOString()
    };

    db.teams.add(newTeam);

    return NextResponse.json({
      success: true,
      teamId: newTeam.id,
      message: 'Registration submitted successfully. Pending admin approval.'
    }, { status: 201 });

  } catch (error) {
    console.error('Create team error:', error);
    return NextResponse.json(
      { error: 'Failed to create registration' },
      { status: 500 }
    );
  }
}
