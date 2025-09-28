'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function PackagesPage() {
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPackages();
  }, []);

  const fetchPackages = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/catalog');
      if (res.ok) {
        const data = await res.json();
        setPackages(data);
      } else {
        alert('Gagal mengambil data paket');
      }
    } catch (error) {
      console.error('Error fetching packages:', error);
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

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Paket Pernikahan</h1>
              <p className="text-gray-600 mt-2">
                Pilih paket pernikahan terbaik untuk hari bahagia Anda
              </p>
            </div>
            <Link
              href="/"
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
            >
              ← Kembali ke Beranda
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-lg text-gray-600">Memuat paket pernikahan...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {packages.map((pkg) => (
              <div
                key={pkg.catalogue_id}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
              >
                {/* Package Image */}
                <div className="h-48 bg-gray-200 overflow-hidden">
                  <img
                    src={`/uploads/${pkg.image || 'default.jpg'}`}
                    alt={pkg.package_name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Package Info */}
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{pkg.package_name}</h3>

                  <p className="text-gray-600 mb-4 line-clamp-3">{pkg.description}</p>

                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-bold text-blue-600">
                      {formatCurrency(pkg.price)}
                    </span>
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        pkg.status_publish === 'publish'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {pkg.status_publish === 'Y' ? 'Tersedia' : 'Tidak Tersedia'}
                    </span>
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-2">
                    <Link
                      href={`/packages/${pkg.catalogue_id}`}
                      className="block w-full bg-blue-600 hover:bg-blue-700 text-white text-center py-2 px-4 rounded-lg transition-colors"
                    >
                      Lihat Detail
                    </Link>

                    {pkg.status_publish === 'publish' && (
                      <Link
                        href={`/order?package=${pkg.catalogue_id}`}
                        className="block w-full bg-green-600 hover:bg-green-700 text-white text-center py-2 px-4 rounded-lg transition-colors"
                      >
                        Pesan Sekarang
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && packages.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-500">
              <span className="text-4xl mb-4 block">📦</span>
              <p className="text-lg font-medium">Belum ada paket tersedia</p>
              <p className="text-sm">Silakan hubungi kami untuk informasi lebih lanjut</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
