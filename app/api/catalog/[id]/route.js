import { db } from '@/lib/db';
import { NextResponse } from 'next/server';
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';

export async function GET(request, { params }) {
  const { id } = await params;

  try {
    const [rows] = await db.query('SELECT * FROM tb_catalogues WHERE catalogue_id = ?', [id]);
    return NextResponse.json(rows);
  } catch (error) {
    console.log(error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  const { id } = params;

  try {
    const [result] = await db.query('DELETE FROM tb_catalogues WHERE catalogue_id = ?', [id]);
    if (result.affectedRows === 0) {
      return NextResponse.json({ message: 'Data tidak ditemukan' }, { status: 404 });
    }
    return NextResponse.json({ message: 'Data berhasil dihapus' });
  } catch (error) {
    console.log(error);
    return NextResponse.json({ message: 'Terjadi kesalahan pada server' }, { status: 500 });
  }
}

export async function PUT(request, { params }) {
  const { id } = params;
  const formData = await request.formData();
  const status = formData.get('status');
  const name = formData.get('name');
  const description = formData.get('description');
  const price = formData.get('price');
  const imageFile = formData.get('image');

  if (!status || !name || !description || !price) {
    return NextResponse.json({ message: 'Semua field harus diisi' }, { status: 400 });
  }

  try {
    let newImageName = null;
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
      newImageName = safeName;
    }

    const query = newImageName
      ? 'UPDATE tb_catalogues SET package_name = ?, description = ?, price = ?, status_publish = ?, image = ? WHERE catalogue_id = ?;'
      : 'UPDATE tb_catalogues SET package_name = ?, description = ?, price = ?, status_publish = ? WHERE catalogue_id = ?;';
    const paramsArr = newImageName
      ? [name, description, price, status, newImageName, id]
      : [name, description, price, status, id];

    const [result] = await db.query(query, paramsArr);

    if (result.affectedRows === 0) {
      return NextResponse.json({ message: 'Data tidak ditemukan' }, { status: 404 });
    }

    return NextResponse.json({ message: 'Data berhasil diupdate' });
  } catch (error) {
    console.log(error);
    return NextResponse.json({ message: 'Terjadi kesalahan pada server' }, { status: 500 });
  }
}
