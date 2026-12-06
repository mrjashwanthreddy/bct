import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';

// Only allow the 2 predefined admin accounts
const ADMIN_CREDENTIALS: { username: string; passwordHash: string }[] = [
  {
    username: process.env.ADMIN_1_USER || 'admin1',
    passwordHash: process.env.ADMIN_1_HASH || bcrypt.hashSync('admin123', 12)
  },
  {
    username: process.env.ADMIN_2_USER || 'admin2',
    passwordHash: process.env.ADMIN_2_HASH || bcrypt.hashSync('admin456', 12)
  }
];

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { username, password } = body;

    if (!username || !password) {
      return NextResponse.json(
        { error: 'Username and password are required' },
        { status: 400 }
      );
    }

    // Find admin user
    const admin = ADMIN_CREDENTIALS.find(a => a.username === username);

    if (!admin) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      );
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password, admin.passwordHash);

    if (!isValidPassword) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      );
    }

    // Generate session token (in production, use proper JWT)
    const session = {
      adminId: admin.username,
      username: admin.username,
      authenticatedAt: new Date().toISOString()
    };

    return NextResponse.json({
      success: true,
      session,
      message: 'Login successful'
    });

  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}