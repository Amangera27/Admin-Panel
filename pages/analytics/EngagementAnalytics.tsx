
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Eye, MousePointerClick, Zap, Repeat, MoreVertical } from 'lucide-react';

const retentionData = [
  { week: 'Week 1', newUsers: 100, week1: 65, week2: 45, week3: 30, week4: 20 },
  { week: 'Week 2', newUsers: 120, week1: 70, week2: 50, week3: 35 },
  { week: 'Week 3', newUsers: 90, week1: 60, week2: 40 },
  { week: 'Week 4', newUsers: 150, week1: 75 },
  { week: 'Week 5', newUsers: 110 },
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

const EngagementAnalytics = () => {
    const formatPercent = (value: number, total: number) => {
        if (!value) return '-';
        return `${((value / total) * 100).toFixed(0)}%`;
    }

    const retentionColors = ['#4D53E0', '#6A6DFF', '#8B8EFF', '#AFAFFF', '#D4D5FF'];

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-custom-text-dark dark:text-white">Engagement Analytics</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                <InfoCard title="Page Views" value="2.1M" icon={<Eye className="text-custom-blue" />} change="+15.2%" isPositive={true} />
                <InfoCard title="Click-Through Rate" value="2.57%" icon={<MousePointerClick className="text-custom-blue" />} change="-0.2%" isPositive={false} />
                <InfoCard title="Active Users (DAU)" value="15.8K" icon={<Zap className="text-custom-blue" />} change="+1.5K" isPositive={true} />
                <InfoCard title="Returning Users" value="65%" icon={<Repeat className="text-custom-blue" />} change="+3.0%" isPositive={true} />
            </div>

            <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-bold text-custom-text-dark dark:text-white">User Retention Cohort</h3>
                    <button className="text-gray-400 hover:text-gray-600 dark:hover:text-white">
                        <MoreVertical size={20} />
                    </button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
                        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-slate-700 dark:text-gray-300">
                            <tr>
                                <th scope="col" className="px-6 py-3">Cohort (Join Week)</th>
                                <th scope="col" className="px-6 py-3">New Users</th>
                                <th scope="col" className="px-6 py-3">Week 1</th>
                                <th scope="col" className="px-6 py-3">Week 2</th>
                                <th scope="col" className="px-6 py-3">Week 3</th>
                                <th scope="col" className="px-6 py-3">Week 4</th>
                            </tr>
                        </thead>
                        <tbody>
                            {retentionData.map((row, rowIndex) => (
                                <tr key={rowIndex} className="bg-white border-b dark:bg-slate-800 dark:border-slate-700">
                                    <td className="px-6 py-4 font-medium text-gray-900 dark:text-white whitespace-nowrap">{row.week}</td>
                                    <td className="px-6 py-4">{row.newUsers}</td>
                                    <td className="px-6 py-4 bg-blue-50 dark:bg-blue-900/50">{formatPercent(row.week1, row.newUsers)}</td>
                                    <td className="px-6 py-4">{formatPercent(row.week2, row.newUsers)}</td>
                                    <td className="px-6 py-4 bg-blue-50 dark:bg-blue-900/50">{formatPercent(row.week3, row.newUsers)}</td>
                                    <td className="px-6 py-4">{formatPercent(row.week4, row.newUsers)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
             <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md">
                <h3 className="text-lg font-bold text-custom-text-dark dark:text-white mb-4">User Activity This Month</h3>
                <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                        data={[
                            {name: 'Day 1', activity: 400}, {name: 'Day 5', activity: 1200},
                            {name: 'Day 10', activity: 800}, {name: 'Day 15', activity: 1500},
                            {name: 'Day 20', activity: 1100}, {name: 'Day 25', activity: 1800},
                            {name: 'Day 30', activity: 1400}
                        ]}
                        margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                    >
                        <defs>
                            <linearGradient id="colorActivity" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#10B981" stopOpacity={0.8}/>
                                <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(128,128,128,0.2)" />
                        <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#8F95B2' }} />
                        <YAxis tick={{ fontSize: 12, fill: '#8F95B2' }} />
                        <Tooltip contentStyle={{ backgroundColor: '#1F243A', border: 'none', color: '#fff', borderRadius: '8px' }}/>
                        <Area type="monotone" dataKey="activity" stroke="#10B981" fillOpacity={1} fill="url(#colorActivity)" />
                    </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

export default EngagementAnalytics;
