
import React, { useState, useEffect, useCallback } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import type { GrowthChartData } from '../types';
import { MoreHorizontal } from 'lucide-react';

const initialData: GrowthChartData[] = [
  { name: 'Jan', current: 400, previous: 240 },
  { name: 'Feb', current: 300, previous: 139 },
  { name: 'Mar', current: 50, previous: 480 },
  { name: 'Apr', current: 278, previous: 390 },
  { name: 'May', current: 189, previous: 480 },
  { name: 'Jun', current: 239, previous: 380 },
  { name: 'Jul', current: 349, previous: 430 },
  { name: 'Aug', current: 450, previous: 350 },
  { name: 'Sep', current: 560, previous: 410 },
  { name: 'Oct', current: 320, previous: 200 },
  { name: 'Nov', current: 250, previous: 280 },
  { name: 'Dec', current: 310, previous: 350 },
];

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
  const [data, setData] = useState<GrowthChartData[]>(initialData);

  const updateData = useCallback(() => {
    setData(currentData => {
      const newData = [...currentData];
      const lastPoint = newData[newData.length - 1];
      const secondLastPoint = newData[newData.length - 2];
      
      const newCurrent = Math.max(50, lastPoint.current + (Math.random() - 0.5) * (secondLastPoint.current * 0.1));
      const newPrevious = Math.max(50, lastPoint.previous + (Math.random() - 0.5) * (secondLastPoint.previous * 0.1));

      newData.shift();
      newData.push({ name: lastPoint.name, current: Math.round(newCurrent), previous: Math.round(newPrevious) });
      return newData;
    });
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      updateData();
    }, 2000);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="bg-white p-6 rounded-lg shadow-md col-span-12 xl:col-span-8">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h3 className="text-lg font-bold text-custom-text-dark">Audience Growth Report</h3>
          <p className="text-sm text-custom-text-light">See insights on how your profile has grown and changed over time</p>
        </div>
        <button className="text-gray-400 hover:text-gray-600">
            <MoreHorizontal size={20} />
        </button>
      </div>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="name" tick={{ fontSize: 12 }} stroke="#8F95B2" />
            <YAxis tick={{ fontSize: 12 }} stroke="#8F95B2" />
            <Tooltip content={<CustomTooltip />} />
            <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: '14px', paddingTop: '20px' }} />
            <Line type="monotone" dataKey="current" name="Current Month" stroke="#4D53E0" strokeWidth={3} dot={false} activeDot={{ r: 8 }} />
            <Line type="monotone" dataKey="previous" name="Last Month" stroke="#E0E0E0" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default AudienceGrowthChart;
