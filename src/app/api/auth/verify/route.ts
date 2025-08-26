import { NextRequest, NextResponse } from 'next/server';
import { sql } from '@/lib/db';
import { cookies } from 'next/headers';

export async function GET(request: NextRequest) {
  try {
    const cookieStore = await cookies();
    const sessionToken = cookieStore.get('admin_session')?.value;

    if (!sessionToken) {
      return NextResponse.json({ authenticated: false });
    }

    // Check if session exists and is valid
    const result = await sql`
      SELECT email, expires_at 
      FROM admin_sessions 
      WHERE session_token = ${sessionToken}
      AND expires_at > NOW()
    `;

    if (result.rows.length === 0) {
      // Session expired or doesn't exist, clean up cookie
      cookieStore.delete('admin_session');
      return NextResponse.json({ authenticated: false });
    }

    return NextResponse.json({ 
      authenticated: true, 
      email: result.rows[0].email 
    });
  } catch (error) {
    console.error('Verify session error:', error);
    return NextResponse.json({ authenticated: false });
  }
}
