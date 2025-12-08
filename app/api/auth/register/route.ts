import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { prisma } from '@/lib/prisma';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

export async function POST(request: NextRequest) {
  // Zkontrolovat, zda je databáze dostupná
  if (!prisma || !process.env.DATABASE_URL) {
    return NextResponse.json(
      { error: 'Databáze není nakonfigurována. Kontaktujte prosím správce.' },
      { status: 503 }
    );
  }

  try {
    const { name, email, password } = await request.json();

    // Validace
    if (!name || !email || !password) {
      return NextResponse.json(
        { error: 'Všechna pole jsou povinná' },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: 'Heslo musí mít alespoň 6 znaků' },
        { status: 400 }
      );
    }

    // Kontrola, zda uživatel již neexistuje
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return NextResponse.json(
        { error: 'Uživatel s tímto emailem již existuje' },
        { status: 400 }
      );
    }

    // Hash hesla
    const hashedPassword = await bcrypt.hash(password, 10);

    // Vytvoření uživatele
    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
      },
    });

    // Vytvoření JWT tokenu
    const token = jwt.sign(
      { userId: user.id, email: user.email },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    // Vrácení uživatele bez hesla
    const { password: _, ...userWithoutPassword } = user;

    return NextResponse.json({
      user: userWithoutPassword,
      token,
    });
  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { error: 'Při registraci došlo k chybě' },
      { status: 500 }
    );
  }
}
