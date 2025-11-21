import React, { useState, useMemo } from 'react';
import type { InboxEmail } from '../../types';
import { Search, Star, Archive, Trash2, ChevronLeft, MoreVertical, Paperclip, CornerUpRight, Mail } from 'lucide-react';
import { INBOX_EMAILS_DATA } from '../../data/mockData';

const Inbox: React.FC = () => {
  const [emails, setEmails] = useState<InboxEmail[]>(INBOX_EMAILS_DATA);
  const [selectedEmail, setSelectedEmail] = useState<InboxEmail | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredEmails = useMemo(() => 
    emails.filter(email => 
      email.sender.toLowerCase().includes(searchTerm.toLowerCase()) ||
      email.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      email.snippet.toLowerCase().includes(searchTerm.toLowerCase())
    ), [emails, searchTerm]);

  const handleSelectEmail = (email: InboxEmail) => {
    setSelectedEmail(email);
    // Mark as read
    setEmails(prevEmails => prevEmails.map(e => e.id === email.id ? { ...e, read: true } : e));
  }

  const handleDeleteEmail = (id: number) => {
    if (confirm('Are you sure you want to delete this email?')) {
        setEmails(emails.filter(e => e.id !== id));
        if (selectedEmail?.id === id) {
            setSelectedEmail(null);
        }
    }
  }

  return (
    <div className="flex h-[calc(100vh-120px)] bg-white dark:bg-slate-800 rounded-lg shadow-md overflow-hidden">
      {/* Email List */}
      <div className={`w-full md:w-1/3 border-r dark:border-slate-700 flex flex-col ${selectedEmail ? 'hidden md:flex' : 'flex'}`}>
        <div className="p-4 border-b dark:border-slate-700">
          <h2 className="text-xl font-bold text-custom-text-dark dark:text-white">Inbox ({emails.filter(e => !e.read).length})</h2>
          <div className="relative mt-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input type="text" placeholder="Search mail..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-2 rounded-lg bg-gray-100 dark:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-custom-blue text-sm dark:text-white" />
          </div>
        </div>
        <div className="overflow-y-auto flex-grow">
          {filteredEmails.map(email => (
            <div
              key={email.id}
              onClick={() => handleSelectEmail(email)}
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
                    <button onClick={() => handleDeleteEmail(selectedEmail.id)} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-700 text-gray-500 dark:text-gray-400"><Trash2 size={18} /></button>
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
                        <button onClick={() => alert('Reply sent!')} className="px-4 py-2 bg-custom-blue text-white rounded-lg font-semibold text-sm flex items-center gap-2">Send <CornerUpRight size={16} /></button>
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
