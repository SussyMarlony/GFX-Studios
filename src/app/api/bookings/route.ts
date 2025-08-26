import { NextRequest, NextResponse } from 'next/server';
import { sql } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate required fields
    if (!body.name || !body.email) {
      return NextResponse.json(
        { error: 'Name and email are required' },
        { status: 400 }
      );
    }

    // Create booking in database
    const result = await sql`
      INSERT INTO bookings (
        name, email, phone, company, company_size, project_type, 
        budget_range, project_description, preferred_date, preferred_time, timezone
      ) VALUES (
        ${body.name}, ${body.email}, ${body.phone || null}, ${body.company || null}, 
        ${body.company_size || null}, ${body.project_type || null}, 
        ${body.budget_range || null}, ${body.project_description || null}, 
        ${body.preferred_date || null}, ${body.preferred_time || null}, ${body.timezone || null}
      ) RETURNING *
    `;
    
    const booking = result.rows[0];

    return NextResponse.json(
      { message: 'Booking created successfully', booking },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating booking:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    // This endpoint could be used for admin purposes
    // For now, we'll just return a simple response
    return NextResponse.json(
      { message: 'Bookings API endpoint' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error fetching bookings:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
