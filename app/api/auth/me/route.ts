import { NextRequest, NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import { prisma } from '@/lib/prisma';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

export async function GET(request: NextRequest) {
  // Zkontrolovat, zda je databáze dostupná
  if (!prisma || !process.env.DATABASE_URL) {
    return NextResponse.json(
      { error: 'Databáze není nakonfigurována' },
      { status: 503 }
    );
  }

  try {
    // Získat token z Authorization headeru
    const authHeader = request.headers.get('authorization');

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { error: 'Nejste přihlášen' },
        { status: 401 }
      );
    }

    const token = authHeader.substring(7);

    // Ověřit token
    const decoded = jwt.verify(token, JWT_SECRET) as { userId: string };

    // Najít uživatele
    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
    });

    if (!user) {
      return NextResponse.json(
        { error: 'Uživatel nenalezen' },
        { status: 404 }
      );
    }

    // Vrátit uživatele bez hesla
    const { password: _, ...userWithoutPassword } = user;

    return NextResponse.json({ user: userWithoutPassword });
  } catch (error) {
    console.error('Auth verification error:', error);
    return NextResponse.json(
      { error: 'Neplatný token' },
      { status: 401 }
    );
  }
}
