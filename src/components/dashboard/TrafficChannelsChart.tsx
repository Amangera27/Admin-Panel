import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { TRAFFIC_CHANNELS_DATA } from '../../data/mockData';
import { MoreHorizontal } from 'lucide-react';

const TrafficChannelsChart: React.FC = () => {
  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md h-full flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-bold text-custom-text-dark dark:text-white">Traffic Channels</h3>
        <button className="text-gray-400 hover:text-gray-600 dark:hover:text-white">
          <MoreHorizontal size={20} />
        </button>
      </div>
      <div className="flex-grow flex flex-col items-center justify-center">
        <div className="w-48 h-48 relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={TRAFFIC_CHANNELS_DATA}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                fill="#8884d8"
                paddingAngle={5}
                dataKey="value"
                labelLine={false}
              >
                {TRAFFIC_CHANNELS_DATA.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} stroke={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
            <p className="text-3xl font-bold text-custom-text-dark dark:text-white">62%</p>
            <p className="text-xs text-custom-text-light dark:text-slate-400">Overall Traffic</p>
          </div>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2">
        {TRAFFIC_CHANNELS_DATA.map(item => (
          <div key={item.name} className="flex items-center justify-between text-sm">
            <div className="flex items-center">
              <span className="w-2.5 h-2.5 rounded-full mr-2" style={{ backgroundColor: item.color }}></span>
              <span className="text-custom-text-light dark:text-slate-400">{item.name}</span>
            </div>
            <span className="font-semibold text-custom-text-dark dark:text-white">{item.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrafficChannelsChart;
