'use client';

import FormCatalog from '@/components/FormKatalog';
import AdminSidebar from '@/components/AdminSidebar';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Catalog() {
  const [isModal, setIsModal] = useState(false);
  const [catalogues, setCatalogues] = useState([]);
  const [form, setForm] = useState({ name: '', price: '', description: '', image: '', status: '' });
  const [isEdit, setIsEdit] = useState(false);
  const [editId, setEditId] = useState(null);
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(form);

    try {
      const url = isEdit && editId ? `/api/catalog/${editId}` : '/api/catalog';
      const method = isEdit && editId ? 'PUT' : 'POST';
      const formData = new FormData();
      formData.append('name', form.name);
      formData.append('price', form.price);
      formData.append('description', form.description);
      formData.append('status', form.status);
      if (form.image && typeof form.image !== 'string') {
        formData.append('image', form.image);
      }
      const response = await fetch(url, {
        method,
        body: formData,
      });

      if (!response.ok) {
        throw new Error('Gagal mengirim data ke API');
      }

      await response.json();
      setForm({
        name: '',
        price: '',
        description: '',
        image: '',
        status: '',
        imagePreview: undefined,
      });
      setIsEdit(false);
      setEditId(null);
      alert(isEdit ? 'Data berhasil diupdate!' : 'Data berhasil ditambahkan!');
      fetchCatalogues();
    } catch (error) {
      console.error(error);
      alert('Terjadi kesalahan saat mengirim data');
    }
    setIsModal(false);
  };

  const fetchCatalogues = async () => {
    const res = await fetch('/api/catalog');
    const data = await res.json();
    setCatalogues(data);
  };

  const handleDelete = async (catalogue_id) => {
    const konfirmasi = confirm('yakin hapus data?');
    if (!konfirmasi) return;

    try {
      const response = await fetch(`/api/catalog/${catalogue_id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Gagal menghapus data');
      }

      alert('Data berhasil dihapus!');
      fetchCatalogues();
    } catch (error) {
      console.error(error);
      alert('Terjadi kesalahan saat menghapus data');
    }
  };

  useEffect(() => {
    fetchCatalogues();
  }, []);

  return (
    <div className="flex min-h-screen bg-slate-100">
      <AdminSidebar />

      <div className="flex-1 p-8">
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">Kelola Katalog</h1>
              <p className="text-gray-600">
                Tambah, edit, dan hapus item katalog wedding organizer
              </p>
            </div>
            <button
              onClick={() => {
                setForm({
                  name: '',
                  price: '',
                  description: '',
                  image: '',
                  status: '',
                  imagePreview: undefined,
                });
                setIsEdit(false);
                setEditId(null);
                setIsModal(true);
                console.log('isModal:', isModal);
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-4 py-2 transition-colors"
              type="button"
            >
              Tambah Data
            </button>
          </div>
        </div>

        {isModal && FormCatalog(handleSubmit, form, setForm, setIsModal)}

        <div className="bg-white rounded-lg shadow-md border border-gray-200">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    ID
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Image
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Package Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Description
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Price
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {catalogues.map((catalog) => (
                  <tr key={catalog.catalogue_id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {catalogues.indexOf(catalog) + 1}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <img
                        src={`/uploads/${catalog.image || 'default.jpg'}`}
                        alt={catalog.package_name || 'catalog image'}
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {catalog.package_name}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900 max-w-xs truncate">
                      {catalog.description}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {catalog.price}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2">
                        <button
                          className="text-yellow-600 hover:text-yellow-900 bg-yellow-50 hover:bg-yellow-100 px-3 py-1 rounded-md transition-colors"
                          onClick={() => {
                            setForm({
                              name: catalog.package_name || '',
                              price: String(catalog.price ?? ''),
                              description: catalog.description || '',
                              image: catalog.image || '',
                              imagePreview: undefined,
                              status: catalog.status_publish || '',
                            });
                            setIsEdit(true);
                            setEditId(catalog.catalogue_id);
                            setIsModal(true);
                          }}
                          type="button"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className="text-red-600 hover:text-red-900 bg-red-50 hover:bg-red-100 px-3 py-1 rounded-md transition-colors"
                          onClick={() => handleDelete(catalog.catalogue_id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {catalogues.length === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-500">
                <span className="text-4xl mb-4 block">📦</span>
                <p className="text-lg font-medium">Belum ada katalog</p>
                <p className="text-sm">Klik "Tambah Data" untuk menambahkan katalog pertama</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
