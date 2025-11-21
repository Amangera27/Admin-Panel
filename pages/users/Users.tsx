
import React from 'react';
import type { User } from '../../types';
import { Search, PlusCircle, MoreVertical, Edit, Trash2 } from 'lucide-react';

const users: User[] = [
  { id: 1, name: 'John Doe', avatar: 'https://i.pravatar.cc/40?u=john-doe', email: 'john.doe@example.com', role: 'Admin', status: 'Active' },
  { id: 2, name: 'Jane Smith', avatar: 'https://i.pravatar.cc/40?u=jane-smith', email: 'jane.smith@example.com', role: 'Editor', status: 'Active' },
  { id: 3, name: 'Ronnie Abs', avatar: 'https://i.pravatar.cc/40?u=ronnie', email: 'ronnie.abs@example.com', role: 'Member', status: 'Inactive' },
  { id: 4, name: 'Alisha Cooper', avatar: 'https://i.pravatar.cc/40?u=alisha', email: 'alisha.cooper@example.com', role: 'Editor', status: 'Active' },
  { id: 5, name: 'David Fox', avatar: 'https://i.pravatar.cc/40?u=david', email: 'david.fox@example.com', role: 'Member', status: 'Active' },
];

const Users: React.FC = () => {
  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md">
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
        <h1 className="text-2xl font-bold text-custom-text-dark dark:text-white">Users</h1>
        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="relative flex-grow md:flex-grow-0">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search users..."
              className="w-full pl-10 pr-4 py-2 rounded-lg bg-gray-100 dark:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-custom-blue text-sm dark:text-white"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-custom-blue text-white rounded-lg font-semibold text-sm whitespace-nowrap">
            <PlusCircle size={16} /> Add User
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-slate-700 dark:text-gray-300">
            <tr>
              <th scope="col" className="px-6 py-3">User</th>
              <th scope="col" className="px-6 py-3">Role</th>
              <th scope="col" className="px-6 py-3">Status</th>
              <th scope="col" className="px-6 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.id} className="bg-white border-b dark:bg-slate-800 dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-700/50">
                <td className="px-6 py-4 font-medium text-gray-900 dark:text-white whitespace-nowrap">
                  <div className="flex items-center gap-3">
                    <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full" />
                    <div>
                      <div className="font-semibold">{user.name}</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">{user.email}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">{user.role}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                    user.status === 'Active'
                      ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
                      : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
                  }`}>
                    {user.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="relative inline-block">
                    <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-700 group">
                      <MoreVertical size={18} />
                      <div className="absolute right-0 mt-2 w-40 bg-white dark:bg-slate-900 rounded-md shadow-lg z-10 hidden group-focus:block">
                        <a href="#" className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-800"><Edit size={14} /> Edit User</a>
                        <a href="#" className="flex items-center gap-3 px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-gray-100 dark:hover:bg-slate-800"><Trash2 size={14} /> Delete User</a>
                      </div>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Users;
