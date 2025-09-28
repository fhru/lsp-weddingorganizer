import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET - Ambil semua orders
export async function GET() {
  try {
    const [rows] = await db.query(`
      SELECT 
        o.order_id,
        o.catalogue_id,
        o.name,
        o.email,
        o.phone_number,
        o.wedding_date,
        o.status,
        o.created_at,
        c.package_name,
        c.price
      FROM tb_order o
      LEFT JOIN tb_catalogues c ON o.catalogue_id = c.catalogue_id
      ORDER BY o.created_at DESC
    `);

    return NextResponse.json(rows);
  } catch (error) {
    console.error('Error fetching orders:', error);
    return NextResponse.json({ message: 'Gagal mengambil data pesanan' }, { status: 500 });
  }
}

// POST - Tambah order baru
export async function POST(request) {
  try {
    const { catalogue_id, name, email, phone_number, wedding_date } = await request.json();

    // Validasi input
    if (!catalogue_id || !name || !email || !phone_number || !wedding_date) {
      return NextResponse.json({ message: 'Semua field wajib diisi' }, { status: 400 });
    }

    // Insert order baru
    const [result] = await db.query(
      `INSERT INTO tb_order (catalogue_id, name, email, phone_number, wedding_date, status) 
       VALUES (?, ?, ?, ?, ?, 'requested')`,
      [catalogue_id, name, email, phone_number, wedding_date],
    );

    return NextResponse.json(
      {
        message: 'Pesanan berhasil ditambahkan',
        order_id: result.insertId,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error('Error creating order:', error);
    return NextResponse.json({ message: 'Gagal menambahkan pesanan' }, { status: 500 });
  }
}
