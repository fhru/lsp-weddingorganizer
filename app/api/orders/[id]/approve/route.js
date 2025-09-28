import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function PATCH(request, { params }) {
  try {
    const { id } = await params;

    const [orderCheck] = await db.query(
      'SELECT order_id, status FROM tb_order WHERE order_id = ?',
      [id],
    );

    if (orderCheck.length === 0) {
      return NextResponse.json({ message: 'Pesanan tidak ditemukan' }, { status: 404 });
    }

    if (orderCheck[0].status !== 'requested') {
      return NextResponse.json(
        { message: 'Pesanan sudah disetujui atau tidak dalam status requested' },
        { status: 400 },
      );
    }

    await db.query('UPDATE tb_order SET status = ? WHERE order_id = ?', ['approved', id]);

    return NextResponse.json({
      message: 'Pesanan berhasil disetujui',
    });
  } catch (error) {
    console.error('Error approving order:', error);
    return NextResponse.json({ message: 'Gagal menyetujui pesanan' }, { status: 500 });
  }
}
