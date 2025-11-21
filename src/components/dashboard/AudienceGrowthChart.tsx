import React, { useState, useEffect, useCallback } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import type { GrowthChartData } from '../../types';
import { MoreHorizontal } from 'lucide-react';
import { AUDIENCE_GROWTH_DATA } from '../../data/mockData';

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-800 text-white p-3 rounded-md shadow-lg">
        <p className="font-bold text-md">{label}</p>
        <p className="text-sm text-blue-400">{`Current Month : ${payload[0].value}`}</p>
        <p className="text-sm text-gray-400">{`Last Month : ${payload[1].value}`}</p>
      </div>
    );
  }
  return null;
};

const AudienceGrowthChart: React.FC = () => {
  const [data, setData] = useState<GrowthChartData[]>(AUDIENCE_GROWTH_DATA);

  const updateData = useCallback(() => {
    setData(currentData => {
      const newDataPoint = {
        name: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        current: Math.round(300 + Math.random() * 250),
        previous: Math.round(200 + Math.random() * 200)
      };
      const updatedData = [...currentData.slice(1), newDataPoint];
      return updatedData;
    });
  }, []);

  useEffect(() => {
    const interval = setInterval(updateData, 3000);
    return () => clearInterval(interval);
  }, [updateData]);

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md col-span-12 xl:col-span-8">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h3 className="text-lg font-bold text-custom-text-dark dark:text-white">Audience Growth Report</h3>
          <p className="text-sm text-custom-text-light dark:text-slate-400">See insights on how your profile has grown and changed over time</p>
        </div>
        <button className="text-gray-400 hover:text-gray-600 dark:hover:text-white">
            <MoreHorizontal size={20} />
        </button>
      </div>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(128,128,128,0.2)" />
            <XAxis dataKey="name" tick={{ fontSize: 12 }} stroke="#8F95B2" />
            <YAxis tick={{ fontSize: 12 }} stroke="#8F95B2" />
            <Tooltip content={<CustomTooltip />} />
            <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: '14px', paddingTop: '20px' }} />
            <Line type="monotone" dataKey="current" name="Current Month" stroke="#4D53E0" strokeWidth={3} dot={false} activeDot={{ r: 8 }} />
            <Line type="monotone" dataKey="previous" name="Last Month" stroke="#a0aec0" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default AudienceGrowthChart;
