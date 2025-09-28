import { db } from '@/lib/db';
import { NextResponse } from 'next/server';
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';

export async function GET() {
  try {
    const [rows] = await db.query('SELECT * FROM tb_catalogues');
    return NextResponse.json(rows);
  } catch (error) {
    console.log(error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}

export async function POST(request) {
  const formData = await request.formData();
  const status = formData.get('status');
  const name = formData.get('name');
  const description = formData.get('description');
  const price = formData.get('price');
  const imageFile = formData.get('image');

  if (!status || !name || !description || !price) {
    return NextResponse.json({ message: 'Semua field harus diisi' }, { status: 400 });
  }

  let image = 'default.jpg';

  try {
    if (imageFile && typeof imageFile === 'object' && imageFile.arrayBuffer) {
      const bytes = await imageFile.arrayBuffer();
      const buffer = Buffer.from(bytes);
      const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
      await mkdir(uploadsDir, { recursive: true });
      const safeName = `${Date.now()}-${(imageFile.name || 'image').replace(
        /[^a-zA-Z0-9_.-]/g,
        '_',
      )}`;
      const filePath = path.join(uploadsDir, safeName);
      await writeFile(filePath, buffer);
      image = safeName;
    }

    const [result] = await db.query(
      'INSERT INTO tb_catalogues (image, package_name, description, price, status_publish) VALUES (?, ?, ?, ?, ?)',
      [image, name, description, price, status],
    );
    return NextResponse.json(
      { message: 'data berhasil ditambahkan', id: result.insertId },
      { status: 201 },
    );
  } catch (error) {
    console.log(error);
    return NextResponse.json({ message: 'gagal menambahkan data' }, { status: 500 });
  }
}
