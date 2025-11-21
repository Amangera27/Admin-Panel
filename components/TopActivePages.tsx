
import React from 'react';
import type { ActivePage } from '../types';
import { MoreHorizontal, ChevronDown, PlusCircle } from 'lucide-react';

const pages: ActivePage[] = [
  { name: 'Medium.com', icon: 'M', session: '4 Mins', browseRate: '2.46%' },
  { name: 'Services.xyz', icon: 'S', session: '2 Mins', browseRate: '0.46%' },
  { name: 'Dribbble.com', icon: 'D', session: '1 Mins', browseRate: '2.22%' },
  { name: 'Behance.net', icon: 'B', session: '3 Mins', browseRate: '4.06%' },
  { name: 'secondary.com', icon: 'S', session: '1 Mins', browseRate: '1.16%' },
];

const iconColors: Record<string, string> = {
  M: 'bg-green-100 text-green-600',
  S: 'bg-blue-100 text-blue-600',
  D: 'bg-red-100 text-red-600',
  B: 'bg-purple-100 text-purple-600',
};


const TopActivePages: React.FC = () => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md h-full">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-custom-text-dark">Top Active Pages</h3>
        <div className="flex items-center gap-2">
            <button className="flex items-center gap-1 text-sm text-custom-text-light bg-gray-100 px-3 py-1 rounded-md hover:bg-gray-200">
                Monthly <ChevronDown size={16} />
            </button>
            <button className="text-gray-400 hover:text-gray-600">
                <MoreHorizontal size={20} />
            </button>
        </div>
      </div>

      <div className="flex flex-col">
        <div className="grid grid-cols-12 gap-4 text-xs font-semibold text-custom-text-light mb-4 px-4">
            <div className="col-span-6">Page</div>
            <div className="col-span-3 text-right">Session</div>
            <div className="col-span-3 text-right">Browse Rate</div>
        </div>

        {pages.map((page, index) => (
            <div key={index} className="grid grid-cols-12 gap-4 items-center py-3 px-4 hover:bg-gray-50 rounded-lg">
                <div className="col-span-6 flex items-center">
                     <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 font-bold ${iconColors[page.icon] || 'bg-gray-100 text-gray-600'}`}>
                       <PlusCircle size={16}/>
                    </div>
                    <span className="text-sm font-medium text-custom-text-dark">{page.name}</span>
                </div>
                <div className="col-span-3 text-right text-sm text-custom-text-light">{page.session}</div>
                <div className="col-span-3 text-right text-sm text-custom-text-light">{page.browseRate}</div>
            </div>
        ))}
      </div>
    </div>
  );
};

export default TopActivePages;
