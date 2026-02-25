import React from 'react';
import { Outlet } from 'react-router-dom';
import AdminSidebar from './AdminSidebar';
import { useAdmin } from '../../../context/AdminContext';
import { Menu, Search, Bell, Moon } from 'lucide-react';

import { Navigate } from 'react-router-dom';

const AdminLayout = () => {
  const { toggleSidebar, isSidebarOpen, isAuthenticated, logout, user } = useAdmin();

  if (!isAuthenticated) {
      return <Navigate to="/admin/login" replace />;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex font-sans">
      <AdminSidebar />

      <div className={`flex-1 transition-all duration-300 ${isSidebarOpen ? 'ml-64' : 'ml-0'}`}>
        {/* Topbar */}
        <header className="h-16 bg-white border-b border-gray-200 px-8 flex items-center justify-between sticky top-0 z-30">
            <div className="flex items-center gap-4">
                <button onClick={toggleSidebar} className="p-2 hover:bg-gray-100 rounded-full text-gray-500">
                    <Menu size={20} />
                </button>
                <div className="relative hidden md:block w-96">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search products, orders, or customers..."
                        className="w-full pl-10 pr-4 py-2 bg-gray-100 border-none rounded-full text-sm focus:ring-2 focus:ring-black/5 outline-none transition-all"
                    />
                </div>
            </div>

            <div className="flex items-center gap-4">
                <button className="relative p-2 hover:bg-gray-100 rounded-full text-gray-500 transition-colors">
                    <Bell size={20} />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
                </button>
                 <button className="p-2 hover:bg-gray-100 rounded-full text-gray-500 transition-colors">
                    <Moon size={20} />
                </button>
                <button onClick={logout} title="Logout" className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center text-xs font-bold ring-2 ring-gray-100 cursor-pointer hover:bg-gray-800">
                    {user?.name?.charAt(0) || 'A'}
                </button>
            </div>
        </header>

        {/* Page Content */}
        <main className="p-8">
            <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
