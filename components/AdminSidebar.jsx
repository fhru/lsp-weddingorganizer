'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

const AdminSidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [userProfile, setUserProfile] = useState(null);
  const pathname = usePathname();
  const router = useRouter();

  const menuItems = [
    {
      name: 'Dashboard',
      icon: '📊',
      path: '/admin',
      active: pathname === '/admin',
    },
    {
      name: 'Catalog',
      icon: '📦',
      path: '/admin/catalog',
      active: pathname === '/admin/catalog',
    },
    {
      name: 'Orders',
      icon: '🛒',
      path: '/admin/orders',
      active: pathname === '/admin/orders',
    },
    {
      name: 'Settings',
      icon: '⚙️',
      path: '/admin/settings',
      active: pathname === '/admin/settings',
    },
  ];

  // Fetch user profile dari JWT token
  const fetchUserProfile = async () => {
    try {
      const res = await fetch('/api/me');
      if (res.ok) {
        const data = await res.json();
        setUserProfile(data.user);
      } else {
        console.error('Gagal mengambil profil user');
      }
    } catch (error) {
      console.error('Error fetching user profile:', error);
    }
  };

  const handleLogout = async () => {
    try {
      const res = await fetch('/api/logout', {
        method: 'POST',
      });
      if (res.ok) {
        alert('Logout berhasil!');
        router.push('/login');
      } else {
        alert('Gagal logout!');
      }
    } catch (error) {
      alert('Terjadi kesalahan saat logout');
    }
  };

  useEffect(() => {
    fetchUserProfile();
  }, []);

  return (
    <div
      className={`bg-slate-900 text-white transition-all duration-300 ${
        isCollapsed ? 'w-16' : 'w-64'
      } min-h-screen flex flex-col`}
    >
      {/* Header */}
      <div className="p-4 border-b border-slate-700">
        <div className="flex items-center justify-between">
          {!isCollapsed && <h1 className="text-xl font-bold text-white">Admin Panel</h1>}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-2 hover:bg-slate-800 rounded-lg transition-colors"
          >
            <span className="text-lg">{isCollapsed ? '→' : '←'}</span>
          </button>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <li key={item.name}>
              <Link
                href={item.path}
                className={`flex items-center gap-3 p-3 rounded-lg transition-all duration-200 ${
                  item.active ? 'bg-blue-600 text-white' : 'hover:bg-slate-800 text-slate-300'
                }`}
              >
                <span className="text-xl">{item.icon}</span>
                {!isCollapsed && <span className="font-medium">{item.name}</span>}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-slate-700">
        {!isCollapsed && (
          <div className="mb-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-sm font-bold">
                  {userProfile?.name ? userProfile.name.charAt(0).toUpperCase() : 'A'}
                </span>
              </div>
              <div>
                <p className="text-sm font-medium">{userProfile?.name || 'Loading...'}</p>
                <p className="text-xs text-slate-400">
                  {userProfile?.username ? `@${userProfile.username}` : 'Administrator'}
                </p>
              </div>
            </div>
          </div>
        )}

        <button
          onClick={handleLogout}
          className={`w-full flex items-center gap-3 p-3 rounded-lg hover:bg-red-600 transition-colors ${
            isCollapsed ? 'justify-center' : ''
          }`}
        >
          <span className="text-xl">🚪</span>
          {!isCollapsed && <span className="font-medium">Logout</span>}
        </button>
      </div>
    </div>
  );
};

export default AdminSidebar;
