
import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  BarChart3,
  Mail,
  ListChecks,
  MessageCircle,
  Users,
  Settings,
  LogOut,
  ChevronDown,
  ChevronRight
} from 'lucide-react';

interface SidebarProps {
  sidebarOpen: boolean;
  setSidebarOpen: (arg: boolean) => void;
  activePage: string;
  setActivePage: (page: string) => void;
  onLogout: () => void;
}

const menuItems = [
    { title: 'Dashboard', icon: <LayoutDashboard size={20} />, hasSubmenu: false },
    {
      title: 'Analytics',
      icon: <BarChart3 size={20} />,
      hasSubmenu: true,
      submenus: ['Sales', 'Traffic', 'Engagement']
    },
    { title: 'Inbox', icon: <Mail size={20} />, hasSubmenu: false },
    { title: 'Tasks', icon: <ListChecks size={20} />, hasSubmenu: false },
    { title: 'Chat', icon: <MessageCircle size={20} />, hasSubmenu: false },
    { title: 'Users', icon: <Users size={20} />, hasSubmenu: false },
];

const Sidebar: React.FC<SidebarProps> = ({ sidebarOpen, setSidebarOpen, activePage, setActivePage, onLogout }) => {
  const [openSubmenus, setOpenSubmenus] = useState<Record<string, boolean>>({});

  useEffect(() => {
    // Open submenu if one of its items is active
    const activeParent = menuItems.find(item => item.hasSubmenu && item.submenus && item.submenus.includes(activePage));
    if (activeParent) {
      setOpenSubmenus(prev => ({ ...prev, [activeParent.title]: true }));
    }
  }, [activePage]);

  const handleMenuClick = (e: React.MouseEvent<HTMLAnchorElement>, title: string, hasSubmenu: boolean) => {
    e.preventDefault();
    setActivePage(title);
    if (hasSubmenu) {
      setOpenSubmenus(prev => ({ ...prev, [title]: !prev[title] }));
    } else {
        if (window.innerWidth < 1024) {
            setSidebarOpen(false);
        }
    }
  };

  const handleSubmenuClick = (e: React.MouseEvent<HTMLAnchorElement>, submenu: string) => {
    e.preventDefault();
    setActivePage(submenu);
     if (window.innerWidth < 1024) {
        setSidebarOpen(false);
    }
  }

  const handleLogout = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if(confirm('Are you sure you want to log out?')) {
        onLogout();
    }
  }

  const handleSettingsClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setActivePage('Settings');
     if (window.innerWidth < 1024) {
        setSidebarOpen(false);
    }
  }

  const getParentTitle = (page: string) => {
    const parent = menuItems.find(item => item.hasSubmenu && item.submenus && item.submenus.includes(page));
    return parent ? parent.title : '';
  };

  return (
    <aside
      className={`absolute left-0 top-0 z-50 flex h-screen w-72 flex-col overflow-y-hidden bg-white dark:bg-slate-800 dark:border-r dark:border-slate-700 shadow-xl duration-300 ease-linear lg:static lg:translate-x-0 ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      <div className="flex items-center justify-between gap-2 px-6 py-5.5 lg:py-6.5">
        <a href="#" className="flex items-center gap-2" onClick={(e) => handleMenuClick(e, 'Dashboard', false)}>
            <div className="w-10 h-10 bg-custom-blue rounded-full flex items-center justify-center">
                 <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
            </div>
            <span className="text-2xl font-bold text-custom-text-dark dark:text-white">Analytics</span>
        </a>

        <button
          className="block lg:hidden text-custom-text-dark dark:text-white"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          aria-label="Toggle Sidebar"
        >
         <svg className="fill-current" width="20" height="18" viewBox="0 0 20 18" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M19 8.175H2.98748L9.36248 1.6875C9.69998 1.35 9.69998 0.825 9.36248 0.4875C9.02498 0.15 8.49998 0.15 8.16248 0.4875L0.399976 8.3625C0.0624756 8.7 0.0624756 9.225 0.399976 9.5625L8.16248 17.4375C8.31248 17.5875 8.53748 17.7 8.76248 17.7C8.98748 17.7 9.17498 17.625 9.36248 17.475C9.69998 17.1375 9.69998 16.6125 9.36248 16.275L3.02498 9.8625H19C19.45 9.8625 19.825 9.4875 19.825 9.0375C19.825 8.55 19.45 8.175 19 8.175Z" fill=""></path>
          </svg>
        </button>
      </div>

      <div className="no-scrollbar flex flex-col overflow-y-auto duration-300 ease-linear">
        <nav className="mt-5 py-4 px-4 lg:mt-9 lg:px-6">
          <div>
            <h3 className="mb-4 ml-4 text-sm font-semibold text-custom-text-light dark:text-slate-400">
              MENU
            </h3>
            <ul className="mb-6 flex flex-col gap-1.5">
              {menuItems.map(item => (
                <li key={item.title}>
                  <a
                    href="#"
                    onClick={(e) => handleMenuClick(e, item.title, item.hasSubmenu)}
                    className={`group relative flex items-center gap-2.5 rounded-md py-2 px-4 font-medium text-custom-text-light dark:text-slate-300 transition-colors duration-300 ease-in-out hover:bg-custom-blue-light hover:text-custom-blue dark:hover:bg-slate-700 dark:hover:text-white ${
                      (activePage === item.title || getParentTitle(activePage) === item.title) && 'bg-custom-blue-light text-custom-blue dark:bg-slate-700 dark:text-white'
                    }`}
                  >
                    {item.icon}
                    {item.title}
                    {item.hasSubmenu && (openSubmenus[item.title] ? <ChevronDown size={16} className="absolute right-4"/> : <ChevronRight size={16} className="absolute right-4"/>)}
                  </a>
                  {item.hasSubmenu && openSubmenus[item.title] && (
                    <ul className="mt-2 flex flex-col gap-2.5 pl-9">
                      {item.submenus && item.submenus.map(submenu => (
                        <li key={submenu}>
                            <a href="#" onClick={(e) => handleSubmenuClick(e, submenu)} className={`text-sm font-medium text-custom-text-light dark:text-slate-400 hover:text-custom-blue dark:hover:text-white ${activePage === submenu && 'text-custom-blue dark:text-white font-semibold'}`}>
                                {submenu}
                            </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="mb-4 ml-4 text-sm font-semibold text-custom-text-light dark:text-slate-400">
              OTHERS
            </h3>
            <ul className="mb-6 flex flex-col gap-1.5">
               <li>
                <a href="#" onClick={handleSettingsClick} className={`group relative flex items-center gap-2.5 rounded-md py-2 px-4 font-medium text-custom-text-light dark:text-slate-300 transition-colors duration-300 ease-in-out hover:bg-custom-blue-light hover:text-custom-blue dark:hover:bg-slate-700 dark:hover:text-white ${activePage === 'Settings' && 'bg-custom-blue-light text-custom-blue dark:bg-slate-700 dark:text-white'}`}>
                  <Settings size={20} /> Settings
                </a>
               </li>
               <li>
                <a href="#" onClick={handleLogout} className="group relative flex items-center gap-2.5 rounded-md py-2 px-4 font-medium text-custom-text-light dark:text-slate-300 transition-colors duration-300 ease-in-out hover:bg-custom-blue-light hover:text-custom-blue dark:hover:bg-slate-700 dark:hover:text-white">
                   <LogOut size={20} /> Log Out
                </a>
               </li>
            </ul>
          </div>
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;
