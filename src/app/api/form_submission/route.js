import { NextResponse } from 'next/server';
import { sql } from '@/lib/db';
export async function POST(request) {
  try {
    const body = await request.json();
    const { email, name, phone, message, formName = 'newsletter' } = body;

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    await sql`
      INSERT INTO form_submissions (form_name, email, name, phone, message)
      VALUES (${formName}, ${email.toLowerCase()}, ${name || null}, ${phone || null}, ${message || null})
    `;

    return NextResponse.json(
      { message: 'Thank you for subscribing!' },
      { status: 201 }
    );
  } catch (error) {
    console.error('Subscribe error:', error);
    return NextResponse.json(
      { error: 'Something went wrong. Please try again.' },
      { status: 500 }
    );
  }
}
