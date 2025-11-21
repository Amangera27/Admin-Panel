
import React, { useState } from 'react';
import { User, Bell, Palette, Lock, Upload } from 'lucide-react';

interface SettingsProps {
    isDarkMode: boolean;
    setIsDarkMode: (isDark: boolean) => void;
}

const Settings: React.FC<SettingsProps> = ({ isDarkMode, setIsDarkMode }) => {
    const [notifications, setNotifications] = useState({
        email: true,
        push: false,
        monthlyReports: true,
    });

    const handleNotificationChange = (key: keyof typeof notifications) => {
        setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <div className="space-y-8 max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-custom-text-dark dark:text-white">Settings</h1>

            {/* Profile Settings */}
            <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md">
                <h2 className="text-xl font-bold text-custom-text-dark dark:text-white mb-6 flex items-center gap-3"><User /> Profile Information</h2>
                <div className="flex items-center gap-6 mb-6">
                    <div className="relative">
                        <img src="https://i.pravatar.cc/80?u=john-doe" alt="User" className="h-20 w-20 rounded-full" />
                        <button className="absolute bottom-0 right-0 bg-custom-blue text-white p-1.5 rounded-full hover:bg-indigo-700 transition-colors">
                            <Upload size={14} />
                        </button>
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold text-custom-text-dark dark:text-slate-200">John Doe</h3>
                        <p className="text-sm text-custom-text-light dark:text-slate-400">UX Designer</p>
                    </div>
                </div>
                <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-custom-text-light dark:text-slate-400 mb-1">Full Name</label>
                        <input type="text" defaultValue="John Doe" className="w-full px-3 py-2 rounded-lg bg-gray-100 dark:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-custom-blue text-sm dark:text-white" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-custom-text-light dark:text-slate-400 mb-1">Email Address</label>
                        <input type="email" defaultValue="john.doe@example.com" className="w-full px-3 py-2 rounded-lg bg-gray-100 dark:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-custom-blue text-sm dark:text-white" />
                    </div>
                     <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-custom-text-light dark:text-slate-400 mb-1">Bio</label>
                        <textarea placeholder="Tell us about yourself..." rows={3} className="w-full px-3 py-2 rounded-lg bg-gray-100 dark:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-custom-blue text-sm dark:text-white resize-none"></textarea>
                    </div>
                </form>
            </div>
            
            {/* Notification Settings */}
            <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md">
                <h2 className="text-xl font-bold text-custom-text-dark dark:text-white mb-6 flex items-center gap-3"><Bell /> Notifications</h2>
                <div className="space-y-4">
                    {Object.entries({ email: 'Email Notifications', push: 'Push Notifications', monthlyReports: 'Monthly Reports' }).map(([key, label]) => (
                         <div key={key} className="flex justify-between items-center">
                            <span className="font-medium text-custom-text-dark dark:text-slate-200">{label}</span>
                            <button onClick={() => handleNotificationChange(key as keyof typeof notifications)} className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${notifications[key as keyof typeof notifications] ? 'bg-custom-blue' : 'bg-gray-300 dark:bg-slate-600'}`}>
                                <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${notifications[key as keyof typeof notifications] ? 'translate-x-6' : 'translate-x-1'}`}/>
                            </button>
                        </div>
                    ))}
                </div>
            </div>

             {/* Appearance Settings */}
            <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md">
                <h2 className="text-xl font-bold text-custom-text-dark dark:text-white mb-6 flex items-center gap-3"><Palette /> Appearance</h2>
                <div className="flex justify-between items-center">
                    <span className="font-medium text-custom-text-dark dark:text-slate-200">Dark Mode</span>
                    <button onClick={() => setIsDarkMode(!isDarkMode)} className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${isDarkMode ? 'bg-custom-blue' : 'bg-gray-300 dark:bg-slate-600'}`}>
                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${isDarkMode ? 'translate-x-6' : 'translate-x-1'}`}/>
                    </button>
                </div>
            </div>

            <div className="flex justify-end gap-4">
                <button className="px-6 py-2 rounded-lg bg-gray-200 dark:bg-slate-700 text-custom-text-dark dark:text-white font-semibold text-sm">Cancel</button>
                <button className="px-6 py-2 rounded-lg bg-custom-blue text-white font-semibold text-sm">Save Changes</button>
            </div>
        </div>
    );
};

export default Settings;
