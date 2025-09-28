import { useState } from 'react';

export default function FormOrder({ packageData, onClose }) {
  const [form, setForm] = useState({
    nama: '',
    email: '',
    telepon: '',
    tanggal: '',
  });
  const [loading, setLoading] = useState(false);
  const [sukses, setSukses] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSukses(false);

    // Validasi sederhana
    if (!form.nama || !form.email || !form.telepon || !form.tanggal) {
      setError('Mohon lengkapi semua data wajib.');
      setLoading(false);
      return;
    }

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          catalogue_id: packageData.catalogue_id,
          name: form.nama,
          email: form.email,
          phone_number: form.telepon,
          wedding_date: form.tanggal,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || 'Terjadi kesalahan saat mengirim pesanan.');
      } else {
        setSukses(true);
        setForm({
          nama: '',
          email: '',
          telepon: '',
          tanggal: '',
        });
      }
    } catch (err) {
      setError('Terjadi kesalahan saat mengirim pesanan.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="text-black">
      <h2 className="text-2xl font-bold text-[#69774a] mb-2">Formulir Pemesanan</h2>
      <div className="mb-4 p-4 bg-gray-100 rounded-lg">
        <div className="font-semibold text-lg">{packageData.package_name}</div>
        <div className="text-gray-700">{packageData.description}</div>
        <div className="text-[#69774a] font-bold mt-2">
          {packageData.price?.toLocaleString('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
          })}
        </div>
      </div>
      {sukses ? (
        <div className="bg-green-100 text-green-800 p-4 rounded-lg text-center mb-4">
          Pesanan Anda berhasil dikirim! Kami akan segera menghubungi Anda.
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && <div className="bg-red-100 text-red-700 p-2 rounded">{error}</div>}
          <div>
            <label className="block font-medium mb-1" htmlFor="nama">
              Nama Lengkap <span className="text-red-500">*</span>
            </label>
            <input
              id="nama"
              name="nama"
              type="text"
              className="w-full border rounded px-3 py-2"
              value={form.nama}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </div>
          <div>
            <label className="block font-medium mb-1" htmlFor="email">
              Email <span className="text-red-500">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              className="w-full border rounded px-3 py-2"
              value={form.email}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </div>
          <div>
            <label className="block font-medium mb-1" htmlFor="telepon">
              No. Telepon / WhatsApp <span className="text-red-500">*</span>
            </label>
            <input
              id="telepon"
              name="telepon"
              type="tel"
              className="w-full border rounded px-3 py-2"
              value={form.telepon}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </div>
          <div>
            <label className="block font-medium mb-1" htmlFor="tanggal">
              Tanggal Acara <span className="text-red-500">*</span>
            </label>
            <input
              id="tanggal"
              name="tanggal"
              type="date"
              className="w-full border rounded px-3 py-2"
              value={form.tanggal}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </div>
          <div className="flex gap-2 justify-end">
            <button
              type="button"
              className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300 text-gray-700"
              onClick={onClose}
              disabled={loading}
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded bg-[#69774a] text-white font-bold hover:bg-[#55603a] transition"
              disabled={loading}
            >
              {loading ? 'Mengirim...' : 'Kirim Pesanan'}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
