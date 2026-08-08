import React, { useState } from 'react';
import { MessageSquare, Send, User, Sparkles } from 'lucide-react';

interface Contact {
  id: string;
  name: string;
  avatarColor: string;
  lastMessage: string;
  time: string;
  messages: Array<{ sender: 'me' | 'them'; text: string; time: string }>;
}

export const MessagesApp: React.FC = () => {
  const [contacts, setContacts] = useState<Contact[]>([
    {
      id: 'c1',
      name: 'Craig Federighi',
      avatarColor: 'bg-blue-600',
      lastMessage: 'The new virtual desktops in macOS Sequoia look incredible!',
      time: '10:42 AM',
      messages: [
        { sender: 'them', text: 'Hey! Did you check out Mission Control in macOS Web OS?', time: '10:40 AM' },
        { sender: 'me', text: 'Yes, dragging windows across virtual spaces is super smooth!', time: '10:41 AM' },
        { sender: 'them', text: 'The new virtual desktops in macOS Sequoia look incredible!', time: '10:42 AM' },
      ],
    },
    {
      id: 'c2',
      name: 'Tim Cook',
      avatarColor: 'bg-emerald-600',
      lastMessage: 'Good morning! Have a productive day in macOS Web OS.',
      time: '9:15 AM',
      messages: [
        { sender: 'them', text: 'Good morning! Have a productive day in macOS Web OS.', time: '9:15 AM' },
      ],
    },
    {
      id: 'c3',
      name: 'Sarah (Design Lead)',
      avatarColor: 'bg-purple-600',
      lastMessage: 'I love the glassmorphism backdrop blur on the Dock.',
      time: 'Yesterday',
      messages: [
        { sender: 'them', text: 'I love the glassmorphism backdrop blur on the Dock.', time: 'Yesterday' },
      ],
    },
  ]);

  const [activeContactId, setActiveContactId] = useState('c1');
  const [inputText, setInputText] = useState('');

  const activeContact = contacts.find((c) => c.id === activeContactId) || contacts[0];

  const handleSendMessage = () => {
    if (!inputText.trim()) return;

    const timeStr = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    const newMsg = { sender: 'me' as const, text: inputText, time: timeStr };

    setContacts((prev) =>
      prev.map((c) => {
        if (c.id === activeContactId) {
          return {
            ...c,
            lastMessage: inputText,
            time: timeStr,
            messages: [...c.messages, newMsg],
          };
        }
        return c;
      })
    );

    setInputText('');

    // Simulate instant response from contact
    setTimeout(() => {
      const replies = [
        'Awesome! Thanks for sharing.',
        'Got it! Will review it in Safari.',
        'Sounds great! Keep up the awesome work in macOS Web OS.',
        'Love it! Mission Control makes multitasking so easy.',
      ];
      const randomReply = replies[Math.floor(Math.random() * replies.length)];
      setContacts((prev) =>
        prev.map((c) => {
          if (c.id === activeContactId) {
            return {
              ...c,
              lastMessage: randomReply,
              time: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }),
              messages: [
                ...c.messages,
                { sender: 'them' as const, text: randomReply, time: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) },
              ],
            };
          }
          return c;
        })
      );
    }, 1000);
  };

  return (
    <div className="flex h-full w-full bg-white dark:bg-neutral-900 text-slate-800 dark:text-slate-100 select-none overflow-hidden font-sans">
      {/* Contact List Column */}
      <div className="w-60 bg-neutral-100/90 dark:bg-neutral-800/80 border-r border-neutral-200 dark:border-neutral-700/80 p-2 flex flex-col">
        <div className="p-2 border-b border-neutral-200 dark:border-neutral-700/60 font-bold text-xs text-neutral-400 uppercase tracking-wider">
          Messages
        </div>
        <div className="flex-1 overflow-y-auto space-y-1 mt-2">
          {contacts.map((c) => {
            const isSelected = c.id === activeContactId;
            return (
              <div
                key={c.id}
                onClick={() => setActiveContactId(c.id)}
                className={`p-2.5 rounded-xl flex items-start space-x-3 cursor-pointer transition-colors ${
                  isSelected ? 'bg-blue-600 text-white shadow-sm' : 'hover:bg-neutral-200 dark:hover:bg-neutral-700/60'
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-full ${c.avatarColor} text-white flex items-center justify-center font-bold text-xs flex-shrink-0 shadow-md`}
                >
                  {c.name[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs truncate">{c.name}</span>
                    <span className={`text-[9px] ${isSelected ? 'text-white/80' : 'text-neutral-400'}`}>
                      {c.time}
                    </span>
                  </div>
                  <p
                    className={`text-[11px] truncate mt-0.5 ${
                      isSelected ? 'text-white/90' : 'text-neutral-500 dark:text-neutral-400'
                    }`}
                  >
                    {c.lastMessage}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Conversation Canvas */}
      <div className="flex-1 flex flex-col bg-white dark:bg-neutral-950 overflow-hidden">
        {/* Header */}
        <div className="p-3 border-b border-neutral-200 dark:border-neutral-800 flex items-center space-x-3 bg-neutral-50/50 dark:bg-neutral-900/50">
          <div className={`w-8 h-8 rounded-full ${activeContact.avatarColor} text-white flex items-center justify-center font-bold text-xs shadow-sm`}>
            {activeContact.name[0]}
          </div>
          <div>
            <div className="font-bold text-xs">{activeContact.name}</div>
            <div className="text-[10px] text-emerald-500 font-medium">iMessage • Active</div>
          </div>
        </div>

        {/* Message Bubble Feed */}
        <div className="flex-1 p-4 overflow-y-auto space-y-3">
          {activeContact.messages.map((m, idx) => (
            <div
              key={idx}
              className={`flex flex-col ${m.sender === 'me' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-xs sm:max-w-md px-3.5 py-2 rounded-2xl text-xs font-medium shadow-sm ${
                  m.sender === 'me'
                    ? 'bg-blue-600 text-white rounded-br-xs'
                    : 'bg-neutral-200 dark:bg-neutral-800 text-slate-800 dark:text-slate-100 rounded-bl-xs'
                }`}
              >
                {m.text}
              </div>
              <span className="text-[9px] text-neutral-400 mt-1 px-1">{m.time}</span>
            </div>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-3 border-t border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 flex items-center space-x-2">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSendMessage();
            }}
            placeholder="iMessage"
            className="flex-1 bg-white dark:bg-neutral-950 border border-neutral-300 dark:border-neutral-700 rounded-full py-2 px-4 text-xs outline-none focus:ring-1 focus:ring-blue-500"
          />
          <button
            onClick={handleSendMessage}
            className="p-2 rounded-full bg-blue-600 text-white hover:bg-blue-500 shadow-md transition-colors"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
