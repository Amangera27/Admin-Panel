import React, { useState } from 'react';
import type { ChatContact, ChatMessage } from '../../types';
// FIX: Imported the `MessageCircle` icon from `lucide-react` as it was used but not imported.
import { Search, Phone, Video, MoreVertical, Paperclip, Send, MessageCircle } from 'lucide-react';

const contacts: ChatContact[] = [
  { id: 1, name: 'Ronnie Abs', avatar: 'https://i.pravatar.cc/40?u=ronnie', lastMessage: 'Sure, I will get back to you.', timestamp: '15m', online: true },
  { id: 2, name: 'Alisha Cooper', avatar: 'https://i.pravatar.cc/40?u=alisha', lastMessage: 'Can we reschedule the meeting?', timestamp: '1h', online: false },
  { id: 3, name: 'David Fox', avatar: 'https://i.pravatar.cc/40?u=david', lastMessage: 'Thanks for the documents!', timestamp: '3h', online: true },
];

const messages: ChatMessage[] = [
    { id: 1, sender: 'Ronnie Abs', text: "Hey, how's the project going?", timestamp: "10:00 AM", isUser: false },
    { id: 2, sender: 'Me', text: "It's going well! We're on track to meet the deadline.", timestamp: "10:01 AM", isUser: true },
    { id: 3, sender: 'Ronnie Abs', text: "Great to hear. Do you have the latest report?", timestamp: "10:02 AM", isUser: false },
    { id: 4, sender: 'Me', text: "Yes, I'm sending it over right now.", timestamp: "10:03 AM", isUser: true },
    { id: 5, sender: 'Ronnie Abs', text: 'Sure, I will get back to you.', timestamp: "10:05 AM", isUser: false },
];

const Chat: React.FC = () => {
    const [activeContact, setActiveContact] = useState<ChatContact | null>(contacts[0]);

    return (
        <div className="flex h-[calc(100vh-120px)] bg-white dark:bg-slate-800 rounded-lg shadow-md overflow-hidden">
            {/* Contact List */}
            <div className={`w-full md:w-1/3 border-r dark:border-slate-700 flex flex-col ${activeContact ? 'hidden md:flex' : 'flex'}`}>
                <div className="p-4 border-b dark:border-slate-700">
                    <h2 className="text-xl font-bold text-custom-text-dark dark:text-white">Chats</h2>
                    <div className="relative mt-4">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input type="text" placeholder="Search contacts..." className="w-full pl-10 pr-4 py-2 rounded-lg bg-gray-100 dark:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-custom-blue text-sm dark:text-white" />
                    </div>
                </div>
                <div className="overflow-y-auto flex-grow">
                    {contacts.map(contact => (
                        <div key={contact.id} onClick={() => setActiveContact(contact)} className={`p-4 flex items-center cursor-pointer border-b dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-700/50 ${activeContact?.id === contact.id ? 'bg-custom-blue-light dark:bg-slate-700' : ''}`}>
                            <div className="relative">
                                <img src={contact.avatar} alt={contact.name} className="w-12 h-12 rounded-full" />
                                {contact.online && <span className="absolute bottom-0 right-0 block h-3 w-3 rounded-full bg-green-500 border-2 border-white dark:border-slate-800"></span>}
                            </div>
                            <div className="ml-4 flex-grow">
                                <div className="flex justify-between items-center">
                                    <p className="font-semibold text-custom-text-dark dark:text-white">{contact.name}</p>
                                    <p className="text-xs text-custom-text-light dark:text-slate-400">{contact.timestamp}</p>
                                </div>
                                <p className="text-sm text-custom-text-light dark:text-slate-400 truncate">{contact.lastMessage}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Chat Window */}
            <div className={`w-full md:w-2/3 flex-col ${activeContact ? 'flex' : 'hidden md:flex'}`}>
                {activeContact ? (
                    <>
                        <div className="p-4 border-b dark:border-slate-700 flex justify-between items-center">
                            <div className="flex items-center">
                                <img src={activeContact.avatar} alt={activeContact.name} className="w-10 h-10 rounded-full mr-3" />
                                <div>
                                    <p className="font-semibold text-custom-text-dark dark:text-white">{activeContact.name}</p>
                                    <p className="text-xs text-green-500">{activeContact.online ? 'Online' : 'Offline'}</p>
                                </div>
                            </div>
                            <div className="flex space-x-2 text-gray-500 dark:text-gray-400">
                                <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-700"><Phone size={18} /></button>
                                <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-700"><Video size={18} /></button>
                                <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-700"><MoreVertical size={18} /></button>
                            </div>
                        </div>
                        <div className="flex-grow p-6 overflow-y-auto bg-gray-50 dark:bg-slate-800/50">
                            <div className="space-y-4">
                                {messages.map(message => (
                                    <div key={message.id} className={`flex items-end gap-3 ${message.isUser ? 'justify-end' : 'justify-start'}`}>
                                        {!message.isUser && <img src={activeContact.avatar} alt={message.sender} className="w-8 h-8 rounded-full" />}
                                        <div className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl ${message.isUser ? 'bg-custom-blue text-white rounded-br-none' : 'bg-white dark:bg-slate-700 dark:text-slate-200 rounded-bl-none'}`}>
                                            <p className="text-sm">{message.text}</p>
                                            <p className={`text-xs mt-1 ${message.isUser ? 'text-blue-200' : 'text-custom-text-light dark:text-slate-400'} text-right`}>{message.timestamp}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="p-4 border-t dark:border-slate-700">
                            <div className="relative">
                                <input type="text" placeholder="Type a message..." className="w-full pl-12 pr-20 py-3 rounded-full bg-gray-100 dark:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-custom-blue text-sm dark:text-white" />
                                <button className="absolute left-3 top-1/2 -translate-y-1/2 p-2 text-gray-500 dark:text-gray-400 hover:text-custom-blue"><Paperclip size={20} /></button>
                                <button className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-custom-blue text-white rounded-full hover:bg-indigo-700 transition-colors">
                                    <Send size={20} />
                                </button>
                            </div>
                        </div>
                    </>
                ) : (
                    <div className="flex-grow flex items-center justify-center text-center text-custom-text-light dark:text-slate-400">
                        <div>
                            <MessageCircle size={48} className="mx-auto mb-4" />
                            <p>Select a contact to start chatting</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Chat;