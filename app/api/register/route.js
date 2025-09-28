import { NextResponse } from 'next/server';
import bcrypt from 'bcrypt';
import { db } from '@/lib/db';

export async function POST(req) {
  const { name, username, password } = await req.json();
  const hashedPassword = await bcrypt.hash(password, 10);

  try {
    await db.query('INSERT INTO tb_admin (name, username, password) VALUES (?, ?, ?)', [
      name,
      username,
      hashedPassword,
    ]);
    return NextResponse.json({ message: 'Admin registered' });
  } catch (error) {
    return NextResponse.json(
      { message: 'Gagal mendaftarkan admin', error: error.message },
      { status: 500 },
    );
  }
}
