'use client'
import { useState } from 'react';

interface Message {
  id: string;
  role: 'user' | 'other';
  content: string;
}

interface Conversation {
  id: string;
  name: string;
  initials: string;
  lastMessage: string;
  messages: Message[];
}

const sampleConversations: Conversation[] = [
  {
    id: '1',
    name: 'John Samson',
    initials: 'JS',
    lastMessage: 'Sounds good! See you then.',
    messages: [
      { id: '1', role: 'other', content: 'Hey! How are you doing?' },
      { id: '2', role: 'user', content: 'I\'m doing great, thanks! How about you?' },
      { id: '3', role: 'other', content: 'Pretty good! Just wanted to check in about our meeting tomorrow.' },
      { id: '4', role: 'user', content: 'Yes, I have it in my calendar for 2pm.' },
      { id: '5', role: 'other', content: 'Perfect! I\'ll send over the agenda in a bit.' },
      { id: '6', role: 'user', content: 'Sounds good! Looking forward to it.' },
      { id: '7', role: 'other', content: 'Sounds good! See you then.' },
    ]
  },
  {
    id: '2',
    name: 'Sarah Chen',
    initials: 'SC',
    lastMessage: 'Thanks for the update!',
    messages: [
      { id: '1', role: 'other', content: 'Hi! Did you get a chance to review the proposal?' },
      { id: '2', role: 'user', content: 'Yes, I went through it this morning. Looks solid overall!' },
      { id: '3', role: 'other', content: 'Great! Any feedback or changes you\'d suggest?' },
      { id: '4', role: 'user', content: 'Just a few minor tweaks to the timeline. I\'ll email you the details.' },
      { id: '5', role: 'other', content: 'Thanks for the update!' },
    ]
  },
  {
    id: '3',
    name: 'Mike Rodriguez',
    initials: 'MR',
    lastMessage: 'Let me know what you think.',
    messages: [
      { id: '1', role: 'other', content: 'Hey, I finished the design mockups.' },
      { id: '2', role: 'user', content: 'Awesome! Can you send them over?' },
      { id: '3', role: 'other', content: 'Just sent them to your email. Let me know what you think.' },
    ]
  }
];

export default function ChatPage() {
  const [message, setMessage] = useState('');
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null);
  const [conversations, setConversations] = useState(sampleConversations);

  const handleSend = () => {
    if (message.trim() && selectedConversation) {
      const newMessage: Message = {
        id: Date.now().toString(),
        role: 'user',
        content: message
      };
      
      const updatedConversations = conversations.map(conv => {
        if (conv.id === selectedConversation.id) {
          return {
            ...conv,
            messages: [...conv.messages, newMessage],
            lastMessage: message
          };
        }
        return conv;
      });
      
      setConversations(updatedConversations);
      setSelectedConversation({
        ...selectedConversation,
        messages: [...selectedConversation.messages, newMessage]
      });
      setMessage('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex h-screen bg-[#5a7568]">
      {/* Conversation List */}
      <div className="w-52 bg-white border-r border-gray-200">
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center text-sm font-medium">
              PP
            </div>
            <span className="text-sm font-medium">Pauline Pearlwood</span>
          </div>
        </div>
        
        {/* Conversation Items */}
        <div className="overflow-y-auto">
          {conversations.map((conv) => (
            <button
              key={conv.id}
              onClick={() => setSelectedConversation(conv)}
              className={`w-full p-3 border-b border-gray-100 hover:bg-gray-50 transition-colors text-left ${
                selectedConversation?.id === conv.id ? 'bg-gray-100' : ''
              }`}
            >
              <div className="flex items-center gap-2 mb-1">
                <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center text-xs font-medium flex-shrink-0">
                  {conv.initials}
                </div>
                <span className="text-sm font-medium truncate">{conv.name}</span>
              </div>
              <p className="text-xs text-gray-500 truncate ml-10">{conv.lastMessage}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Main Chat Area */}
      {selectedConversation ? (
        <div className="flex-1 flex flex-col bg-white">
          {/* Chat Header */}
          <div className="h-16 border-b border-gray-200 flex items-center px-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center text-sm font-medium">
                {selectedConversation.initials}
              </div>
              <span className="text-sm font-medium">{selectedConversation.name}</span>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
            {selectedConversation.messages.map((msg) => (
              <div
                key={msg.id}
                className={`mb-4 flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-md px-4 py-2 rounded-lg ${
                    msg.role === 'user'
                      ? 'bg-[#5a7568] text-white'
                      : 'bg-white border border-gray-200'
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}
          </div>

          {/* Input Area */}
          <div className="border-t border-gray-200 p-4">
            <div className="flex items-end gap-2">
              <div className="flex-1 relative">
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Chat as Pauline Pearlwood"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-[#5a7568] focus:border-transparent"
                  rows={1}
                />
              </div>
              <button
                onClick={handleSend}
                className="p-3 text-[#5a7568] hover:bg-gray-100 rounded-lg transition-colors"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="22" y1="2" x2="11" y2="13"></line>
                  <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                </svg>
              </button>
            </div>
          </div>
        </div>
      ) : (
        // Empty State
        <div className="flex-1 flex items-center justify-center bg-white">
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-gray-400"
              >
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No conversation selected</h3>
            <p className="text-sm text-gray-500">Choose a conversation from the list to start chatting</p>
          </div>
        </div>
      )}
    </div>
  );
}