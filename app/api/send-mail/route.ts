import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { to, subject } = await request.json();

    if (!to) {
      return NextResponse.json(
        { error: 'Recipient email ("to") is required.' },
        { status: 400 }
      );
    }

    // Simulate a short network delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    console.log(`📧 Mail simulated → To: ${to} | Subject: ${subject}`);

    return NextResponse.json({
      success: true,
      message: `Mail sent to ${to}`,
    });
  } catch (error: any) {
    console.error('Send-mail error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to send email' },
      { status: 500 }
    );
  }
}
