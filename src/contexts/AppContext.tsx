import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { AppContextType } from '../types';

export const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activePage, setActivePage] = useState('Dashboard');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    // Check for saved theme in localStorage
    const savedTheme = localStorage.getItem('isDarkMode');
    return savedTheme ? JSON.parse(savedTheme) : false;
  });

  useEffect(() => {
    localStorage.setItem('isDarkMode', JSON.stringify(isDarkMode));
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);
  
  const login = () => setIsLoggedIn(true);
  const logout = () => {
    setIsLoggedIn(false);
    setActivePage('Dashboard'); // Reset to dashboard on logout
  };

  const toggleTheme = () => setIsDarkMode((prev: boolean) => !prev);

  const value: AppContextType = {
    isLoggedIn,
    login,
    logout,
    isDarkMode,
    toggleTheme,
    activePage,
    setActivePage,
    sidebarOpen,
    setSidebarOpen,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
