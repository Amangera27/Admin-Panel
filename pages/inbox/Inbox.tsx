import React, { useState } from 'react';
import type { InboxEmail } from '../../types';
// FIX: Imported the `Mail` icon from `lucide-react` as it was used but not imported.
import { Search, Star, Archive, Trash2, ChevronLeft, MoreVertical, Paperclip, CornerUpRight, Mail } from 'lucide-react';

const emails: InboxEmail[] = [
  { id: 1, sender: 'Alisha Cooper', avatar: 'https://i.pravatar.cc/40?u=alisha', subject: 'Project Update: Q3 Milestones', snippet: 'Hey team, just wanted to share the latest updates on our Q3 milestones. We are on track...', body: '<h3>Project Update: Q3 Milestones</h3><p>Hey team,</p><p>Just wanted to share the latest updates on our Q3 milestones. We are on track to meet all our key objectives. Please review the attached document for detailed progress.</p><p>Thanks,<br/>Alisha</p>', timestamp: '10:30 AM', read: false },
  { id: 2, sender: 'John Doe', avatar: 'https://i.pravatar.cc/40?u=john-doe', subject: 'Re: Design Mockups', snippet: 'Here are the latest mockups for the new landing page. Let me know your thoughts.', body: '<h3>Re: Design Mockups</h3><p>Hi,</p><p>Here are the latest mockups for the new landing page. Let me know your thoughts.</p><p>Best,<br/>John</p>', timestamp: '9:15 AM', read: false },
  { id: 3, sender: 'Jennifer Lawre', avatar: 'https://i.pravatar.cc/40?u=jennifer', subject: 'Weekly Newsletter', snippet: 'Your weekly dose of industry news and insights. This week we cover AI trends...', body: '<h3>Weekly Newsletter</h3><p>Your weekly dose of industry news and insights. This week we cover AI trends, market shifts, and more.</p>', timestamp: 'Yesterday', read: true },
  { id: 4, sender: 'David Fox', avatar: 'https://i.pravatar.cc/40?u=david', subject: 'Invoice #INV-2023-004', snippet: 'Please find attached the invoice for your recent subscription. Thank you for your business.', body: '<h3>Invoice #INV-2023-004</h3><p>Hi,</p><p>Please find attached the invoice for your recent subscription. Thank you for your business.</p><p>Regards,<br/>David</p>', timestamp: 'Yesterday', read: true },
  { id: 5, sender: 'Julekha Begum', avatar: 'https://i.pravatar.cc/40?u=julekha', subject: 'Lunch tomorrow?', snippet: 'Hey, are you free for lunch tomorrow? Thinking about trying that new Italian place.', body: '<h3>Lunch tomorrow?</h3><p>Hey, are you free for lunch tomorrow? Thinking about trying that new Italian place.</p>', timestamp: '2 days ago', read: true },
];

const Inbox: React.FC = () => {
  const [selectedEmail, setSelectedEmail] = useState<InboxEmail | null>(emails[0]);

  return (
    <div className="flex h-[calc(100vh-120px)] bg-white dark:bg-slate-800 rounded-lg shadow-md overflow-hidden">
      {/* Email List */}
      <div className={`w-full md:w-1/3 border-r dark:border-slate-700 flex flex-col ${selectedEmail ? 'hidden md:flex' : 'flex'}`}>
        <div className="p-4 border-b dark:border-slate-700">
          <h2 className="text-xl font-bold text-custom-text-dark dark:text-white">Inbox ({emails.filter(e => !e.read).length})</h2>
          <div className="relative mt-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input type="text" placeholder="Search mail..." className="w-full pl-10 pr-4 py-2 rounded-lg bg-gray-100 dark:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-custom-blue text-sm dark:text-white" />
          </div>
        </div>
        <div className="overflow-y-auto flex-grow">
          {emails.map(email => (
            <div
              key={email.id}
              onClick={() => setSelectedEmail(email)}
              className={`p-4 cursor-pointer border-b dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-700/50 ${selectedEmail?.id === email.id ? 'bg-custom-blue-light dark:bg-slate-700' : ''}`}
            >
              <div className="flex justify-between items-center">
                <div className="flex items-center">
                   <img src={email.avatar} alt={email.sender} className="w-10 h-10 rounded-full mr-3" />
                   <div>
                        <p className={`font-semibold text-custom-text-dark dark:text-white ${!email.read ? 'font-bold' : ''}`}>{email.sender}</p>
                        <p className={`text-sm text-custom-text-dark dark:text-slate-300 truncate w-48 ${!email.read ? 'font-bold' : ''}`}>{email.subject}</p>
                   </div>
                </div>
                {!email.read && <div className="w-2.5 h-2.5 bg-custom-blue rounded-full"></div>}
              </div>
              <p className="text-xs text-custom-text-light dark:text-slate-400 mt-1 truncate">{email.snippet}</p>
              <p className="text-xs text-right text-custom-text-light dark:text-slate-500">{email.timestamp}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Email Content */}
      <div className={`w-full md:w-2/3 flex flex-col ${selectedEmail ? 'flex' : 'hidden md:flex'}`}>
        {selectedEmail ? (
          <>
            <div className="p-4 border-b dark:border-slate-700 flex justify-between items-center">
              <div className="flex items-center">
                 <button onClick={() => setSelectedEmail(null)} className="md:hidden mr-4 text-gray-500 dark:text-gray-400">
                    <ChevronLeft size={20} />
                </button>
                <div className="flex space-x-2">
                    <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-700 text-gray-500 dark:text-gray-400"><Star size={18} /></button>
                    <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-700 text-gray-500 dark:text-gray-400"><Archive size={18} /></button>
                    <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-700 text-gray-500 dark:text-gray-400"><Trash2 size={18} /></button>
                </div>
              </div>
               <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-700 text-gray-500 dark:text-gray-400"><MoreVertical size={18} /></button>
            </div>

            <div className="p-6 overflow-y-auto flex-grow">
              <h1 className="text-2xl font-bold text-custom-text-dark dark:text-white mb-2">{selectedEmail.subject}</h1>
              <div className="flex items-center mb-6">
                <img src={selectedEmail.avatar} alt={selectedEmail.sender} className="w-12 h-12 rounded-full mr-4" />
                <div>
                  <p className="font-semibold text-custom-text-dark dark:text-white">{selectedEmail.sender}</p>
                  <p className="text-sm text-custom-text-light dark:text-slate-400">to me &middot; {selectedEmail.timestamp}</p>
                </div>
              </div>
              <div className="prose dark:prose-invert max-w-none text-custom-text-dark dark:text-slate-300" dangerouslySetInnerHTML={{ __html: selectedEmail.body }}></div>
            </div>

             <div className="p-4 border-t dark:border-slate-700">
                <div className="border rounded-lg dark:border-slate-600 p-2">
                    <textarea placeholder={`Reply to ${selectedEmail.sender}...`} className="w-full h-20 p-2 bg-transparent focus:outline-none dark:text-white resize-none"></textarea>
                    <div className="flex justify-between items-center mt-2">
                        <div className="flex space-x-2">
                            <button className="p-2 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-full"><Paperclip size={18} /></button>
                        </div>
                        <button className="px-4 py-2 bg-custom-blue text-white rounded-lg font-semibold text-sm flex items-center gap-2">Send <CornerUpRight size={16} /></button>
                    </div>
                </div>
            </div>
          </>
        ) : (
          <div className="flex-grow flex items-center justify-center text-center text-custom-text-light dark:text-slate-400">
            <div>
              <Mail size={48} className="mx-auto mb-4" />
              <p>Select an email to read</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Inbox;