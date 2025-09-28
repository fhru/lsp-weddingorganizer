import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

// GET - Mengambil data settings
export async function GET() {
  try {
    const [rows] = await db.query('SELECT * FROM tb_settings LIMIT 1');

    if (rows.length === 0) {
      // Jika belum ada data, return data kosong
      return NextResponse.json({
        website_name: '',
        phone_number1: '',
        phone_number2: '',
        email1: '',
        email2: '',
        address: '',
        maps: '',
        facebook_url: '',
        instagram_url: '',
        youtube_url: '',
      });
    }

    return NextResponse.json(rows[0]);
  } catch (error) {
    console.error('Error fetching settings:', error);
    return NextResponse.json({ error: 'Gagal mengambil data pengaturan' }, { status: 500 });
  }
}

// POST - Membuat atau mengupdate settings
export async function POST(request) {
  try {
    const formData = await request.formData();

    const {
      website_name,
      phone_number1,
      phone_number2,
      email1,
      email2,
      address,
      maps,
      facebook_url,
      instagram_url,
      youtube_url,
    } = Object.fromEntries(formData);

    // Validasi field yang wajib diisi
    if (!website_name || !phone_number1 || !email1 || !address) {
      return NextResponse.json(
        { error: 'Field yang wajib diisi: nama website, nomor telepon 1, email 1, dan alamat' },
        { status: 400 },
      );
    }

    // Konversi string kosong menjadi null untuk field opsional
    const cleanData = {
      website_name,
      phone_number1,
      phone_number2: phone_number2?.trim() || null,
      email1,
      email2: email2?.trim() || null,
      address,
      maps: maps?.trim() || null,
      facebook_url: facebook_url?.trim() || null,
      instagram_url: instagram_url?.trim() || null,
      youtube_url: youtube_url?.trim() || null,
    };

    // Cek apakah sudah ada data settings
    const [existingRows] = await db.query('SELECT id_setting FROM tb_settings LIMIT 1');

    if (existingRows.length > 0) {
      // Update data yang sudah ada
      await db.query(
        `UPDATE tb_settings SET 
          website_name = ?, 
          phone_number1 = ?, 
          phone_number2 = ?, 
          email1 = ?, 
          email2 = ?, 
          address = ?, 
          maps = ?, 
          facebook_url = ?, 
          instagram_url = ?, 
          youtube_url = ?,
          updated_at = NOW()
          WHERE id_setting = ?`,
        [
          cleanData.website_name,
          cleanData.phone_number1,
          cleanData.phone_number2,
          cleanData.email1,
          cleanData.email2,
          cleanData.address,
          cleanData.maps,
          cleanData.facebook_url,
          cleanData.instagram_url,
          cleanData.youtube_url,
          existingRows[0].id_setting,
        ],
      );
    } else {
      // Insert data baru
      await db.query(
        `INSERT INTO tb_settings (
          website_name, phone_number1, phone_number2, email1, email2, 
          address, maps, facebook_url, instagram_url, youtube_url, created_at, updated_at
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW(), NOW())`,
        [
          cleanData.website_name,
          cleanData.phone_number1,
          cleanData.phone_number2,
          cleanData.email1,
          cleanData.email2,
          cleanData.address,
          cleanData.maps,
          cleanData.facebook_url,
          cleanData.instagram_url,
          cleanData.youtube_url,
        ],
      );
    }

    return NextResponse.json({
      message: 'Pengaturan berhasil disimpan',
      success: true,
    });
  } catch (error) {
    console.error('Error saving settings:', error);
    return NextResponse.json({ error: 'Gagal menyimpan pengaturan' }, { status: 500 });
  }
}
