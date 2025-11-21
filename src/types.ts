export interface StatCardData {
  title: string;
  value: string;
  percentage: number;
  isPositive: boolean;
  chartData: { name: string; value: number }[];
}

export interface UserStatus {
  name: string;
  avatar: string;
  progress: number;
  color: string;
}

export interface TrafficChannel {
  name: string;
  value: number;
  color: string;
}

export interface ActivePage {
  name: string;
  icon: string;
  session: string;
  browseRate: string;
}

export interface GrowthChartData {
  name: string;
  current: number;
  previous: number;
}

export interface InboxEmail {
    id: number;
    sender: string;
    avatar: string;
    subject: string;
    snippet: string;
    body: string;
    timestamp: string;
    read: boolean;
}

export interface ChatMessage {
    id: number;
    sender: 'user' | 'contact';
    text: string;
    timestamp: string;
}

export interface ChatContact {
    id: number;
    name: string;
    avatar: string;
    lastMessage: string;
    timestamp: string;
    online: boolean;
    messages: ChatMessage[];
}

export type UserRole = 'Admin' | 'Editor' | 'Member';
export type UserStatusType = 'Active' | 'Inactive';

export interface User {
    id: number;
    name: string;
    avatar: string;
    email: string;
    role: UserRole;
    status: UserStatusType;
}

export interface SettingsData {
    fullName: string;
    email: string;
    bio: string;
    notifications: {
        email: boolean;
        push: boolean;
        monthlyReports: boolean;
    };
}

// Context Types
export interface AppContextType {
    isLoggedIn: boolean;
    login: () => void;
    logout: () => void;
    isDarkMode: boolean;
    toggleTheme: () => void;
    activePage: string;
    setActivePage: (page: string) => void;
    sidebarOpen: boolean;
    setSidebarOpen: (open: boolean) => void;
}
