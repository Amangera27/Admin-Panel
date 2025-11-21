import { StatCardData, UserStatus, TrafficChannel, ActivePage, GrowthChartData, InboxEmail, ChatContact, User, SettingsData } from '../types';

export const STAT_CARDS_DATA: StatCardData[] = [
  { title: 'Avg. Impressions', value: '3,846', percentage: 28.36, isPositive: true, chartData: [ { name: 'A', value: 20 }, { name: 'B', value: 35 }, { name: 'C', value: 30 }, { name: 'D', value: 50 }, { name: 'E', value: 45 }, { name: 'F', value: 60 }] },
  { title: 'Avg. Engagement Rate', value: '86.5%', percentage: 13.30, isPositive: false, chartData: [ { name: 'A', value: 40 }, { name: 'B', value: 30 }, { name: 'C', value: 50 }, { name: 'D', value: 35 }, { name: 'E', value: 60 }, { name: 'F', value: 40 }] },
  { title: 'Avg. Reach', value: '12,874', percentage: 13.89, isPositive: true, chartData: [ { name: 'A', value: 20 }, { name: 'B', value: 40 }, { name: 'C', value: 25 }, { name: 'D', value: 55 }, { name: 'E', value: 40 }, { name: 'F', value: 65 }] },
  { title: 'Site Visitors', value: '7,354', percentage: 10.38, isPositive: true, chartData: [ { name: 'A', value: 20 }, { name: 'B', value: 30 }, { name: 'C', value: 25 }, { name: 'D', value: 45 }, { name: 'E', value: 30 }, { name: 'F', value: 60 }] },
  { title: 'Page Views', value: '24,354', percentage: 2.38, isPositive: false, chartData: [ { name: 'A', value: 50 }, { name: 'B', value: 40 }, { name: 'C', value: 60 }, { name: 'D', value: 55 }, { name: 'E', value: 70 }, { name: 'F', value: 50 }] },
];

export const AUDIENCE_GROWTH_DATA: GrowthChartData[] = [
  { name: 'Jan', current: 400, previous: 240 }, { name: 'Feb', current: 300, previous: 139 }, { name: 'Mar', current: 50, previous: 480 }, { name: 'Apr', current: 278, previous: 390 }, { name: 'May', current: 189, previous: 480 }, { name: 'Jun', current: 239, previous: 380 }, { name: 'Jul', current: 349, previous: 430 }, { name: 'Aug', current: 450, previous: 350 }, { name: 'Sep', current: 560, previous: 410 }, { name: 'Oct', current: 320, previous: 200 }, { name: 'Nov', current: 250, previous: 280 }, { name: 'Dec', current: 310, previous: 350 },
];

export const IMPRESSIONS_DATA = [
  { name: 'Jan', impressions: 2400 }, { name: 'Feb', impressions: 1398 }, { name: 'Mar', impressions: 9800 }, { name: 'Apr', impressions: 3908 }, { name: 'May', impressions: 4800 }, { name: 'Jun', impressions: 3800 }, { name: 'Jul', impressions: 4300 }, { name: 'Aug', impressions: 2400 }, { name: 'Sep', impressions: 3300 }, { name: 'Oct', impressions: 5300 }, { name: 'Nov', impressions: 8300 }, { name: 'Dec', impressions: 4300 },
];

export const USER_STATUS_DATA: UserStatus[] = [
  { name: 'Ronnie Abs', avatar: 'https://picsum.photos/id/1011/40/40', progress: 100, color: 'bg-blue-500' }, { name: 'Alisha Cooper', avatar: 'https://picsum.photos/id/1012/40/40', progress: 40, color: 'bg-red-500' }, { name: 'Jennifer Lawre', avatar: 'https://picsum.photos/id/1013/40/40', progress: 68, color: 'bg-green-500' }, { name: 'David Fox', avatar: 'https://picsum.photos/id/1014/40/40', progress: 15, color: 'bg-purple-500' }, { name: 'Julekha Begum', avatar: 'https://picsum.photos/id/1015/40/40', progress: 66, color: 'bg-orange-500' },
];

export const TRAFFIC_CHANNELS_DATA: TrafficChannel[] = [
  { name: 'Referral', value: 40, color: '#6366F1' }, { name: 'Email', value: 17, color: '#10B981' }, { name: 'Direct', value: 4, color: '#EF4444' }, { name: 'Social', value: 33, color: '#3B82F6' }, { name: 'Others', value: 47, color: '#F59E0B' },
];

export const TOP_ACTIVE_PAGES_DATA: ActivePage[] = [
  { name: 'Medium.com', icon: 'M', session: '4 Mins', browseRate: '2.46%' }, { name: 'Services.xyz', icon: 'S', session: '2 Mins', browseRate: '0.46%' }, { name: 'Dribbble.com', icon: 'D', session: '1 Mins', browseRate: '2.22%' }, { name: 'Behance.net', icon: 'B', session: '3 Mins', browseRate: '4.06%' }, { name: 'secondary.com', icon: 'S', session: '1 Mins', browseRate: '1.16%' },
];

export const INBOX_EMAILS_DATA: InboxEmail[] = [
  { id: 1, sender: 'Alisha Cooper', avatar: 'https://i.pravatar.cc/40?u=alisha', subject: 'Project Update: Q3 Milestones', snippet: 'Hey team, just wanted to share the latest updates on our Q3 milestones. We are on track...', body: '<h3>Project Update: Q3 Milestones</h3><p>Hey team,</p><p>Just wanted to share the latest updates on our Q3 milestones. We are on track to meet all our key objectives. Please review the attached document for detailed progress.</p><p>Thanks,<br/>Alisha</p>', timestamp: '10:30 AM', read: false },
  { id: 2, sender: 'John Doe', avatar: 'https://i.pravatar.cc/40?u=john-doe', subject: 'Re: Design Mockups', snippet: 'Here are the latest mockups for the new landing page. Let me know your thoughts.', body: '<h3>Re: Design Mockups</h3><p>Hi,</p><p>Here are the latest mockups for the new landing page. Let me know your thoughts.</p><p>Best,<br/>John</p>', timestamp: '9:15 AM', read: false },
  { id: 3, sender: 'Jennifer Lawre', avatar: 'https://i.pravatar.cc/40?u=jennifer', subject: 'Weekly Newsletter', snippet: 'Your weekly dose of industry news and insights. This week we cover AI trends...', body: '<h3>Weekly Newsletter</h3><p>Your weekly dose of industry news and insights. This week we cover AI trends, market shifts, and more.</p>', timestamp: 'Yesterday', read: true },
  { id: 4, sender: 'David Fox', avatar: 'https://i.pravatar.cc/40?u=david', subject: 'Invoice #INV-2023-004', snippet: 'Please find attached the invoice for your recent subscription. Thank you for your business.', body: '<h3>Invoice #INV-2023-004</h3><p>Hi,</p><p>Please find attached the invoice for your recent subscription. Thank you for your business.</p><p>Regards,<br/>David</p>', timestamp: 'Yesterday', read: true },
  { id: 5, sender: 'Julekha Begum', avatar: 'https://i.pravatar.cc/40?u=julekha', subject: 'Lunch tomorrow?', snippet: 'Hey, are you free for lunch tomorrow? Thinking about trying that new Italian place.', body: '<h3>Lunch tomorrow?</h3><p>Hey, are you free for lunch tomorrow? Thinking about trying that new Italian place.</p>', timestamp: '2 days ago', read: true },
];

export const CHAT_CONTACTS_DATA: ChatContact[] = [
  { id: 1, name: 'Ronnie Abs', avatar: 'https://i.pravatar.cc/40?u=ronnie', lastMessage: 'Sure, I will get back to you.', timestamp: '15m', online: true, messages: [
    { id: 1, sender: 'contact', text: "Hey, how's the project going?", timestamp: "10:00 AM" },
    { id: 2, sender: 'user', text: "It's going well! We're on track to meet the deadline.", timestamp: "10:01 AM" },
    { id: 3, sender: 'contact', text: "Great to hear. Do you have the latest report?", timestamp: "10:02 AM" },
    { id: 4, sender: 'user', text: "Yes, I'm sending it over right now.", timestamp: "10:03 AM" },
    { id: 5, sender: 'contact', text: 'Sure, I will get back to you.', timestamp: "10:05 AM" },
  ]},
  { id: 2, name: 'Alisha Cooper', avatar: 'https://i.pravatar.cc/40?u=alisha', lastMessage: 'Can we reschedule the meeting?', timestamp: '1h', online: false, messages: [
    { id: 1, sender: 'contact', text: 'Can we reschedule the meeting?', timestamp: 'Yesterday' }
  ]},
  { id: 3, name: 'David Fox', avatar: 'https://i.pravatar.cc/40?u=david', lastMessage: 'Thanks for the documents!', timestamp: '3h', online: true, messages: [
     { id: 1, sender: 'user', text: "Here are the documents you requested.", timestamp: "3h ago" },
     { id: 2, sender: 'contact', text: "Thanks for the documents!", timestamp: "3h ago" }
  ]},
];

export const USERS_DATA: User[] = [
  { id: 1, name: 'John Doe', avatar: 'https://i.pravatar.cc/40?u=john-doe', email: 'john.doe@example.com', role: 'Admin', status: 'Active' },
  { id: 2, name: 'Jane Smith', avatar: 'https://i.pravatar.cc/40?u=jane-smith', email: 'jane.smith@example.com', role: 'Editor', status: 'Active' },
  { id: 3, name: 'Ronnie Abs', avatar: 'https://i.pravatar.cc/40?u=ronnie', email: 'ronnie.abs@example.com', role: 'Member', status: 'Inactive' },
  { id: 4, name: 'Alisha Cooper', avatar: 'https://i.pravatar.cc/40?u=alisha', email: 'alisha.cooper@example.com', role: 'Editor', status: 'Active' },
  { id: 5, name: 'David Fox', avatar: 'https://i.pravatar.cc/40?u=david', email: 'david.fox@example.com', role: 'Member', status: 'Active' },
];

export const INITIAL_SETTINGS: SettingsData = {
    fullName: 'John Doe',
    email: 'john.doe@example.com',
    bio: 'UX Designer specializing in data-driven design and user-centered interfaces.',
    notifications: {
        email: true,
        push: false,
        monthlyReports: true,
    },
};
