'use client';

import { useState, useEffect } from 'react';
import AdminSidebar from '@/components/AdminSidebar';
import FormOrder from '@/components/FormOrder';

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingOrder, setEditingOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/orders');
      if (res.ok) {
        const data = await res.json();
        setOrders(data);
        setFilteredOrders(data);
      } else {
        alert('Gagal mengambil data pesanan');
      }
    } catch (error) {
      console.error('Error fetching orders:', error);
      alert('Terjadi kesalahan saat mengambil data pesanan');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let filtered = orders;

    // Filter by status
    if (selectedStatus !== 'all') {
      filtered = filtered.filter((order) => order.status === selectedStatus);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(
        (order) =>
          order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
          order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          order.customerEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
          order.packageName.toLowerCase().includes(searchTerm.toLowerCase()),
      );
    }

    setFilteredOrders(filtered);
  }, [orders, selectedStatus, searchTerm]);

  const getStatusBadge = (status) => {
    const statusConfig = {
      requested: { color: 'bg-yellow-100 text-yellow-800', text: 'Requested' },
      approved: { color: 'bg-green-100 text-green-800', text: 'Approved' },
    };

    const config = statusConfig[status] || statusConfig.requested;

    return (
      <span
        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.color}`}
      >
        {config.text}
      </span>
    );
  };

  const handleStatusChange = async (orderId, newStatus) => {
    if (newStatus !== 'approved') {
      alert('Admin hanya dapat menyetujui pesanan (requested → approved)');
      return;
    }

    try {
      const response = await fetch(`/api/orders/${orderId}/approve`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (response.ok) {
        await fetchOrders();
        alert('Pesanan berhasil disetujui!');
      } else {
        const errorData = await response.json();
        alert(errorData.message || 'Gagal menyetujui pesanan');
      }
    } catch (error) {
      console.error('Error updating order status:', error);
      alert('Terjadi kesalahan saat menyetujui pesanan');
    }
  };

  const handleCreateOrder = async (formData) => {
    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        await fetchOrders(); // Refresh data
        alert('Pesanan berhasil ditambahkan!');
      } else {
        const errorData = await response.json();
        alert(errorData.message || 'Gagal menambahkan pesanan');
      }
    } catch (error) {
      console.error('Error creating order:', error);
      alert('Terjadi kesalahan saat menambahkan pesanan');
    }
  };

  const handleUpdateOrder = async (formData) => {
    try {
      const response = await fetch(`/api/orders/${editingOrder.order_id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        await fetchOrders(); // Refresh data
        alert('Pesanan berhasil diupdate!');
      } else {
        const errorData = await response.json();
        alert(errorData.message || 'Gagal mengupdate pesanan');
      }
    } catch (error) {
      console.error('Error updating order:', error);
      alert('Terjadi kesalahan saat mengupdate pesanan');
    }
  };

  const handleDeleteOrder = async (orderId) => {
    const konfirmasi = confirm('Yakin ingin menghapus pesanan ini?');
    if (!konfirmasi) return;

    try {
      const response = await fetch(`/api/orders/${orderId}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        await fetchOrders(); // Refresh data
        alert('Pesanan berhasil dihapus!');
      } else {
        const errorData = await response.json();
        alert(errorData.message || 'Gagal menghapus pesanan');
      }
    } catch (error) {
      console.error('Error deleting order:', error);
      alert('Terjadi kesalahan saat menghapus pesanan');
    }
  };

  const openEditForm = (order) => {
    setEditingOrder(order);
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingOrder(null);
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
    }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const openOrderDetail = (order) => {
    setSelectedOrder(order);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedOrder(null);
  };

  return (
    <div className="flex min-h-screen bg-slate-100">
      <AdminSidebar />

      <div className="flex-1 p-8">
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">Kelola Pesanan</h1>
              <p className="text-gray-600">Lihat dan kelola pesanan pelanggan</p>
            </div>
          </div>
        </div>

        {/* Orders Table */}
        <div className="bg-white rounded-lg shadow-md border border-gray-200">
          {loading ? (
            <div className="text-center py-12">
              <div className="text-gray-500">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                <p className="text-lg font-medium">Memuat data pesanan...</p>
              </div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      ID Pesanan
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Pelanggan
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Paket
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Tanggal Acara
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Total
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Aksi
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredOrders.map((order) => (
                    <tr key={order.order_id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">#{order.order_id}</div>
                        <div className="text-sm text-gray-500">{formatDate(order.created_at)}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{order.name}</div>
                        <div className="text-sm text-gray-500">{order.email}</div>
                        <div className="text-sm text-gray-500">{order.phone_number}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{order.package_name}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          {formatDate(order.wedding_date)}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {getStatusBadge(order.status)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">
                          {order.price ? formatCurrency(order.price) : 'N/A'}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex space-x-2">
                          {order.status === 'requested' ? (
                            <button
                              onClick={() => handleStatusChange(order.order_id, 'approved')}
                              className="text-sm bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded transition-colors"
                            >
                              Approve
                            </button>
                          ) : (
                            <span className="text-sm text-green-600 font-medium">Approved</span>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {!loading && filteredOrders.length === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-500">
                <span className="text-4xl mb-4 block">📋</span>
                <p className="text-lg font-medium">Tidak ada pesanan ditemukan</p>
                <p className="text-sm">Coba ubah filter pencarian Anda</p>
              </div>
            </div>
          )}
        </div>

        {/* Order Detail Modal */}
        {isModalOpen && selectedOrder && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Detail Pesanan #{selectedOrder.order_id}
                  </h3>
                  <button onClick={closeModal} className="text-gray-400 hover:text-gray-600">
                    <span className="text-2xl">×</span>
                  </button>
                </div>

                <div className="space-y-6">
                  {/* Customer Information */}
                  <div>
                    <h4 className="text-md font-semibold text-gray-900 mb-3">
                      Informasi Pelanggan
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Nama</label>
                        <p className="text-sm text-gray-900">{selectedOrder.name}</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Email</label>
                        <p className="text-sm text-gray-900">{selectedOrder.email}</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Telepon</label>
                        <p className="text-sm text-gray-900">{selectedOrder.phone_number}</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Status</label>
                        <div className="mt-1">{getStatusBadge(selectedOrder.status)}</div>
                      </div>
                    </div>
                  </div>

                  {/* Order Information */}
                  <div>
                    <h4 className="text-md font-semibold text-gray-900 mb-3">Informasi Pesanan</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Paket</label>
                        <p className="text-sm text-gray-900">{selectedOrder.package_name}</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Harga</label>
                        <p className="text-sm text-gray-900">
                          {selectedOrder.price ? formatCurrency(selectedOrder.price) : 'N/A'}
                        </p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700">
                          Tanggal Pesanan
                        </label>
                        <p className="text-sm text-gray-900">
                          {formatDate(selectedOrder.created_at)}
                        </p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700">
                          Tanggal Acara
                        </label>
                        <p className="text-sm text-gray-900">
                          {formatDate(selectedOrder.wedding_date)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end space-x-3 mt-6 pt-6 border-t border-gray-200">
                  <button
                    onClick={closeModal}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
                  >
                    Tutup
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Form Modal */}
        {isFormOpen && (
          <FormOrder
            onSubmit={editingOrder ? handleUpdateOrder : handleCreateOrder}
            order={editingOrder}
            onClose={closeForm}
            isEdit={!!editingOrder}
          />
        )}
      </div>
    </div>
  );
}
