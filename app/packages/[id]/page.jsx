'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';

export default function PackageDetailPage() {
  const [packageData, setPackageData] = useState(null);
  const [loading, setLoading] = useState(true);
  const params = useParams();

  useEffect(() => {
    if (params.id) {
      fetchPackageDetail();
    }
  }, [params.id]);

  const fetchPackageDetail = async () => {
    try {
      setLoading(true);
      const res = await fetch(`/api/catalog/${params.id}`);
      if (res.ok) {
        const data = await res.json();
        setPackageData(data[0]); // API mengembalikan array, ambil elemen pertama
      } else {
        alert('Paket tidak ditemukan');
      }
    } catch (error) {
      console.error('Error fetching package detail:', error);
      alert('Terjadi kesalahan saat mengambil data paket');
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
    }).format(amount);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-lg text-gray-600">Memuat detail paket...</p>
        </div>
      </div>
    );
  }

  if (!packageData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <span className="text-4xl mb-4 block">❌</span>
          <p className="text-lg font-medium text-gray-900">Paket tidak ditemukan</p>
          <Link
            href="/packages"
            className="mt-4 inline-block bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
          >
            Kembali ke Daftar Paket
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{packageData.package_name}</h1>
              <p className="text-gray-600 mt-2">Detail lengkap paket pernikahan</p>
            </div>
            <Link
              href="/packages"
              className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg transition-colors"
            >
              ← Kembali ke Daftar Paket
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Package Image */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <img
              src={`/uploads/${packageData.image || 'default.jpg'}`}
              alt={packageData.package_name}
              className="w-full h-96 object-cover"
            />
          </div>

          {/* Package Info */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">{packageData.package_name}</h2>

              <div className="flex items-center justify-between mb-4">
                <span className="text-3xl font-bold text-blue-600">
                  {formatCurrency(packageData.price)}
                </span>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium ${
                    packageData.status_publish === 'publish'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  {packageData.status_publish === 'Y' ? 'Tersedia' : 'Tidak Tersedia'}
                </span>
              </div>

              <div className="prose max-w-none">
                <p className="text-gray-700 leading-relaxed">{packageData.description}</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-4">
              {packageData.status_publish === 'Y' ? (
                <Link
                  href={`/order?package=${packageData.catalogue_id}`}
                  className="block w-full bg-green-600 hover:bg-green-700 text-white text-center py-3 px-6 rounded-lg text-lg font-medium transition-colors"
                >
                  Pesan Paket Ini
                </Link>
              ) : (
                <div className="text-center py-3 px-6 bg-gray-100 text-gray-500 rounded-lg">
                  Paket sedang tidak tersedia
                </div>
              )}

              <Link
                href="/packages"
                className="block w-full bg-gray-600 hover:bg-gray-700 text-white text-center py-2 px-6 rounded-lg transition-colors"
              >
                Lihat Paket Lainnya
              </Link>
            </div>

            {/* Contact Info */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Butuh Bantuan?</h3>
              <p className="text-gray-600 mb-2">
                Hubungi kami untuk konsultasi atau informasi lebih lanjut tentang paket ini.
              </p>
              <div className="flex space-x-4">
                <a
                  href="tel:+6281234567890"
                  className="text-blue-600 hover:text-blue-700 font-medium"
                >
                  📞 +62 812 3456 7890
                </a>
                <a
                  href="mailto:info@weddingorganizer.com"
                  className="text-blue-600 hover:text-blue-700 font-medium"
                >
                  ✉️ info@weddingorganizer.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
