
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Globe, Users, Clock, TrendingDown, MoreVertical } from 'lucide-react';

const trafficSourcesData = [
  { source: 'Google', visitors: 2890 },
  { source: 'Facebook', visitors: 1520 },
  { source: 'Direct', visitors: 1100 },
  { source: 'Referral', visitors: 980 },
  { source: 'Twitter', visitors: 450 },
  { source: 'Other', visitors: 300 },
];

const deviceData = [
  { name: 'Desktop', value: 65, color: '#4D53E0' },
  { name: 'Tablet', value: 15, color: '#10B981' },
  { name: 'Mobile', value: 20, color: '#F59E0B' },
];

const InfoCard = ({ title, value, icon, change, isPositive }: { title: string; value: string; icon: React.ReactNode; change: string; isPositive: boolean }) => (
    <div className="bg-white dark:bg-slate-800 p-5 rounded-lg shadow-md">
        <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
                <div className="bg-custom-blue-light dark:bg-slate-700 p-3 rounded-full">
                    {icon}
                </div>
                <div>
                    <p className="text-sm text-custom-text-light dark:text-slate-400">{title}</p>
                    <p className="text-2xl font-bold text-custom-text-dark dark:text-white">{value}</p>
                </div>
            </div>
            <div className={`text-sm font-semibold ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
                {change}
            </div>
        </div>
    </div>
);


const TrafficAnalytics = () => {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-custom-text-dark dark:text-white">Traffic Analytics</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                <InfoCard title="Total Sessions" value="12,450" icon={<Globe className="text-custom-blue" />} change="+3.5%" isPositive={true} />
                <InfoCard title="Unique Visitors" value="9,870" icon={<Users className="text-custom-blue" />} change="+2.1%" isPositive={true} />
                <InfoCard title="Avg. Session" value="2m 34s" icon={<Clock className="text-custom-blue" />} change="+1.2%" isPositive={true} />
                <InfoCard title="Bounce Rate" value="45.6%" icon={<TrendingDown className="text-custom-blue" />} change="-0.5%" isPositive={true} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md">
                    <h3 className="text-lg font-bold text-custom-text-dark dark:text-white mb-4">Traffic by Source</h3>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={trafficSourcesData} layout="vertical" margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="rgba(128,128,128,0.2)" />
                                <XAxis type="number" hide />
                                <YAxis dataKey="source" type="category" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: '#8F95B2' }}/>
                                <Tooltip cursor={{fill: 'rgba(77, 83, 224, 0.1)'}} contentStyle={{ backgroundColor: '#1F243A', border: 'none', color: '#fff', borderRadius: '8px' }} />
                                <Bar dataKey="visitors" fill="#4D53E0" barSize={20} radius={[0, 10, 10, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md flex flex-col">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-lg font-bold text-custom-text-dark dark:text-white">Traffic by Device</h3>
                         <button className="text-gray-400 hover:text-gray-600 dark:hover:text-white">
                            <MoreVertical size={20} />
                        </button>
                    </div>
                    <div className="flex-grow flex items-center justify-center">
                         <ResponsiveContainer width="100%" height={200}>
                            <PieChart>
                                <Pie data={deviceData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} fill="#8884d8" paddingAngle={5} dataKey="value" labelLine={false} label={({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
                                    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
                                    const x = cx + radius * Math.cos(-midAngle * (Math.PI / 180));
                                    const y = cy + radius * Math.sin(-midAngle * (Math.PI / 180));
                                    return (
                                        <text x={x} y={y} fill="white" textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="central" fontSize="14" fontWeight="bold">
                                        {`${(percent * 100).toFixed(0)}%`}
                                        </text>
                                    );
                                }}>
                                    {deviceData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                                </Pie>
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                     <div className="mt-4 flex justify-center space-x-4">
                        {deviceData.map(item => (
                            <div key={item.name} className="flex items-center text-sm">
                                <span className="w-2.5 h-2.5 rounded-full mr-2" style={{ backgroundColor: item.color }}></span>
                                <span className="text-custom-text-light dark:text-slate-400">{item.name}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TrafficAnalytics;
