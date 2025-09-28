'use client';

import { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';

export default function OrderPage() {
  const [form, setForm] = useState({
    catalogue_id: '',
    name: '',
    email: '',
    phone_number: '',
    wedding_date: '',
  });
  const [catalogues, setCatalogues] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const searchParams = useSearchParams();
  const router = useRouter();

  useEffect(() => {
    fetchCatalogues();

    // Set package dari URL parameter jika ada
    const packageId = searchParams.get('package');
    if (packageId) {
      setForm((prev) => ({ ...prev, catalogue_id: packageId }));
    }
  }, [searchParams]);

  const fetchCatalogues = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/catalog');
      const data = await res.json();
      // Hanya tampilkan paket yang statusnya publish
      const publishedPackages = data.filter((pkg) => pkg.status_publish === 'publish');
      setCatalogues(publishedPackages);
    } catch (error) {
      console.error('Error fetching catalogues:', error);
      alert('Gagal mengambil data paket');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      });

      if (response.ok) {
        alert('Pesanan berhasil dikirim! Tim kami akan segera menghubungi Anda.');
        router.push('/packages');
      } else {
        const errorData = await response.json();
        alert(errorData.message || 'Gagal mengirim pesanan');
      }
    } catch (error) {
      console.error('Error submitting order:', error);
      alert('Terjadi kesalahan saat mengirim pesanan');
    } finally {
      setSubmitting(false);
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
              <h1 className="text-3xl font-bold text-gray-900">Pesan Paket Pernikahan</h1>
              <p className="text-gray-600 mt-2">
                Isi form di bawah ini untuk memesan paket pernikahan impian Anda
              </p>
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
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Order Form */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Form Pemesanan</h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Paket Katalog */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Pilih Paket Pernikahan *
                </label>
                {loading ? (
                  <div className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-100">
                    Memuat paket...
                  </div>
                ) : (
                  <select
                    value={form.catalogue_id}
                    onChange={(e) => handleInputChange('catalogue_id', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  >
                    <option value="">Pilih Paket</option>
                    {catalogues.map((catalogue) => (
                      <option key={catalogue.catalogue_id} value={catalogue.catalogue_id}>
                        {catalogue.package_name} - {formatCurrency(catalogue.price)}
                      </option>
                    ))}
                  </select>
                )}
              </div>

              {/* Nama Lengkap */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nama Lengkap *
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Masukkan nama lengkap Anda"
                  required
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="contoh@email.com"
                  required
                />
              </div>

              {/* Nomor Telepon */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nomor Telepon *
                </label>
                <input
                  type="tel"
                  value={form.phone_number}
                  onChange={(e) => handleInputChange('phone_number', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="+62 812 3456 7890"
                  required
                />
              </div>

              {/* Tanggal Pernikahan */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tanggal Pernikahan *
                </label>
                <input
                  type="date"
                  value={form.wedding_date}
                  onChange={(e) => handleInputChange('wedding_date', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={submitting || loading}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white py-3 px-4 rounded-lg font-medium transition-colors"
              >
                {submitting ? 'Mengirim Pesanan...' : 'Kirim Pesanan'}
              </button>
            </form>
          </div>

          {/* Selected Package Info */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Paket Terpilih</h2>

            {form.catalogue_id ? (
              (() => {
                const selectedPackage = catalogues.find(
                  (pkg) => pkg.catalogue_id.toString() === form.catalogue_id,
                );
                return selectedPackage ? (
                  <div>
                    <div className="h-48 bg-gray-200 rounded-lg overflow-hidden mb-4">
                      <img
                        src={`/uploads/${selectedPackage.image || 'default.jpg'}`}
                        alt={selectedPackage.package_name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {selectedPackage.package_name}
                    </h3>

                    <p className="text-gray-600 mb-4">{selectedPackage.description}</p>

                    <div className="text-2xl font-bold text-blue-600 mb-4">
                      {formatCurrency(selectedPackage.price)}
                    </div>

                    <div className="text-sm text-gray-500">
                      * Harga sudah termasuk semua layanan dalam paket
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <span className="text-4xl mb-4 block">📦</span>
                    <p>Pilih paket untuk melihat detail</p>
                  </div>
                );
              })()
            ) : (
              <div className="text-center py-8 text-gray-500">
                <span className="text-4xl mb-4 block">📦</span>
                <p>Pilih paket untuk melihat detail</p>
              </div>
            )}
          </div>
        </div>

        {/* Contact Info */}
        <div className="mt-8 bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Butuh Bantuan?</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-medium text-gray-900 mb-2">📞 Telepon</h4>
              <a href="tel:+6281234567890" className="text-blue-600 hover:text-blue-700">
                +62 812 3456 7890
              </a>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-2">✉️ Email</h4>
              <a
                href="mailto:info@weddingorganizer.com"
                className="text-blue-600 hover:text-blue-700"
              >
                info@weddingorganizer.com
              </a>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
