import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/Button';
import {
  Search,
  Send,
  Smile,
  Sparkles,
  ArrowLeft,
  Bot
} from 'lucide-react';

const QUICK_EMOJIS = ['🙏', '💚', '🌿', '💪', '😌', '✨', '☀️', '🤝'];

const QUICK_PROMPTS = [
  "I'm having a strong craving right now",
  'Work stress is making me anxious today',
  'I completed my wellness goals this week!'
];

export default function Messages() {
  const {
    conversations,
    activeConversationId,
    selectConversation,
    sendMessage,
    isSendingMessage
  } = useApp();

  const [search, setSearch] = useState('');
  const [inputText, setInputText] = useState('');
  const [showEmojis, setShowEmojis] = useState(false);
  const [mobileShowChat, setMobileShowChat] = useState(false);
  const messageEndRef = useRef(null);
  const emojiRef = useRef(null);

  const activeConv = conversations.find((c) => c.id === activeConversationId) || conversations[0];

  const filteredConversations = conversations.filter((c) =>
    c.contactName.toLowerCase().includes(search.toLowerCase())
  );

  const handleSelectChat = (convId) => {
    selectConversation(convId);
    setMobileShowChat(true);
    setShowEmojis(false);
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!inputText.trim() || isSendingMessage) return;

    const textToSend = inputText;
    setInputText('');
    setShowEmojis(false);
    await sendMessage(textToSend);
  };

  const handleQuickPrompt = async (promptText) => {
    if (isSendingMessage) return;
    setShowEmojis(false);
    await sendMessage(promptText);
  };

  // Scroll to bottom on new messages or typing state
  useEffect(() => {
    if (messageEndRef.current) {
      messageEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [activeConv?.messages, isSendingMessage]);

  // Close emoji popover on outside click
  useEffect(() => {
    const onClickOutside = (e) => {
      if (emojiRef.current && !emojiRef.current.contains(e.target)) {
        setShowEmojis(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const getInitials = (name = '') =>
    name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);

  return (
    <div className="bg-white border border-slate-100 rounded-2xl shadow-sm h-[76vh] flex overflow-hidden">
      {/* 1. Left Conversation list */}
      <div
        className={`${
          mobileShowChat ? 'hidden md:flex' : 'flex'
        } w-full md:w-80 border-r border-slate-100 flex-col shrink-0`}
      >
        {/* Search */}
        <div className="p-4 border-b border-slate-100 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-slate-900 text-sm select-none">Care Circle & AI</h3>
            <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full">
              MongoDB Synced
            </span>
          </div>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 select-none">
              <Search size={14} />
            </span>
            <input
              type="text"
              placeholder="Search chats..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-transparent text-xs rounded-xl outline-none focus:bg-white focus:border-slate-200 text-slate-800"
            />
          </div>
        </div>

        {/* Contacts Lists */}
        <div className="flex-1 overflow-y-auto divide-y divide-slate-50">
          {filteredConversations.length === 0 ? (
            <div className="text-center py-8 text-xs text-slate-400">No chats found.</div>
          ) : (
            filteredConversations.map((conv) => {
              const isActive = conv.id === activeConv?.id;
              const lastMsg = conv.messages?.[conv.messages.length - 1];
              return (
                <div
                  key={conv.id}
                  onClick={() => handleSelectChat(conv.id)}
                  className={`p-3.5 flex items-center gap-3 cursor-pointer transition-colors relative ${
                    isActive ? 'bg-indigo-50/40' : 'hover:bg-slate-50/60'
                  }`}
                >
                  {/* Avatar wrapper */}
                  <div className="relative shrink-0 select-none">
                    {conv.isAI ? (
                      <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-600 to-violet-600 text-white flex items-center justify-center shadow-sm">
                        <Bot size={18} />
                      </div>
                    ) : conv.contactAvatar ? (
                      <img
                        src={conv.contactAvatar}
                        alt={conv.contactName}
                        className="w-10 h-10 rounded-full object-cover border border-slate-100 bg-slate-100"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-indigo-50 text-indigo-700 flex items-center justify-center font-bold text-xs">
                        {getInitials(conv.contactName)}
                      </div>
                    )}

                    {/* Online status indicator */}
                    {conv.online && (
                      <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border border-white rounded-full" />
                    )}
                  </div>

                  {/* Text details */}
                  <div className="flex-grow min-w-0 flex flex-col gap-0.5">
                    <div className="flex justify-between items-baseline gap-1">
                      <span className="text-xs font-bold text-slate-800 truncate flex items-center gap-1">
                        {conv.contactName}
                        {conv.isAI && <Sparkles size={11} className="text-indigo-600 shrink-0" />}
                      </span>
                      <span className="text-[9px] text-slate-400 font-semibold shrink-0">
                        {lastMsg ? lastMsg.time : ''}
                      </span>
                    </div>
                    <span className="text-[9px] font-bold text-indigo-500/80 uppercase tracking-wide select-none truncate">
                      {conv.role}
                    </span>
                    <p
                      className={`text-[10px] truncate leading-normal ${
                        conv.unreadCount > 0 ? 'text-slate-900 font-bold' : 'text-slate-400'
                      }`}
                    >
                      {lastMsg ? lastMsg.text : 'No messages yet'}
                    </p>
                  </div>

                  {/* Unread count badge */}
                  {conv.unreadCount > 0 && !isActive && (
                    <span className="w-4 h-4 bg-indigo-600 border border-white text-white rounded-full flex items-center justify-center text-[8px] font-black shrink-0">
                      {conv.unreadCount}
                    </span>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* 2. Right Message pane */}
      <div
        className={`${
          mobileShowChat ? 'flex' : 'hidden md:flex'
        } flex-1 flex-col bg-slate-50/30 min-w-0`}
      >
        {activeConv ? (
          <>
            {/* Header bar */}
            <div className="h-16 px-4 md:px-5 border-b border-slate-100 bg-white flex items-center justify-between z-10">
              <div className="flex items-center gap-3 min-w-0">
                <button
                  type="button"
                  onClick={() => setMobileShowChat(false)}
                  className="md:hidden p-1.5 rounded-lg text-slate-500 hover:bg-slate-100"
                >
                  <ArrowLeft size={16} />
                </button>
                <div className="relative shrink-0 select-none">
                  {activeConv.isAI ? (
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-600 to-violet-600 text-white flex items-center justify-center shadow-sm">
                      <Bot size={18} />
                    </div>
                  ) : activeConv.contactAvatar ? (
                    <img
                      src={activeConv.contactAvatar}
                      alt={activeConv.contactName}
                      className="w-10 h-10 rounded-full object-cover border border-slate-100 bg-slate-100"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-indigo-50 text-indigo-700 flex items-center justify-center font-bold text-xs">
                      {getInitials(activeConv.contactName)}
                    </div>
                  )}
                  {activeConv.online && (
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border border-white rounded-full" />
                  )}
                </div>
                <div className="flex flex-col min-w-0">
                  <div className="flex items-center gap-1.5">
                    <h4 className="font-extrabold text-slate-800 text-xs truncate leading-snug">
                      {activeConv.contactName}
                    </h4>
                    {activeConv.isAI && (
                      <span className="px-1.5 py-0.5 rounded-md text-[9px] font-black uppercase bg-indigo-50 text-indigo-700 border border-indigo-100">
                        AI Companion
                      </span>
                    )}
                  </div>
                  <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider truncate">
                    {activeConv.role} &bull; {activeConv.lastSeen}
                  </span>
                </div>
              </div>
            </div>

            {/* Bubble window */}
            <div className="flex-1 p-5 overflow-y-auto flex flex-col gap-3">
              {activeConv.messages.map((msg, index) => {
                const isUser = msg.sender === 'user';
                return (
                  <div
                    key={msg.id || index}
                    className={`flex flex-col max-w-[78%] sm:max-w-[70%] ${
                      isUser ? 'self-end items-end' : 'self-start items-start'
                    }`}
                  >
                    {/* Sender Name if group chat */}
                    {!isUser && activeConv.contactName === 'Recovery Group Chat' && (
                      <span className="text-[9px] font-bold text-slate-400 mb-0.5 ml-2">{msg.sender}</span>
                    )}

                    {/* Bubble Content */}
                    <div
                      className={`px-3.5 py-2.5 text-xs rounded-2xl leading-relaxed font-medium shadow-sm ${
                        isUser
                          ? 'bg-indigo-600 text-white rounded-tr-none'
                          : 'bg-white text-slate-800 border border-slate-100 rounded-tl-none'
                      }`}
                    >
                      {msg.text}
                    </div>

                    {/* Timestamp */}
                    <span className="text-[8px] text-slate-400 font-semibold uppercase mt-0.5 px-1 flex items-center gap-1">
                      {msg.time}
                      {msg.isAI && !isUser && (
                        <span className="text-indigo-500 font-bold">&bull; Companion</span>
                      )}
                    </span>
                  </div>
                );
              })}

              {/* Typing indicator */}
              {isSendingMessage && (
                <div className="self-start flex items-center gap-2 bg-white border border-slate-100 px-3.5 py-2 rounded-2xl rounded-tl-none shadow-sm text-xs text-slate-400 font-semibold">
                  <span className="flex gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce" />
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce [animation-delay:0.15s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-bounce [animation-delay:0.3s]" />
                  </span>
                  <span>{activeConv.contactName} is typing...</span>
                </div>
              )}

              <div ref={messageEndRef} />
            </div>

            {/* Quick Prompt Chips for AI Coach */}
            {activeConv.isAI && (
              <div className="px-4 py-2 bg-white/70 border-t border-slate-100 flex items-center gap-2 overflow-x-auto select-none">
                <span className="text-[10px] font-bold text-slate-400 uppercase shrink-0">Try:</span>
                {QUICK_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    disabled={isSendingMessage}
                    onClick={() => handleQuickPrompt(prompt)}
                    className="px-2.5 py-1 rounded-full bg-indigo-50/70 hover:bg-indigo-100 text-indigo-700 text-[10px] font-bold whitespace-nowrap transition-colors disabled:opacity-50"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            {/* Form Input area */}
            <form onSubmit={handleSend} className="p-4 border-t border-slate-100 bg-white flex items-center gap-2.5 relative">
              <div className="relative" ref={emojiRef}>
                <button
                  type="button"
                  onClick={() => setShowEmojis(!showEmojis)}
                  title="Insert wellness emoji"
                  className="p-2 rounded-xl text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors"
                >
                  <Smile size={17} />
                </button>

                {showEmojis && (
                  <div className="absolute bottom-12 left-0 bg-white border border-slate-100 shadow-xl rounded-2xl p-2 flex items-center gap-1 z-30 animate-scale-in">
                    {QUICK_EMOJIS.map((emoji) => (
                      <button
                        key={emoji}
                        type="button"
                        onClick={() => {
                          setInputText((prev) => prev + emoji);
                          setShowEmojis(false);
                        }}
                        className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center text-base transition-transform hover:scale-110"
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <input
                type="text"
                placeholder={`Message ${activeConv.contactName}...`}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                disabled={isSendingMessage}
                className="flex-grow px-3.5 py-2 border border-slate-200 text-xs rounded-xl outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 text-slate-800 disabled:bg-slate-50"
              />

              <Button
                type="submit"
                size="sm"
                disabled={!inputText.trim() || isSendingMessage}
                className="rounded-xl px-4 py-2 font-bold flex items-center justify-center shrink-0"
              >
                <Send size={13} />
              </Button>
            </form>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-8 select-none">
            <h3 className="font-extrabold text-slate-800 text-sm mb-1">Select a Conversation</h3>
            <p className="text-slate-400 text-xs max-w-xs leading-relaxed">
              Pick a contact in the left panel to correspond with your AI Care Coach, counselor, or recovery buddies.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
