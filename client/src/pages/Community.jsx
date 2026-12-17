import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/Button';
import { Modal } from '../components/Modal';
import { EmptyState } from '../components/EmptyState';
import { UserAvatar } from '../components/UserAvatar';
import { Users, Heart, MessageSquare, Bookmark, Share2, Plus, Sparkles, Send, Calendar, Search, Check } from 'lucide-react';

export default function Community() {
  const {
    communityPosts,
    addCommunityPost,
    likeCommunityPost,
    addCommentToPost,
    showToast
  } = useApp();

  // Tab state: Feed | Groups | Events
  const [activeTab, setActiveTab] = useState('Feed');
  // Selected Group filter & Search
  const [selectedGroup, setSelectedGroup] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [savedPostIds, setSavedPostIds] = useState([]);
  const [joinedEventIds, setJoinedEventIds] = useState([]);

  // Comment section toggles: post ID -> boolean
  const [expandedComments, setExpandedComments] = useState({});
  const [commentInputs, setCommentInputs] = useState({});

  // Create post modal state
  const [isPostOpen, setIsPostOpen] = useState(false);
  const [postContent, setPostContent] = useState('');
  const [postGroup, setPostGroup] = useState('Daily Motivation');

  const groups = ['Daily Motivation', 'Healthy Habits', 'Recovery Support', 'Mindfulness'];

  const filteredPosts = communityPosts.filter((post) => {
    if (activeTab !== 'Feed') return false; // post is only for Feed tab
    const matchesGroup = selectedGroup === 'All' || post.group === selectedGroup;
    const query = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !query ||
      post.content.toLowerCase().includes(query) ||
      post.username.toLowerCase().includes(query) ||
      post.group.toLowerCase().includes(query);
    return matchesGroup && matchesSearch;
  });

  const handleToggleSavePost = (postId) => {
    setSavedPostIds((prev) => {
      const isSaved = prev.includes(postId);
      showToast(isSaved ? 'Removed from saved posts' : 'Post saved for later', 'info');
      return isSaved ? prev.filter((id) => id !== postId) : [...prev, postId];
    });
  };

  const handleToggleJoinEvent = (eventId, title) => {
    setJoinedEventIds((prev) => {
      const isJoined = prev.includes(eventId);
      showToast(isJoined ? `Left "${title}"` : `RSVP confirmed for "${title}"!`, isJoined ? 'info' : 'success');
      return isJoined ? prev.filter((id) => id !== eventId) : [...prev, eventId];
    });
  };

  const handleCreatePost = (e) => {
    e.preventDefault();
    if (!postContent.trim()) return;

    addCommunityPost(postContent, postGroup);
    setPostContent('');
    setIsPostOpen(false);
  };

  const handleToggleComments = (postId) => {
    setExpandedComments((prev) => ({
      ...prev,
      [postId]: !prev[postId]
    }));
  };

  const handleCommentSubmit = (postId, e) => {
    e.preventDefault();
    const text = commentInputs[postId] || '';
    if (!text.trim()) return;

    addCommentToPost(postId, text);
    setCommentInputs((prev) => ({
      ...prev,
      [postId]: ''
    }));
  };

  const mockEvents = [
    { id: 'ev-1', title: 'Weekly Mindful Meditation Circle', date: 'Sept 2, 2026', time: '7:00 PM', location: 'Virtual via Zoom', desc: 'Join us for a 20-minute guided group meditation followed by a safe sharing circle.' },
    { id: 'ev-2', title: 'Local Outdoor Recovery Walk', date: 'Sept 5, 2026', time: '9:00 AM', location: 'City Central Park Entrance', desc: 'A casual 5K morning walk to connect with others on a healthy journey.' },
    { id: 'ev-3', title: 'Understanding Coping Mechanisms Webinar', date: 'Sept 8, 2026', time: '6:30 PM', location: 'Virtual (Refrain Platform)', desc: 'Hosted by Dr. Sarah Johnson. Exploring behavioral habit replacement techniques.' }
  ];

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 select-none">
        <div className="flex flex-col gap-1">
          <h2 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <Users className="text-indigo-600" size={24} />
            Support Community
          </h2>
          <p className="text-slate-500 text-xs font-semibold">Share milestones, read motivating notes, and attend support circles.</p>
        </div>

        {activeTab === 'Feed' && (
          <Button
            onClick={() => setIsPostOpen(true)}
            className="rounded-xl flex items-center justify-center gap-1.5 py-2.5 font-bold"
          >
            <Plus size={16} />
            Create Post
          </Button>
        )}
      </div>

      {/* Tabs Menu */}
      <div className="flex items-center gap-1.5 border-b border-slate-200 select-none pb-0.5">
        {['Feed', 'Groups', 'Events'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            type="button"
            className={`px-4 py-2 border-b-2 font-bold text-xs transition-all outline-none ${
              activeTab === tab
                ? 'border-indigo-600 text-indigo-600'
                : 'border-transparent text-slate-400 hover:text-slate-600'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* ================= 1. FEED TAB ================= */}
      {activeTab === 'Feed' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left panel: Group filters list (3 cols) */}
          <div className="lg:col-span-3 bg-white border border-slate-100 p-4 rounded-2xl shadow-sm flex flex-col gap-2 select-none">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-2 mb-1">Group Categories</span>
            <button
              onClick={() => setSelectedGroup('All')}
              className={`px-3 py-2 text-xs font-bold text-left rounded-xl transition-all ${
                selectedGroup === 'All'
                  ? 'bg-indigo-50 text-indigo-700'
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
              }`}
            >
              All Posts
            </button>
            {groups.map((grp) => (
              <button
                key={grp}
                onClick={() => setSelectedGroup(grp)}
                className={`px-3 py-2 text-xs font-bold text-left rounded-xl transition-all ${
                  selectedGroup === grp
                    ? 'bg-indigo-50 text-indigo-700'
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
                }`}
              >
                {grp}
              </button>
            ))}
          </div>

          {/* Right panel: Timeline feeds (9 cols) */}
          <div className="lg:col-span-9 flex flex-col gap-4">
            {/* Search Posts Input */}
            <div className="relative">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 select-none">
                <Search size={14} />
              </span>
              <input
                type="text"
                placeholder="Search posts by keyword, topic, or member..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 bg-white border border-slate-100 shadow-sm text-xs rounded-2xl outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-500/15 text-slate-800"
              />
            </div>

            {filteredPosts.length === 0 ? (
              <EmptyState
                icon="Users"
                title={searchQuery ? 'No matching posts' : 'No posts in this category'}
                description={searchQuery ? 'Try adjusting your search keywords or selecting All Posts.' : 'Be the first to share motivation or progress tips with this group!'}
                actionText="Create Post"
                onActionClick={() => setIsPostOpen(true)}
              />
            ) : (
              filteredPosts.map((post) => {
                const isExpanded = !!expandedComments[post.id];
                const isSaved = savedPostIds.includes(post.id);
                return (
                  <div key={post.id} className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm flex flex-col gap-4">
                    {/* User header */}
                    <div className="flex items-center gap-3">
                      <UserAvatar name={post.username} avatar={post.avatar} size="sm" />
                      <div className="flex flex-col min-w-0">
                        <span className="text-xs font-bold text-slate-800">{post.username}</span>
                        <div className="flex items-center gap-1.5 text-[9px] text-slate-400 font-semibold select-none">
                          <span>{post.time}</span>
                          <span>&bull;</span>
                          <span className="text-indigo-600 uppercase tracking-wide">{post.group}</span>
                        </div>
                      </div>
                    </div>

                    {/* Text Body */}
                    <p className="text-xs text-slate-600 leading-relaxed font-medium">
                      {post.content}
                    </p>

                    {/* Action panel Buttons */}
                    <div className="flex items-center gap-6 border-y border-slate-50 py-2.5 text-xs text-slate-400 font-bold select-none">
                      <button
                        onClick={() => likeCommunityPost(post.id)}
                        className={`flex items-center gap-1.5 transition-colors outline-none ${
                          post.hasLiked ? 'text-rose-600' : 'hover:text-slate-600'
                        }`}
                      >
                        <Heart size={14} className={post.hasLiked ? 'fill-current' : ''} />
                        {post.likes}
                      </button>

                      <button
                        onClick={() => handleToggleComments(post.id)}
                        className="flex items-center gap-1.5 hover:text-slate-600 transition-colors outline-none"
                      >
                        <MessageSquare size={14} />
                        {post.comments.length}
                      </button>

                      <button
                        onClick={() => handleToggleSavePost(post.id)}
                        title={isSaved ? 'Saved' : 'Save post'}
                        className={`flex items-center gap-1.5 transition-colors outline-none ml-auto ${
                          isSaved ? 'text-indigo-600' : 'hover:text-slate-600'
                        }`}
                      >
                        <Bookmark size={14} className={isSaved ? 'fill-current' : ''} />
                      </button>
                    </div>

                    {/* Comments drawer */}
                    {isExpanded && (
                      <div className="flex flex-col gap-3.5 pt-1 animate-fade-in-up">
                        {post.comments.length > 0 && (
                          <div className="flex flex-col gap-3 border-l-2 border-slate-100 pl-4 py-1">
                            {post.comments.map((c) => (
                              <div key={c.id} className="flex flex-col gap-0.5 text-xs">
                                <span className="font-extrabold text-slate-800">{c.username}</span>
                                <p className="text-slate-500 font-medium leading-relaxed">{c.text}</p>
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Comment Input form */}
                        <form
                          onSubmit={(e) => handleCommentSubmit(post.id, e)}
                          className="flex items-center gap-2"
                        >
                          <input
                            type="text"
                            placeholder="Write a comment..."
                            value={commentInputs[post.id] || ''}
                            onChange={(e) =>
                              setCommentInputs({
                                ...commentInputs,
                                [post.id]: e.target.value
                              })
                            }
                            className="flex-1 px-3 py-2 bg-slate-50 border border-slate-100 text-xs rounded-xl outline-none focus:bg-white focus:border-slate-200 text-slate-800"
                          />
                          <button
                            type="submit"
                            className="p-2 bg-indigo-50 text-indigo-600 hover:bg-indigo-100 hover:text-indigo-700 transition-colors rounded-xl"
                          >
                            <Send size={13} />
                          </button>
                        </form>
                      </div>
                    )}

                  </div>
                );
              })
            )}
          </div>

        </div>
      )}

      {/* ================= 2. GROUPS TAB ================= */}
      {activeTab === 'Groups' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 select-none">
          {groups.map((grp) => {
            const count = communityPosts.filter(p => p.group === grp).length;
            return (
              <div key={grp} className="p-5 bg-white border border-slate-100 rounded-2xl shadow-sm flex flex-col gap-3 hover:shadow-md transition-shadow">
                <h4 className="font-black text-slate-900 text-sm">{grp}</h4>
                <p className="text-xs text-slate-500 leading-relaxed flex-1">
                  {grp === 'Daily Motivation' && 'Share simple affirmations, daily strengths, and positive milestones to start the day.'}
                  {grp === 'Healthy Habits' && 'Explore habit-building triggers, routine replacement loops, sleep, and physical fitness tips.'}
                  {grp === 'Recovery Support' && 'Connect with peer members in early recovery steps. Support and accountability focus.'}
                  {grp === 'Mindfulness' && 'Discuss breathing rituals, Urge Surfing strategies, calendar journal entries, and stress relief.'}
                </p>
                <div className="flex items-center justify-between border-t border-slate-50 pt-3 text-[10px] font-bold text-slate-400 uppercase">
                  <span>{count} Feed Posts</span>
                  <button
                    onClick={() => {
                      setSelectedGroup(grp);
                      setActiveTab('Feed');
                    }}
                    className="text-indigo-600 hover:text-indigo-800 font-extrabold flex items-center gap-0.5"
                  >
                    Enter Group
                    <Share2 size={11} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ================= 3. EVENTS TAB ================= */}
      {activeTab === 'Events' && (
        <div className="flex flex-col gap-4 select-none">
          {mockEvents.map((ev) => {
            const isJoined = joinedEventIds.includes(ev.id);
            return (
              <div key={ev.id} className="p-5 bg-white border border-slate-100 rounded-2xl shadow-sm hover:scale-[1.002] transition-transform flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-col gap-1.5 flex-1">
                  <h4 className="font-black text-slate-900 text-sm leading-snug">{ev.title}</h4>
                  <p className="text-xs text-slate-500 leading-relaxed max-w-xl">{ev.desc}</p>
                  <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-[10px] font-bold text-slate-400 uppercase mt-1">
                    <span className="flex items-center gap-1">
                      <Calendar size={12} className="text-slate-400" />
                      {ev.date} at {ev.time}
                    </span>
                    <span>Location: {ev.location}</span>
                  </div>
                </div>

                <Button
                  onClick={() => handleToggleJoinEvent(ev.id, ev.title)}
                  variant={isJoined ? 'secondary' : 'outline'}
                  size="sm"
                  className="rounded-xl self-start sm:self-center shrink-0 flex items-center gap-1.5"
                >
                  {isJoined && <Check size={13} className="text-indigo-600" />}
                  {isJoined ? 'Joined' : 'Join Event'}
                </Button>
              </div>
            );
          })}
        </div>
      )}

      {/* ================= POST CREATION MODAL ================= */}
      <Modal isOpen={isPostOpen} onClose={() => setIsPostOpen(false)} title="Create Community Post">
        <form onSubmit={handleCreatePost} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5 select-none">
            <span className="text-xs font-semibold text-slate-700">Select Feed Group</span>
            <select
              value={postGroup}
              onChange={(e) => setPostGroup(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-white text-slate-900 border border-slate-200 text-sm rounded-xl outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
            >
              {groups.map(g => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-slate-700">Share something supportive...</span>
            <textarea
              placeholder="Affirmations, habit tips, milestones, or helpful questions..."
              value={postContent}
              onChange={(e) => setPostContent(e.target.value)}
              className="w-full min-h-[140px] p-3.5 text-slate-950 bg-white border border-slate-200 text-xs rounded-xl outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 resize-none"
              required
            />
          </div>

          <Button type="submit" className="w-full rounded-xl py-2.5 font-bold mt-1">
            Publish Post
          </Button>
        </form>
      </Modal>

    </div>
  );
}
