import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  ShoppingBag,
  ShoppingCart,
  Users,
  BarChart3,
  Settings,
  LogOut,
  Tag,
  Megaphone
} from 'lucide-react';
import { useAdmin } from '../../../context/AdminContext';
import { cn } from '../../../lib/utils'; // Assuming generic utility exists, if not use standard className logic

const AdminSidebar = () => {
    const { isSidebarOpen } = useAdmin();
    const location = useLocation();

    const menuItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/admin', exact: true },
        { icon: ShoppingBag, label: 'Products', path: '/admin/products' },
        { icon: ShoppingCart, label: 'Orders', path: '/admin/orders' },
        { icon: Users, label: 'Customers', path: '/admin/customers' },
        { icon: BarChart3, label: 'Analytics', path: '/admin/analytics' },
        { icon: Megaphone, label: 'Marketing', path: '/admin/marketing' },
        { icon: Settings, label: 'Settings', path: '/admin/settings' },
    ];

    if (!isSidebarOpen) return null;

    return (
        <aside className="w-64 bg-white border-r border-gray-200 h-screen fixed left-0 top-0 overflow-y-auto z-40 transition-all duration-300 flex flex-col">
            <div className="p-6 border-b border-gray-100">
                <h1 className="text-2xl font-bold tracking-tighter">LUXE<span className="text-gray-400">ADMIN</span></h1>
            </div>

            <nav className="flex-1 p-4 space-y-1">
                <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 px-2 mt-2">Main</div>
                {menuItems.slice(0, 1).map((item) => (
                   <NavItem key={item.path} item={item} />
                ))}

                <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 px-2 mt-6">Management</div>
                {menuItems.slice(1, 4).map((item) => (
                   <NavItem key={item.path} item={item} />
                ))}

                <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 px-2 mt-6">Insights</div>
                {menuItems.slice(4).map((item) => (
                   <NavItem key={item.path} item={item} />
                ))}
            </nav>

            <div className="p-4 border-t border-gray-100">
                <button className="flex items-center gap-3 px-3 py-2 text-red-500 hover:bg-red-50 rounded-lg w-full transition-colors text-sm font-medium">
                    <LogOut size={18} />
                    Logout
                </button>
            </div>
        </aside>
    );
};

const NavItem = ({ item }) => (
    <NavLink
        to={item.path}
        end={item.exact}
        className={({ isActive }) => `
            flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 text-sm font-medium
            ${isActive
                ? 'bg-black text-white shadow-lg shadow-black/10 translate-x-1'
                : 'text-gray-500 hover:bg-gray-100 hover:text-black'}
        `}
    >
        <item.icon size={20} />
        {item.label}
    </NavLink>
);

export default AdminSidebar;
