import React from 'react';
import { Search, Bell, Mail, Menu, User, Settings, LogOut } from 'lucide-react';
import { useAppContext } from '../../hooks/useAppContext';
import Dropdown from '../ui/Dropdown';

const Header: React.FC = () => {
  const { sidebarOpen, setSidebarOpen, logout, setActivePage } = useAppContext();

  const userDropdownItems = [
    { label: 'My Profile', icon: <User size={16} />, onClick: () => alert('Profile Clicked') },
    { label: 'Settings', icon: <Settings size={16} />, onClick: () => setActivePage('Settings') },
    { label: 'Log Out', icon: <LogOut size={16} />, onClick: logout }
  ];

  return (
    <header className="sticky top-0 z-40 flex w-full bg-white dark:bg-slate-800 dark:border-b dark:border-slate-700 shadow-sm">
      <div className="flex flex-grow items-center justify-between py-4 px-4 md:px-6 2xl:px-11">
        <div className="flex items-center gap-2 sm:gap-4 lg:hidden">
          <button
            className="z-50 block rounded-lg border border-gray-200 dark:border-slate-600 bg-white dark:bg-slate-700 p-1.5 shadow-sm lg:hidden text-gray-600 dark:text-gray-300"
            onClick={(e) => {
              e.stopPropagation();
              setSidebarOpen(!sidebarOpen);
            }}
            aria-label="Toggle Menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>

        <div className="hidden sm:block">
          <form action="#" method="POST" onSubmit={(e) => e.preventDefault()}>
            <div className="relative">
              <button type="submit" className="absolute top-1/2 left-0 -translate-y-1/2">
                <Search className="h-4 w-4 text-gray-400 ml-4" />
              </button>
              <input
                type="text"
                placeholder="Search..."
                className="w-full bg-transparent pr-4 pl-12 text-black dark:text-white focus:outline-none xl:w-125"
              />
            </div>
          </form>
        </div>

        <div className="flex items-center gap-3 2xsm:gap-7">
          <ul className="flex items-center gap-2 2xsm:gap-4">
            <li className="relative">
              <button
                className="relative flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 dark:border-slate-600 bg-gray-50 dark:bg-slate-700 hover:text-custom-blue dark:hover:text-white text-gray-600 dark:text-gray-300 cursor-pointer" 
                onClick={() => alert('Notifications clicked!')}
                aria-label="Notifications"
              >
                <Bell className="h-4 w-4" />
                <span className="absolute -top-0.5 right-0 z-1 h-2 w-2 rounded-full bg-red-500">
                  <span className="absolute -z-1 inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-75"></span>
                </span>
              </button>
            </li>
            <li className="relative">
              <button
                className="relative flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 dark:border-slate-600 bg-gray-50 dark:bg-slate-700 hover:text-custom-blue dark:hover:text-white text-gray-600 dark:text-gray-300 cursor-pointer" 
                onClick={() => setActivePage('Inbox')}
                aria-label="Inbox"
              >
                <Mail className="h-4 w-4" />
                <span className="absolute -top-0.5 right-0 z-1 h-2 w-2 rounded-full bg-custom-blue"></span>
              </button>
            </li>
          </ul>

          <Dropdown
            align="right"
            trigger={
              <button className="flex items-center gap-4 cursor-pointer">
                <span className="hidden text-right lg:block">
                  <span className="block text-sm font-medium text-black dark:text-white">
                    John Doe
                  </span>
                  <span className="block text-xs text-custom-text-light dark:text-slate-400">UX Designer</span>
                </span>
                <img
                  src="https://i.pravatar.cc/40?u=john-doe"
                  alt="User"
                  className="h-10 w-10 rounded-full"
                />
              </button>
            }
            items={userDropdownItems}
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
