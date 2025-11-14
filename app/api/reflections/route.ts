import { NextResponse } from 'next/server';

// Placeholder API route for reflections
export async function GET() {
  return NextResponse.json({
    reflections: [
      {
        id: '1',
        title: 'Initial Reflection',
        phase: 'Mirror',
        timestamp: new Date().toISOString(),
      },
    ],
  });
}

export async function POST(request: Request) {
  const body = await request.json();
  
  return NextResponse.json({
    message: 'Reflection created',
    reflection: {
      id: Date.now().toString(),
      ...body,
      timestamp: new Date().toISOString(),
    },
  }, { status: 201 });
}
