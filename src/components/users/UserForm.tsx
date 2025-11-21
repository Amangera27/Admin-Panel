import React, { useState, useEffect } from 'react';
import { User, UserRole, UserStatusType } from '../../types';

interface UserFormProps {
  user: User | null;
  onSave: (user: User) => void;
  onCancel: () => void;
}

const UserForm: React.FC<UserFormProps> = ({ user, onSave, onCancel }) => {
  const [formData, setFormData] = useState<Omit<User, 'id' | 'avatar'>>({
    name: '',
    email: '',
    role: 'Member',
    status: 'Active',
  });

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name,
        email: user.email,
        role: user.role,
        status: user.status,
      });
    } else {
        setFormData({ name: '', email: '', role: 'Member', status: 'Active' });
    }
  }, [user]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newUser: User = {
      id: user ? user.id : Date.now(),
      avatar: user ? user.avatar : `https://i.pravatar.cc/40?u=${Date.now()}`,
      ...formData,
    };
    onSave(newUser);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-custom-text-light dark:text-slate-400 mb-1">Full Name</label>
        <input type="text" name="name" value={formData.name} onChange={handleChange} required className="w-full px-3 py-2 rounded-lg bg-gray-100 dark:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-custom-blue text-sm dark:text-white" />
      </div>
      <div>
        <label className="block text-sm font-medium text-custom-text-light dark:text-slate-400 mb-1">Email Address</label>
        <input type="email" name="email" value={formData.email} onChange={handleChange} required className="w-full px-3 py-2 rounded-lg bg-gray-100 dark:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-custom-blue text-sm dark:text-white" />
      </div>
      <div>
        <label className="block text-sm font-medium text-custom-text-light dark:text-slate-400 mb-1">Role</label>
        <select name="role" value={formData.role} onChange={handleChange} className="w-full px-3 py-2 rounded-lg bg-gray-100 dark:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-custom-blue text-sm dark:text-white">
          <option value="Admin">Admin</option>
          <option value="Editor">Editor</option>
          <option value="Member">Member</option>
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-custom-text-light dark:text-slate-400 mb-1">Status</label>
        <select name="status" value={formData.status} onChange={handleChange} className="w-full px-3 py-2 rounded-lg bg-gray-100 dark:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-custom-blue text-sm dark:text-white">
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>
      <div className="flex justify-end gap-4 pt-4">
        <button type="button" onClick={onCancel} className="px-6 py-2 rounded-lg bg-gray-200 dark:bg-slate-600 text-custom-text-dark dark:text-white font-semibold text-sm">Cancel</button>
        <button type="submit" className="px-6 py-2 rounded-lg bg-custom-blue text-white font-semibold text-sm">Save</button>
      </div>
    </form>
  );
};

export default UserForm;
