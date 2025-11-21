
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from 'recharts';
import type { TrafficChannel } from '../types';
import { MoreHorizontal } from 'lucide-react';

const data: TrafficChannel[] = [
  { name: 'Referral', value: 40, color: '#6366F1' },
  { name: 'Email', value: 17, color: '#10B981' },
  { name: 'Direct', value: 4, color: '#EF4444' },
  { name: 'Social', value: 33, color: '#3B82F6' },
  { name: 'Others', value: 47, color: '#F59E0B' },
];

const TrafficChannelsChart: React.FC = () => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md h-full flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-bold text-custom-text-dark">Traffic Channels</h3>
        <button className="text-gray-400 hover:text-gray-600">
          <MoreHorizontal size={20} />
        </button>
      </div>
      <div className="flex-grow flex flex-col items-center justify-center">
        <div className="w-48 h-48 relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                fill="#8884d8"
                paddingAngle={5}
                dataKey="value"
                labelLine={false}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} stroke={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
            <p className="text-3xl font-bold text-custom-text-dark">62%</p>
            <p className="text-xs text-custom-text-light">Overall Traffic</p>
          </div>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2">
        {data.map(item => (
          <div key={item.name} className="flex items-center justify-between text-sm">
            <div className="flex items-center">
              <span className="w-2.5 h-2.5 rounded-full mr-2" style={{ backgroundColor: item.color }}></span>
              <span className="text-custom-text-light">{item.name}</span>
            </div>
            <span className="font-semibold text-custom-text-dark">{item.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrafficChannelsChart;
