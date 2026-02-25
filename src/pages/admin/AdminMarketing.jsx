import React, { useState } from 'react';
import { useAdmin } from '../../context/AdminContext';
import { Tag, Plus, Trash2, Megaphone } from 'lucide-react';
import { toast } from 'sonner';

const AdminMarketing = () => {
    const { coupons, setCoupons } = useAdmin();
    const [newCoupon, setNewCoupon] = useState({ code: '', discount: 0, type: 'percentage' });

    const handleCreateCoupon = (e) => {
        e.preventDefault();
        if (!newCoupon.code || newCoupon.discount <= 0) {
            toast.error('Invalid coupon details');
            return;
        }

        const coupon = {
            id: Date.now(),
            ...newCoupon,
            status: 'Active'
        };

        setCoupons(prev => [...prev, coupon]);
        setNewCoupon({ code: '', discount: 0, type: 'percentage' });
        toast.success('Coupon created successfully');
    };

    const handleDeleteCoupon = (id) => {
        setCoupons(prev => prev.filter(c => c.id !== id));
        toast.success('Coupon deleted');
    };

    return (
        <div className="space-y-8 animate-fade-in-up">
            <h1 className="text-2xl font-bold tracking-tight">Marketing</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Coupon Manager */}
                <div className="space-y-4">
                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2 bg-pink-50 text-pink-600 rounded-lg">
                                <Tag size={20} />
                            </div>
                            <h3 className="text-lg font-bold">Coupons</h3>
                        </div>

                        <form onSubmit={handleCreateCoupon} className="space-y-4 mb-8">
                            <div>
                                <label className="block text-sm font-medium mb-1">Coupon Code</label>
                                <input
                                    type="text"
                                    value={newCoupon.code}
                                    onChange={(e) => setNewCoupon({...newCoupon, code: e.target.value.toUpperCase()})}
                                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-black/5 outline-none font-mono"
                                    placeholder="SUMMER25"
                                />
                            </div>
                            <div className="flex gap-4">
                                <div className="flex-1">
                                    <label className="block text-sm font-medium mb-1">Discount</label>
                                    <input
                                        type="number"
                                        value={newCoupon.discount}
                                        onChange={(e) => setNewCoupon({...newCoupon, discount: Number(e.target.value)})}
                                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-black/5 outline-none"
                                        placeholder="20"
                                    />
                                </div>
                                <div className="flex-1">
                                    <label className="block text-sm font-medium mb-1">Type</label>
                                    <select
                                        value={newCoupon.type}
                                        onChange={(e) => setNewCoupon({...newCoupon, type: e.target.value})}
                                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-black/5 outline-none"
                                    >
                                        <option value="percentage">% Percentage</option>
                                        <option value="fixed">₹ Fixed Amount</option>
                                    </select>
                                </div>
                            </div>
                            <button className="w-full bg-black text-white py-2 rounded-lg font-medium hover:bg-gray-800 flex items-center justify-center gap-2">
                                <Plus size={16} />
                                Create Coupon
                            </button>
                        </form>

                        <div className="space-y-3">
                            <h4 className="text-sm font-medium text-gray-500 uppercase tracking-wider">Active Coupons</h4>
                            {coupons.length > 0 ? coupons.map(coupon => (
                                <div key={coupon.id} className="flex items-center justify-between p-3 border rounded-lg bg-gray-50">
                                    <div className="flex items-center gap-3">
                                        <Tag size={16} className="text-gray-400" />
                                        <div>
                                            <div className="font-mono font-bold text-sm">{coupon.code}</div>
                                            <div className="text-xs text-gray-500">
                                                {coupon.discount}{coupon.type === 'percentage' ? '%' : '₹'} off
                                            </div>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => handleDeleteCoupon(coupon.id)}
                                        className="text-gray-400 hover:text-red-600"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            )) : (
                                <p className="text-sm text-gray-400 text-center py-4">No active coupons</p>
                            )}
                        </div>
                    </div>
                </div>

                {/* Banner Manager (Mock) */}
                <div className="space-y-4">
                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                                <Megaphone size={20} />
                            </div>
                            <h3 className="text-lg font-bold">Featured Banners</h3>
                        </div>

                        <div className="space-y-4">
                            {['Summer Sale Hero', 'New Arrivals Spotlight', 'Accessories Promo'].map((banner, i) => (
                                <div key={i} className="flex items-center justify-between p-4 border rounded-xl">
                                    <div>
                                        <p className="font-medium">{banner}</p>
                                        <p className="text-xs text-gray-500">Main Homepage</p>
                                    </div>
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input type="checkbox" className="sr-only peer" defaultChecked={i === 0} />
                                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-black"></div>
                                    </label>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminMarketing;
