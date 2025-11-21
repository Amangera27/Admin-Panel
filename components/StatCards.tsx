
import React from 'react';
import { AreaChart, Area, ResponsiveContainer, Tooltip } from 'recharts';
import type { StatCardData } from '../types';
import { MoreHorizontal, ArrowUp, ArrowDown } from 'lucide-react';

const STAT_CARDS_DATA: StatCardData[] = [
  {
    title: 'Avg. Impressions',
    value: '3,846',
    percentage: 28.36,
    isPositive: true,
    chartData: [ { name: 'A', value: 20 }, { name: 'B', value: 35 }, { name: 'C', value: 30 }, { name: 'D', value: 50 }, { name: 'E', value: 45 }, { name: 'F', value: 60 }],
  },
  {
    title: 'Avg. Engagement Rate',
    value: '86.5%',
    percentage: 13.30,
    isPositive: false,
    chartData: [ { name: 'A', value: 40 }, { name: 'B', value: 30 }, { name: 'C', value: 50 }, { name: 'D', value: 35 }, { name: 'E', value: 60 }, { name: 'F', value: 40 }],
  },
  {
    title: 'Avg. Reach',
    value: '12,874',
    percentage: 13.89,
    isPositive: true,
    chartData: [ { name: 'A', value: 20 }, { name: 'B', value: 40 }, { name: 'C', value: 25 }, { name: 'D', value: 55 }, { name: 'E', value: 40 }, { name: 'F', value: 65 }],
  },
  {
    title: 'Site Visitors',
    value: '7,354',
    percentage: 10.38,
    isPositive: true,
    chartData: [ { name: 'A', value: 20 }, { name: 'B', value: 30 }, { name: 'C', value: 25 }, { name: 'D', value: 45 }, { name: 'E', value: 30 }, { name: 'F', value: 60 }],
  },
    {
    title: 'Page Views',
    value: '24,354',
    percentage: 2.38,
    isPositive: false,
    chartData: [ { name: 'A', value: 50 }, { name: 'B', value: 40 }, { name: 'C', value: 60 }, { name: 'D', value: 55 }, { name: 'E', value: 70 }, { name: 'F', value: 50 }],
  },
];

const StatCard: React.FC<{ data: StatCardData }> = ({ data }) => {
    const color = data.isPositive ? '#10B981' : '#EF4444';
    const percentColor = data.isPositive ? 'text-green-500' : 'text-red-500';

    return (
        <div className="bg-white p-5 rounded-lg shadow-md flex justify-between items-start">
            <div>
                <div className="flex justify-between items-center mb-1">
                    <h3 className="text-sm font-medium text-custom-text-light">{data.title}</h3>
                    <button className="text-gray-400 hover:text-gray-600">
                        <MoreHorizontal size={20} />
                    </button>
                </div>
                <p className="text-2xl font-bold text-custom-text-dark">{data.value}</p>
                 <div className="flex items-center text-xs mt-1">
                    {data.isPositive ? <ArrowUp size={14} className={percentColor} /> : <ArrowDown size={14} className={percentColor} />}
                    <span className={`${percentColor} font-semibold ml-1`}>{data.percentage}%</span>
                </div>
            </div>
            <div className="w-24 h-16 -mr-5 -mb-5">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data.chartData} margin={{ top: 5, right: 0, left: 0, bottom: 0 }}>
                        <defs>
                            <linearGradient id={`color-${data.title.replace(/\s/g, '')}`} x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor={color} stopOpacity={0.4}/>
                                <stop offset="95%" stopColor={color} stopOpacity={0}/>
                            </linearGradient>
                        </defs>
                        <Tooltip
                            contentStyle={{ fontSize: '12px', padding: '2px 8px', borderRadius: '4px', border: 'none' }}
                            labelStyle={{ display: 'none' }}
                            formatter={(value: number) => [value, null]}
                        />
                        <Area type="monotone" dataKey="value" stroke={color} strokeWidth={2} fillOpacity={1} fill={`url(#color-${data.title.replace(/\s/g, '')})`} />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    )
}

const StatCards: React.FC = () => {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6 xl:grid-cols-5 2xl:gap-7.5">
      {STAT_CARDS_DATA.map(card => <StatCard key={card.title} data={card} />)}
    </div>
  );
};

export default StatCards;
