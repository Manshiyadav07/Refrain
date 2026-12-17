import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import {
  LayoutDashboard,
  ClipboardCheck,
  TrendingUp,
  Target,
  BookOpen,
  Users,
  MessageSquare,
  FileText,
  User,
  Settings,
  LogOut,
  Bell,
  Search,
  Menu,
  X,
  Check,
  CheckSquare,
  Heart
} from 'lucide-react';
import { Button } from '../components/Button';
import { UserAvatar } from '../components/UserAvatar';
import { CrisisModal } from '../components/CrisisModal';
import { BreathingModal } from '../components/BreathingModal';

export const AppLayout = ({ children }) => {
  const {
    user,
    notifications,
    markNotificationAsRead,
    markAllNotificationsAsRead,
    logout
  } = useApp();

  const location = useLocation();
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isCrisisOpen, setIsCrisisOpen] = useState(false);
  const [isBreathingOpen, setIsBreathingOpen] = useState(false);
  const notifRef = useRef(null);
  const profileRef = useRef(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setIsNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const menuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Assessments', path: '/assessments', icon: ClipboardCheck },
    { name: 'Progress', path: '/progress', icon: TrendingUp },
    { name: 'Goals', path: '/goals', icon: Target },
    { name: 'Journal', path: '/journal', icon: BookOpen },
    { name: 'Community', path: '/community', icon: Users },
    { name: 'Messages', path: '/messages', icon: MessageSquare },
    { name: 'Resources', path: '/resources', icon: FileText },
    { name: 'Profile', path: '/profile', icon: User },
    { name: 'Settings', path: '/settings', icon: Settings },
  ];

  const unreadNotifs = notifications.filter(n => !n.read);
  const unreadCount = unreadNotifs.length;

  const handleLogoutClick = () => {
    logout();
    navigate('/');
  };

  const currentPath = location.pathname;

  return (
    <div className="min-h-screen flex bg-slate-50 text-indigo-950 font-sans">
      {/* 1. Desktop Sidebar */}
      <aside className={`no-print fixed top-0 bottom-0 left-0 z-40 w-64 bg-white border-r border-slate-100 flex flex-col transition-transform duration-300 lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}>
        {/* Logo */}
        <div className="h-16 px-6 border-b border-slate-100 flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-500 to-violet-600 flex items-center justify-center text-white font-black text-lg shadow-sm shadow-indigo-200">
            R
          </div>
          <div>
            <h1 className="font-extrabold text-slate-900 leading-none text-base">Refrain</h1>
            <span className="text-[10px] text-slate-400 font-semibold tracking-wide uppercase">Wellness Platform</span>
          </div>
          <button
            onClick={() => setIsSidebarOpen(false)}
            className="lg:hidden p-1 ml-auto rounded-lg text-slate-400 hover:bg-slate-50"
          >
            <X size={16} />
          </button>
        </div>

        {/* Navigation list */}
        <nav className="flex-1 px-4 py-4 overflow-y-auto space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPath === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setIsSidebarOpen(false)}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${isActive
                  ? 'bg-indigo-50 text-indigo-600 shadow-sm'
                  : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50/60'
                  }`}
              >
                <Icon size={18} className={isActive ? 'text-indigo-600' : 'text-slate-400'} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Footer info & Logout */}
        <div className="p-4 border-t border-slate-100 flex flex-col gap-2 bg-slate-50/50">
          <div className="flex items-center gap-3 px-2 py-1.5 rounded-xl select-none">
            <UserAvatar user={user} size="sm" />
            <div className="flex flex-col min-w-0">
              <span className="text-xs font-bold text-slate-800 truncate">{user.name}</span>
              <span className="text-[10px] font-medium text-slate-400 truncate">{user.email}</span>
            </div>
          </div>
          <button
            onClick={handleLogoutClick}
            className="flex items-center gap-3 px-3.5 py-2 rounded-xl text-sm font-bold text-red-600 hover:bg-red-50 hover:text-red-700 transition-colors w-full"
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </aside>

      {/* Backdrop overlay for mobile menu */}
      {isSidebarOpen && (
        <div
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-slate-900/25 backdrop-blur-[1px] lg:hidden"
        />
      )}

      {/* 2. Main content container */}
      <div className="print-full flex-1 lg:pl-64 flex flex-col min-h-screen pb-16 lg:pb-0">

        {/* Header bar */}
        <header className="no-print sticky top-0 z-20 h-16 bg-white border-b border-slate-100 px-4 md:px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-1.5 rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-50"
            >
              <Menu size={18} />
            </button>
            <div className="relative hidden md:block w-64">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 select-none">
                <Search size={14} />
              </span>
              <input
                type="text"
                placeholder="Search anything..."
                className="w-full pl-9 pr-4 py-1.5 bg-slate-50 border border-transparent rounded-xl text-xs outline-none focus:bg-white focus:border-slate-200 transition-all text-slate-800"
              />
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Crisis SOS Button */}
            <button
              onClick={() => setIsCrisisOpen(true)}
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200 text-xs font-black transition-all shadow-sm select-none"
              title="Immediate Crisis Support & Hotlines"
            >
              <Heart size={14} className="text-rose-600 fill-rose-600 animate-pulse" />
              <span className="hidden sm:inline">Crisis Support</span>
              <span className="sm:hidden font-black">SOS</span>
            </button>

            {/* Notifications Dropdown */}
            <div className="relative" ref={notifRef}>
              <button
                onClick={() => setIsNotifOpen(!isNotifOpen)}
                className="p-2 rounded-xl text-slate-500 hover:bg-slate-50 hover:text-slate-800 transition-colors relative"
              >
                <Bell size={18} />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-red-500 border border-white text-white rounded-full flex items-center justify-center text-[8px] font-black">
                    {unreadCount}
                  </span>
                )}
              </button>

              {isNotifOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white border border-slate-100 shadow-xl rounded-2xl overflow-hidden z-50 animate-scale-in">
                  <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 bg-slate-50/50">
                    <span className="font-bold text-xs text-slate-800">Notifications</span>
                    {unreadCount > 0 && (
                      <button
                        onClick={markAllNotificationsAsRead}
                        className="text-[10px] font-bold text-indigo-600 hover:text-indigo-800 transition-colors flex items-center gap-1"
                      >
                        <CheckSquare size={12} />
                        Mark all read
                      </button>
                    )}
                  </div>
                  <div className="divide-y divide-slate-100 max-h-64 overflow-y-auto">
                    {notifications.length === 0 ? (
                      <div className="px-4 py-6 text-center text-xs text-slate-400">
                        No notifications yet
                      </div>
                    ) : (
                      notifications.map((notif) => (
                        <div
                          key={notif.id}
                          onClick={() => markNotificationAsRead(notif.id)}
                          className={`p-3.5 flex flex-col gap-1 transition-colors cursor-pointer hover:bg-slate-50/50 ${!notif.read ? 'bg-indigo-50/15' : ''
                            }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <p className={`text-xs leading-relaxed ${!notif.read ? 'text-slate-900 font-semibold' : 'text-slate-500'}`}>
                              {notif.text}
                            </p>
                            {!notif.read && (
                              <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 mt-1 shrink-0" />
                            )}
                          </div>
                          <span className="text-[10px] text-slate-400 font-semibold uppercase">{notif.time}</span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Profile Avatar Dropdown */}
            <div className="relative" ref={profileRef}>
              <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex items-center gap-2 hover:bg-slate-50 p-1.5 rounded-xl transition-all"
              >
                <UserAvatar user={user} size="sm" />
                <span className="text-xs font-bold text-slate-700 hidden sm:inline-block select-none">{user.name}</span>
              </button>

              {isProfileOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white border border-slate-100 shadow-xl rounded-2xl overflow-hidden z-50 animate-scale-in">
                  <div className="px-4 py-3 border-b border-slate-100 select-none">
                    <p className="text-xs font-bold text-slate-800">{user.name}</p>
                    <p className="text-[10px] text-slate-400 truncate">{user.email}</p>
                  </div>
                  <div className="py-1">
                    <Link
                      to="/profile"
                      onClick={() => setIsProfileOpen(false)}
                      className="block px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    >
                      My Profile
                    </Link>
                    <Link
                      to="/settings"
                      onClick={() => setIsProfileOpen(false)}
                      className="block px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    >
                      Settings
                    </Link>
                    <button
                      onClick={() => {
                        setIsProfileOpen(false);
                        handleLogoutClick();
                      }}
                      className="w-full text-left block px-4 py-2 text-xs font-bold text-red-600 hover:bg-red-50 hover:text-red-700 border-t border-slate-100"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Content viewport */}
        <main className="flex-1 p-4 md:p-6 overflow-x-hidden">
          <div className="max-w-6xl mx-auto w-full animate-fade-in-up">
            {children}
          </div>
        </main>
      </div>

      {/* 3. Mobile Bottom Navigation */}
      <div className="no-print fixed bottom-0 left-0 right-0 h-16 bg-white border-t border-slate-100 z-40 lg:hidden flex items-center justify-around px-2 shadow-inner">
        <Link
          to="/dashboard"
          className={`flex flex-col items-center justify-center flex-1 py-1 text-slate-400 select-none ${currentPath === '/dashboard' ? 'text-indigo-600 font-bold' : ''
            }`}
        >
          <LayoutDashboard size={18} />
          <span className="text-[9px] mt-1 font-semibold uppercase tracking-wider">Home</span>
        </Link>
        <Link
          to="/assessments"
          className={`flex flex-col items-center justify-center flex-1 py-1 text-slate-400 select-none ${currentPath === '/assessments' || currentPath === '/take-assessment' || currentPath.startsWith('/assessment-results') ? 'text-indigo-600 font-bold' : ''
            }`}
        >
          <ClipboardCheck size={18} />
          <span className="text-[9px] mt-1 font-semibold uppercase tracking-wider">Checkin</span>
        </Link>
        <Link
          to="/progress"
          className={`flex flex-col items-center justify-center flex-1 py-1 text-slate-400 select-none ${currentPath === '/progress' ? 'text-indigo-600 font-bold' : ''
            }`}
        >
          <TrendingUp size={18} />
          <span className="text-[9px] mt-1 font-semibold uppercase tracking-wider">Progress</span>
        </Link>
        <Link
          to="/messages"
          className={`flex flex-col items-center justify-center flex-1 py-1 text-slate-400 select-none ${currentPath === '/messages' ? 'text-indigo-600 font-bold' : ''
            }`}
        >
          <MessageSquare size={18} />
          <span className="text-[9px] mt-1 font-semibold uppercase tracking-wider">Chat</span>
        </Link>
        <Link
          to="/profile"
          className={`flex flex-col items-center justify-center flex-1 py-1 text-slate-400 select-none ${currentPath === '/profile' ? 'text-indigo-600 font-bold' : ''
            }`}
        >
          <User size={18} />
          <span className="text-[9px] mt-1 font-semibold uppercase tracking-wider">Profile</span>
        </Link>
      </div>

      {/* Immediate Crisis Support Modal */}
      <CrisisModal
        isOpen={isCrisisOpen}
        onClose={() => setIsCrisisOpen(false)}
        onStartBreathing={() => setIsBreathingOpen(true)}
      />

      {/* Quick Guided Breathing Modal */}
      <BreathingModal isOpen={isBreathingOpen} onClose={() => setIsBreathingOpen(false)} />
    </div>
  );
};
