
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Jan', impressions: 2400 },
  { name: 'Feb', impressions: 1398 },
  { name: 'Mar', impressions: 9800 },
  { name: 'Apr', impressions: 3908 },
  { name: 'May', impressions: 4800 },
  { name: 'Jun', impressions: 3800 },
  { name: 'Jul', impressions: 4300 },
  { name: 'Aug', impressions: 2400 },
  { name: 'Sep', impressions: 3300 },
  { name: 'Oct', impressions: 5300 },
  { name: 'Nov', impressions: 8300 },
  { name: 'Dec', impressions: 4300 },
];

const ImpressionsChart: React.FC = () => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md h-full">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-bold text-custom-text-dark">Impressions Report</h3>
          <p className="text-green-500 font-semibold text-sm">+18.34%</p>
          <p className="text-xs text-custom-text-light">from prev. month</p>
        </div>
        <div className="text-right">
             <p className="text-sm text-custom-text-light">Impressions</p>
             <p className="font-bold text-custom-text-dark">2.650</p>
        </div>
        <div className="text-right">
            <p className="text-sm text-custom-text-light">Reach</p>
             <p className="font-bold text-custom-text-dark">1.286</p>
        </div>
        <div className="text-right">
            <p className="text-sm text-custom-text-light">Growth Rate</p>
             <p className="font-bold text-custom-text-dark">8.34%</p>
        </div>
      </div>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 20, right: 0, left: -20, bottom: 5 }}>
            <XAxis dataKey="name" tick={{ fontSize: 12 }} stroke="#8F95B2" axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 12 }} stroke="#8F95B2" axisLine={false} tickLine={false} />
            <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ fontSize: '12px', padding: '2px 8px', borderRadius: '4px' }} />
            <Bar dataKey="impressions" name="Impression" radius={[4, 4, 0, 0]}>
                {
                    data.map((entry, index) => (
                        <rect key={`bar-${index}`} fill={index % 4 === 0 ? "#4D53E0" : "#E0E0E0"} x={index * (100 / data.length) + "%"} y={0} width={(100 / data.length) - 2 + "%"} height={"100%"}/>
                    ))
                }
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ImpressionsChart;
