
import React from 'react';
import type { UserStatus } from '../types';
import { MoreHorizontal, ChevronRight } from 'lucide-react';

const users: UserStatus[] = [
  { name: 'Ronnie Abs', avatar: 'https://picsum.photos/id/1011/40/40', progress: 100, color: 'bg-blue-500' },
  { name: 'Alisha Cooper', avatar: 'https://picsum.photos/id/1012/40/40', progress: 40, color: 'bg-red-500' },
  { name: 'Jennifer Lawre', avatar: 'https://picsum.photos/id/1013/40/40', progress: 68, color: 'bg-green-500' },
  { name: 'David Fox', avatar: 'https://picsum.photos/id/1014/40/40', progress: 15, color: 'bg-purple-500' },
  { name: 'Julekha Begum', avatar: 'https://picsum.photos/id/1015/40/40', progress: 66, color: 'bg-orange-500' },
];

const UserStatusReport: React.FC = () => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md h-full">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-bold text-custom-text-dark">User Status Report</h3>
        <button className="text-gray-400 hover:text-gray-600">
            <MoreHorizontal size={20} />
        </button>
      </div>
      <ul>
        {users.map((user, index) => (
          <li key={index} className="flex items-center mb-5">
            <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full mr-4" />
            <div className="flex-grow">
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm font-medium text-custom-text-dark">{user.name}</span>
                <span className={`text-sm font-bold text-gray-600`}>{user.progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-1.5">
                <div className={`${user.color} h-1.5 rounded-full`} style={{ width: `${user.progress}%` }}></div>
              </div>
            </div>
            <button className="ml-4 text-gray-400 hover:text-gray-600">
              <ChevronRight size={20} />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserStatusReport;
