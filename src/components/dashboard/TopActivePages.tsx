import React from 'react';
import type { ActivePage } from '../../types';
import { MoreHorizontal, PlusCircle } from 'lucide-react';
import { TOP_ACTIVE_PAGES_DATA } from '../../data/mockData';
import Dropdown from '../ui/Dropdown';

const iconColors: Record<string, string> = {
  M: 'bg-green-100 text-green-600',
  S: 'bg-blue-100 text-blue-600',
  D: 'bg-red-100 text-red-600',
  B: 'bg-purple-100 text-purple-600',
};


const TopActivePages: React.FC = () => {
    const timeFilterItems = [
        { label: 'Daily', onClick: () => alert('Daily filter selected') },
        { label: 'Weekly', onClick: () => alert('Weekly filter selected') },
        { label: 'Monthly', onClick: () => alert('Monthly filter selected') },
    ];
  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md h-full">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-custom-text-dark dark:text-white">Top Active Pages</h3>
        <div className="flex items-center gap-2">
            <Dropdown
                align="right"
                trigger={
                    <button className="flex items-center gap-1 text-sm text-custom-text-light dark:text-slate-300 bg-gray-100 dark:bg-slate-700 px-3 py-1 rounded-md hover:bg-gray-200 dark:hover:bg-slate-600">
                        Monthly
                    </button>
                }
                items={timeFilterItems}
             />
            <button className="text-gray-400 hover:text-gray-600 dark:hover:text-white">
                <MoreHorizontal size={20} />
            </button>
        </div>
      </div>

      <div className="flex flex-col">
        <div className="grid grid-cols-12 gap-4 text-xs font-semibold text-custom-text-light dark:text-slate-400 mb-4 px-4">
            <div className="col-span-6">Page</div>
            <div className="col-span-3 text-right">Session</div>
            <div className="col-span-3 text-right">Browse Rate</div>
        </div>

        {TOP_ACTIVE_PAGES_DATA.map((page, index) => (
            <div key={index} className="grid grid-cols-12 gap-4 items-center py-3 px-4 hover:bg-gray-50 dark:hover:bg-slate-700/50 rounded-lg">
                <div className="col-span-6 flex items-center">
                     <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 font-bold ${iconColors[page.icon] || 'bg-gray-100 text-gray-600'}`}>
                       <PlusCircle size={16}/>
                    </div>
                    <span className="text-sm font-medium text-custom-text-dark dark:text-white">{page.name}</span>
                </div>
                <div className="col-span-3 text-right text-sm text-custom-text-light dark:text-slate-400">{page.session}</div>
                <div className="col-span-3 text-right text-sm text-custom-text-light dark:text-slate-400">{page.browseRate}</div>
            </div>
        ))}
      </div>
    </div>
  );
};

export default TopActivePages;
