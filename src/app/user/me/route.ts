import { NextResponse } from 'next/server';

export async function GET() {
  const user = {
    email: 'yago@gmail.com',
    password: '123456789',
  };

  return NextResponse.json(user);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, password } = body ?? {};

    if (email === 'yago@gmail.com' && password === '123456789') {
      return NextResponse.json({ success: true, redirectTo: '/dashboard' });
    }
    return NextResponse.json({ success: false, message: 'Dados invalidos' });
  } finally {
    //
  }
}
