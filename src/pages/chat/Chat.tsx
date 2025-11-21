import React, { useState, useMemo } from 'react';
import type { ChatContact, ChatMessage } from '../../types';
import { Search, Phone, Video, MoreVertical, Paperclip, Send, MessageCircle } from 'lucide-react';
import { CHAT_CONTACTS_DATA } from '../../data/mockData';

const Chat: React.FC = () => {
    const [contacts, setContacts] = useState<ChatContact[]>(CHAT_CONTACTS_DATA);
    const [activeContactId, setActiveContactId] = useState<number | null>(contacts[0]?.id || null);
    const [searchTerm, setSearchTerm] = useState('');
    const [message, setMessage] = useState('');

    const activeContact = useMemo(() => contacts.find(c => c.id === activeContactId), [contacts, activeContactId]);

    const filteredContacts = useMemo(() => 
        contacts.filter(contact => contact.name.toLowerCase().includes(searchTerm.toLowerCase())),
        [contacts, searchTerm]
    );
    
    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (!message.trim() || !activeContactId) return;

        const newMessage: ChatMessage = {
            id: Date.now(),
            sender: 'user',
            text: message,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };
        
        setContacts(prevContacts => prevContacts.map(contact => 
            contact.id === activeContactId 
            ? { ...contact, messages: [...contact.messages, newMessage], lastMessage: message } 
            : contact
        ));
        setMessage('');
    };

    return (
        <div className="flex h-[calc(100vh-120px)] bg-white dark:bg-slate-800 rounded-lg shadow-md overflow-hidden">
            {/* Contact List */}
            <div className={`w-full md:w-1/3 border-r dark:border-slate-700 flex flex-col ${activeContact ? 'hidden md:flex' : 'flex'}`}>
                <div className="p-4 border-b dark:border-slate-700">
                    <h2 className="text-xl font-bold text-custom-text-dark dark:text-white">Chats</h2>
                    <div className="relative mt-4">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input type="text" placeholder="Search contacts..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-2 rounded-lg bg-gray-100 dark:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-custom-blue text-sm dark:text-white" />
                    </div>
                </div>
                <div className="overflow-y-auto flex-grow">
                    {filteredContacts.map(contact => (
                        <div key={contact.id} onClick={() => setActiveContactId(contact.id)} className={`p-4 flex items-center cursor-pointer border-b dark:border-slate-700 hover:bg-gray-50 dark:hover:bg-slate-700/50 ${activeContact?.id === contact.id ? 'bg-custom-blue-light dark:bg-slate-700' : ''}`}>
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
                                {activeContact.messages.map(msg => (
                                    <div key={msg.id} className={`flex items-end gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                        {msg.sender === 'contact' && <img src={activeContact.avatar} alt={activeContact.name} className="w-8 h-8 rounded-full" />}
                                        <div className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl ${msg.sender === 'user' ? 'bg-custom-blue text-white rounded-br-none' : 'bg-white dark:bg-slate-700 dark:text-slate-200 rounded-bl-none'}`}>
                                            <p className="text-sm">{msg.text}</p>
                                            <p className={`text-xs mt-1 ${msg.sender === 'user' ? 'text-blue-200' : 'text-custom-text-light dark:text-slate-400'} text-right`}>{msg.timestamp}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <form onSubmit={handleSendMessage} className="p-4 border-t dark:border-slate-700">
                            <div className="relative">
                                <input type="text" value={message} onChange={e => setMessage(e.target.value)} placeholder="Type a message..." className="w-full pl-12 pr-20 py-3 rounded-full bg-gray-100 dark:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-custom-blue text-sm dark:text-white" />
                                <button type="button" className="absolute left-3 top-1/2 -translate-y-1/2 p-2 text-gray-500 dark:text-gray-400 hover:text-custom-blue"><Paperclip size={20} /></button>
                                <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-custom-blue text-white rounded-full hover:bg-indigo-700 transition-colors">
                                    <Send size={20} />
                                </button>
                            </div>
                        </form>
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
