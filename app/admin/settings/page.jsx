'use client';

import { useState, useEffect } from 'react';
import AdminSidebar from '@/components/AdminSidebar';

export default function AdminSettings() {
  const [settings, setSettings] = useState({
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

  const [isLoading, setIsLoading] = useState(false);

  // Ambil data awal dari API (misal: /api/settings)
  useEffect(() => {
    const fetchSettings = async () => {
      try {
        setIsLoading(true);
        const res = await fetch('/api/settings');
        if (!res.ok) throw new Error('Gagal mengambil data pengaturan');
        const data = await res.json();
        setSettings({
          website_name: data.website_name || '',
          phone_number1: data.phone_number1 || '',
          phone_number2: data.phone_number2 || '',
          email1: data.email1 || '',
          email2: data.email2 || '',
          address: data.address || '',
          maps: data.maps || '',
          facebook_url: data.facebook_url || '',
          instagram_url: data.instagram_url || '',
          youtube_url: data.youtube_url || '',
        });
      } catch (err) {
        alert('Gagal mengambil data pengaturan');
      } finally {
        setIsLoading(false);
      }
    };
    fetchSettings();
  }, []);

  const handleInputChange = (field, value) => {
    setSettings((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSave = async () => {
    setIsLoading(true);
    try {
      // Siapkan form data
      const formData = new FormData();
      Object.entries(settings).forEach(([key, value]) => {
        formData.append(key, value);
      });

      const res = await fetch('/api/settings', {
        method: 'POST',
        body: formData,
      });

      if (!res.ok) throw new Error('Gagal menyimpan pengaturan');
      alert('Pengaturan berhasil disimpan!');
    } catch (err) {
      console.log(err);

      alert('Terjadi kesalahan saat menyimpan pengaturan');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-100 text-black">
      <AdminSidebar />

      <div className="flex-1 p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Pengaturan Website</h1>
          <p className="text-gray-600">
            Edit informasi utama website dari tabel <b>tb_settings</b>
          </p>
        </div>

        <form
          className="bg-white rounded-lg shadow-md border border-gray-200 p-6 space-y-6"
          onSubmit={(e) => {
            e.preventDefault();
            handleSave();
          }}
        >
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Nama Website</label>
            <input
              type="text"
              value={settings.website_name}
              onChange={(e) => handleInputChange('website_name', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nomor Telepon 1
              </label>
              <input
                type="text"
                value={settings.phone_number1}
                onChange={(e) => handleInputChange('phone_number1', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nomor Telepon 2 <span className="text-gray-400">(opsional)</span>
              </label>
              <input
                type="text"
                value={settings.phone_number2}
                onChange={(e) => handleInputChange('phone_number2', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Nomor telepon alternatif"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email 1</label>
              <input
                type="email"
                value={settings.email1}
                onChange={(e) => handleInputChange('email1', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email 2 <span className="text-gray-400">(opsional)</span>
              </label>
              <input
                type="email"
                value={settings.email2}
                onChange={(e) => handleInputChange('email2', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Email alternatif"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Alamat</label>
            <textarea
              value={settings.address}
              onChange={(e) => handleInputChange('address', e.target.value)}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Link Google Maps <span className="text-gray-400">(opsional)</span>
            </label>
            <input
              type="text"
              value={settings.maps}
              onChange={(e) => handleInputChange('maps', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="https://maps.google.com/..."
            />
          </div>

          {/* Logo Website dihapus */}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Facebook URL <span className="text-gray-400">(opsional)</span>
              </label>
              <input
                type="text"
                value={settings.facebook_url}
                onChange={(e) => handleInputChange('facebook_url', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="https://facebook.com/..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Instagram URL <span className="text-gray-400">(opsional)</span>
              </label>
              <input
                type="text"
                value={settings.instagram_url}
                onChange={(e) => handleInputChange('instagram_url', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="https://instagram.com/..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                YouTube URL <span className="text-gray-400">(opsional)</span>
              </label>
              <input
                type="text"
                value={settings.youtube_url}
                onChange={(e) => handleInputChange('youtube_url', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="https://youtube.com/..."
              />
            </div>
          </div>

          <div className="flex justify-end gap-4 py-6 border-t border-gray-200">
            <button
              type="submit"
              disabled={isLoading}
              className="px-6 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Menyimpan...' : 'Simpan Pengaturan'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
