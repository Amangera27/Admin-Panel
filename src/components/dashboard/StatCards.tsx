import React from 'react';
import { AreaChart, Area, ResponsiveContainer, Tooltip } from 'recharts';
import type { StatCardData } from '../../types';
import { MoreHorizontal, ArrowUp, ArrowDown } from 'lucide-react';
import { STAT_CARDS_DATA } from '../../data/mockData';

const StatCard: React.FC<{ data: StatCardData }> = ({ data }) => {
    const color = data.isPositive ? '#10B981' : '#EF4444';
    const percentColor = data.isPositive ? 'text-green-500' : 'text-red-500';

    return (
        <div className="bg-white dark:bg-slate-800 p-5 rounded-lg shadow-md flex justify-between items-start">
            <div>
                <div className="flex justify-between items-center mb-1">
                    <h3 className="text-sm font-medium text-custom-text-light dark:text-slate-400">{data.title}</h3>
                    <button className="text-gray-400 hover:text-gray-600 dark:hover:text-white">
                        <MoreHorizontal size={20} />
                    </button>
                </div>
                <p className="text-2xl font-bold text-custom-text-dark dark:text-white">{data.value}</p>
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
                            contentStyle={{ fontSize: '12px', padding: '2px 8px', borderRadius: '4px', border: 'none', background: '#1F243A', color: 'white' }}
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
