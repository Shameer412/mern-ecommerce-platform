import React from 'react';
import {
    AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';

const AdminAnalytics = () => {
    // Mock Data for detailed analytics
    const salesData = [
        { name: 'Mon', online: 4000, inStore: 2400 },
        { name: 'Tue', online: 3000, inStore: 1398 },
        { name: 'Wed', online: 2000, inStore: 9800 },
        { name: 'Thu', online: 2780, inStore: 3908 },
        { name: 'Fri', online: 1890, inStore: 4800 },
        { name: 'Sat', online: 2390, inStore: 3800 },
        { name: 'Sun', online: 3490, inStore: 4300 },
    ];

    const demographicsData = [
        { name: '18-24', value: 400 },
        { name: '25-34', value: 300 },
        { name: '35-44', value: 300 },
        { name: '45+', value: 200 },
    ];

    return (
        <div className="space-y-8 animate-fade-in-up">
            <div>
                <h1 className="text-2xl font-bold tracking-tight">Analytics Reports</h1>
                <p className="text-gray-500 text-sm mt-1">Deep dive into store performance and user behavior.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Sales Performance */}
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                    <h3 className="text-lg font-bold mb-6">Sales Performance</h3>
                    <div className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={salesData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} dy={10} />
                                <YAxis axisLine={false} tickLine={false} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                                    cursor={{fill: 'transparent'}}
                                />
                                <Legend />
                                <Bar dataKey="online" fill="#000000" radius={[4, 4, 0, 0]} name="Online Store" />
                                <Bar dataKey="inStore" fill="#999999" radius={[4, 4, 0, 0]} name="Retail" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* User Growth */}
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                    <h3 className="text-lg font-bold mb-6">User Traffic Growth</h3>
                    <div className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                             <AreaChart data={salesData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorTraffic" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#000000" stopOpacity={0.1}/>
                                        <stop offset="95%" stopColor="#000000" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} dy={10} />
                                <YAxis axisLine={false} tickLine={false} />
                                <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                                <Area type="monotone" dataKey="online" stroke="#000000" strokeWidth={2} fillOpacity={1} fill="url(#colorTraffic)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminAnalytics;
