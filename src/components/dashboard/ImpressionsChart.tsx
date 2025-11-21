import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { IMPRESSIONS_DATA } from '../../data/mockData';

const ImpressionsChart: React.FC = () => {
  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md h-full">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-bold text-custom-text-dark dark:text-white">Impressions Report</h3>
          <p className="text-green-500 font-semibold text-sm">+18.34%</p>
          <p className="text-xs text-custom-text-light dark:text-slate-400">from prev. month</p>
        </div>
        <div className="text-right">
             <p className="text-sm text-custom-text-light dark:text-slate-400">Impressions</p>
             <p className="font-bold text-custom-text-dark dark:text-white">2.650</p>
        </div>
        <div className="text-right">
            <p className="text-sm text-custom-text-light dark:text-slate-400">Reach</p>
             <p className="font-bold text-custom-text-dark dark:text-white">1.286</p>
        </div>
        <div className="text-right">
            <p className="text-sm text-custom-text-light dark:text-slate-400">Growth Rate</p>
             <p className="font-bold text-custom-text-dark dark:text-white">8.34%</p>
        </div>
      </div>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={IMPRESSIONS_DATA} margin={{ top: 20, right: 0, left: -20, bottom: 5 }}>
            <XAxis dataKey="name" tick={{ fontSize: 12 }} stroke="#8F95B2" axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 12 }} stroke="#8F95B2" axisLine={false} tickLine={false} />
            <Tooltip cursor={{ fill: 'rgba(77, 83, 224, 0.1)' }} contentStyle={{ fontSize: '12px', padding: '2px 8px', borderRadius: '4px', background: '#1F243A', color: 'white', border: 'none' }} />
            <Bar dataKey="impressions" name="Impression" radius={[4, 4, 0, 0]}>
                {IMPRESSIONS_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.impressions > 5000 ? "#4D53E0" : "#E0E0E0"} />
                ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ImpressionsChart;
