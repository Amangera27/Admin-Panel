import React from 'react';
import type { UserStatus } from '../../types';
import { MoreHorizontal, ChevronRight } from 'lucide-react';
import { USER_STATUS_DATA } from '../../data/mockData';

const UserStatusReport: React.FC = () => {
  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md h-full">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-custom-text-dark dark:text-white">User Status Report</h3>
        <button className="text-gray-400 hover:text-gray-600 dark:hover:text-white">
            <MoreHorizontal size={20} />
        </button>
      </div>
      <ul>
        {USER_STATUS_DATA.map((user, index) => (
          <li key={index} className="flex items-center mb-5 group">
            <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full mr-4" />
            <div className="flex-grow">
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm font-medium text-custom-text-dark dark:text-white">{user.name}</span>
                <span className={`text-sm font-bold text-gray-600 dark:text-slate-300`}>{user.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-slate-700 rounded-full h-1.5">
                <div className={`${user.color} h-1.5 rounded-full`} style={{ width: `${user.progress}%` }}></div>
              </div>
            </div>
            <button className="ml-4 text-gray-400 group-hover:text-gray-600 dark:group-hover:text-white transition-colors">
              <ChevronRight size={20} />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserStatusReport;
