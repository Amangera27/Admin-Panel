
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
    sender: string;
    text: string;
    timestamp: string;
    isUser: boolean;
}

export interface ChatContact {
    id: number;
    name: string;
    avatar: string;
    lastMessage: string;
    timestamp: string;
    online: boolean;
}

export interface User {
    id: number;
    name: string;
    avatar: string;
    email: string;
    role: 'Admin' | 'Editor' | 'Member';
    status: 'Active' | 'Inactive';
}
