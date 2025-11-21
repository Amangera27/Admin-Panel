
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, AreaChart, Area } from 'recharts';
import { DollarSign, ShoppingCart, Users, TrendingUp, MoreVertical } from 'lucide-react';

const salesData = [
  { name: 'Jan', revenue: 4000, units: 2400 },
  { name: 'Feb', revenue: 3000, units: 1398 },
  { name: 'Mar', revenue: 5000, units: 9800 },
  { name: 'Apr', revenue: 4780, units: 3908 },
  { name: 'May', revenue: 5890, units: 4800 },
  { name: 'Jun', revenue: 4390, units: 3800 },
  { name: 'Jul', revenue: 6490, units: 4300 },
];

const topProducts = [
    { name: 'Product A', sales: 1200 },
    { name: 'Product B', sales: 980 },
    { name: 'Product C', sales: 750 },
    { name: 'Product D', sales: 540 },
    { name: 'Product E', sales: 320 },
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

const SalesAnalytics: React.FC = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-custom-text-dark dark:text-white">Sales Analytics</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        <InfoCard title="Total Revenue" value="$34,592" icon={<DollarSign className="text-custom-blue" />} change="+12.5%" isPositive={true} />
        <InfoCard title="Total Sales" value="5,890" icon={<ShoppingCart className="text-custom-blue" />} change="+8.2%" isPositive={true} />
        <InfoCard title="New Customers" value="352" icon={<Users className="text-custom-blue" />} change="-1.8%" isPositive={false} />
        <InfoCard title="Avg. Sale Value" value="$58.74" icon={<TrendingUp className="text-custom-blue" />} change="+5.3%" isPositive={true} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md">
          <h3 className="text-lg font-bold text-custom-text-dark dark:text-white mb-4">Revenue Over Time</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                 <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#4D53E0" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#4D53E0" stopOpacity={0}/>
                    </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(128,128,128,0.2)" />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} stroke="#8F95B2" />
                <YAxis tick={{ fontSize: 12 }} stroke="#8F95B2" />
                <Tooltip contentStyle={{ backgroundColor: '#1F243A', border: 'none', color: '#fff', borderRadius: '8px' }} />
                <Area type="monotone" dataKey="revenue" stroke="#4D53E0" fill="url(#colorRevenue)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md">
           <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-custom-text-dark dark:text-white">Top Selling Products</h3>
                <button className="text-gray-400 hover:text-gray-600 dark:hover:text-white">
                    <MoreVertical size={20} />
                </button>
            </div>
            <div className="space-y-4">
                {topProducts.map((product, index) => (
                    <div key={index}>
                        <div className="flex justify-between text-sm mb-1">
                            <span className="font-medium text-custom-text-dark dark:text-slate-200">{product.name}</span>
                            <span className="text-custom-text-light dark:text-slate-400">${product.sales.toLocaleString()}</span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-slate-700 rounded-full h-2">
                            <div className="bg-custom-blue h-2 rounded-full" style={{ width: `${(product.sales / topProducts[0].sales) * 100}%` }}></div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
};

export default SalesAnalytics;
