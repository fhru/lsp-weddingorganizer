import { NextResponse } from 'next/server';
import bcrypt from 'bcrypt';
import { db } from '@/lib/db';
import jwt from 'jsonwebtoken';

export async function POST(req) {
  const { username, password } = await req.json();

  try {
    // cari user di DB
    const [rows] = await db.query('SELECT * FROM tb_admin WHERE username = ? LIMIT 1', [username]);
    const user = rows[0];

    if (!user) {
      return NextResponse.json({ message: 'User tidak ditemukan' }, { status: 404 });
    }

    // cek password
    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return NextResponse.json({ message: 'Username atau password salah' }, { status: 401 });
    }

    // buat token
    const token = jwt.sign(
      { id: user.id, username: user.username, name: user.name },
      process.env.JWT_SECRET,
      { expiresIn: '24h' },
    );

    const res = NextResponse.json({
      message: 'Login berhasil',
      user: { username: user.username, name: user.name },
    });

    res.cookies.set('token', token, {
      httpOnly: true,
      maxAge: 60 * 60 * 24,
      path: '/',
    });

    return res;
  } catch (error) {
    return NextResponse.json(
      { message: 'Terjadi kesalahan pada server', detail: error.message },
      { status: 500 },
    );
  }
}
