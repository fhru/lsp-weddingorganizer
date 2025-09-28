'use client';

import { useEffect, useState } from 'react';
import AdminSidebar from '@/components/AdminSidebar';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalCatalog: 0,
    totalOrders: 0,
    pendingOrders: 0,
    completedOrders: 0,
  });

  const [recentOrders, setRecentOrders] = useState([]);

  // Fetch dashboard statistics
  const fetchStats = async () => {
    try {
      // Fetch catalog count
      const catalogRes = await fetch('/api/catalog');
      const catalogData = await catalogRes.json();

      // Fetch orders count (assuming you have an orders API)
      // const ordersRes = await fetch('/api/orders');
      // const ordersData = await ordersRes.json();

      setStats({
        totalCatalog: catalogData.length,
        totalOrders: 0, // ordersData.length,
        pendingOrders: 0, // ordersData.filter(order => order.status === 'pending').length,
        completedOrders: 0, // ordersData.filter(order => order.status === 'completed').length
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  const statCards = [
    {
      title: 'Total Katalog',
      value: stats.totalCatalog,
      icon: '📦',
      color: 'bg-blue-500',
      textColor: 'text-blue-600',
    },
    {
      title: 'Total Pesanan',
      value: stats.totalOrders,
      icon: '🛒',
      color: 'bg-green-500',
      textColor: 'text-green-600',
    },
    {
      title: 'Pesanan Pending',
      value: stats.pendingOrders,
      icon: '⏳',
      color: 'bg-yellow-500',
      textColor: 'text-yellow-600',
    },
    {
      title: 'Pesanan Selesai',
      value: stats.completedOrders,
      icon: '✅',
      color: 'bg-purple-500',
      textColor: 'text-purple-600',
    },
  ];

  return (
    <div className="flex min-h-screen bg-slate-100">
      <AdminSidebar />

      <div className="flex-1 p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Dashboard Admin</h1>
          <p className="text-gray-600">Selamat datang di panel administrasi Wedding Organizer</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statCards.map((stat, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-full ${stat.color}`}>
                  <span className="text-2xl">{stat.icon}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
