import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Modal } from '../components/Modal';
import { Settings as SettingsIcon, Bell, Lock, ShieldAlert, KeyRound, User } from 'lucide-react';

export default function Settings() {
  const { user, updateUserProfile, showToast, logout } = useApp();
  const navigate = useNavigate();

  // Settings tabs
  const [activeTab, setActiveTab] = useState('Account');

  // Form states
  const [email, setEmail] = useState(user.email);
  const [name, setName] = useState(user.name);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');

  // Toggles
  const [reminders, setReminders] = useState(true);
  const [weeklyReport, setWeeklyReport] = useState(true);
  const [messagesAlert, setMessagesAlert] = useState(true);

  // Modals
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const handleSaveAccount = (e) => {
    e.preventDefault();
    updateUserProfile({ name, email });
  };

  const handleSavePassword = (e) => {
    e.preventDefault();
    if (!currentPassword || !newPassword) {
      showToast('Please fill in both password fields', 'error');
      return;
    }
    showToast('Password changed successfully!', 'success');
    setCurrentPassword('');
    setNewPassword('');
  };

  const handleDeleteAccount = () => {
    showToast('Account deleted permanently.', 'error');
    setIsDeleteOpen(false);
    logout();
    navigate('/');
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col gap-1 select-none border-b border-slate-100 pb-4">
        <h2 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
          <SettingsIcon className="text-indigo-600" size={24} />
          Settings
        </h2>
        <p className="text-slate-500 text-xs font-semibold">Manage account credentials, notify reminders, and privacy controls.</p>
      </div>

      {/* Grid wrapper */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Side: Tabs Nav (3 cols) */}
        <div className="lg:col-span-3 bg-white border border-slate-100 p-4 rounded-2xl shadow-sm flex flex-col gap-2 select-none">
          {[
            { id: 'Account', icon: User },
            { id: 'Notifications', icon: Bell },
            { id: 'Security', icon: Lock }
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all text-left ${
                  activeTab === tab.id
                    ? 'bg-indigo-50 text-indigo-700'
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
                }`}
              >
                <Icon size={14} />
                {tab.id}
              </button>
            );
          })}
        </div>

        {/* Right Side: Tab Contents (9 cols) */}
        <div className="lg:col-span-9 bg-white border border-slate-100 p-5 rounded-2xl shadow-sm min-h-[380px]">
          {/* 1. Account Settings */}
          {activeTab === 'Account' && (
            <div className="flex flex-col gap-6 animate-scale-in">
              <h3 className="font-extrabold text-slate-950 text-sm border-b border-slate-100 pb-2">Account Settings</h3>
              <form onSubmit={handleSaveAccount} className="flex flex-col gap-4 max-w-md">
                <Input
                  label="Display Name"
                  placeholder="e.g. Alex"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
                <Input
                  label="Email Address"
                  type="email"
                  placeholder="e.g. alex@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <Button type="submit" size="sm" className="rounded-xl w-32 font-bold">
                  Save Changes
                </Button>
              </form>
            </div>
          )}

          {/* 2. Notifications settings */}
          {activeTab === 'Notifications' && (
            <div className="flex flex-col gap-6 animate-scale-in select-none">
              <h3 className="font-extrabold text-slate-950 text-sm border-b border-slate-100 pb-2">Notification Preferences</h3>
              <div className="flex flex-col gap-4 max-w-lg">
                <label className="flex items-start justify-between p-3.5 border border-slate-100 rounded-xl hover:bg-slate-50/20 cursor-pointer">
                  <div className="flex flex-col gap-0.5 max-w-sm">
                    <span className="text-xs font-bold text-slate-800">Checkin Reminders</span>
                    <p className="text-[10px] text-slate-400 leading-normal">Send alerts to complete behavioral check-ins to maintain streak statistics.</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={reminders}
                    onChange={(e) => {
                      setReminders(e.target.checked);
                      showToast('Reminder preferences updated');
                    }}
                    className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                  />
                </label>

                <label className="flex items-start justify-between p-3.5 border border-slate-100 rounded-xl hover:bg-slate-50/20 cursor-pointer">
                  <div className="flex flex-col gap-0.5 max-w-sm">
                    <span className="text-xs font-bold text-slate-800">Weekly Progress Report</span>
                    <p className="text-[10px] text-slate-400 leading-normal">Receive email digests plotting emotional charts and completed goal metrics.</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={weeklyReport}
                    onChange={(e) => {
                      setWeeklyReport(e.target.checked);
                      showToast('Report preferences updated');
                    }}
                    className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                  />
                </label>

                <label className="flex items-start justify-between p-3.5 border border-slate-100 rounded-xl hover:bg-slate-50/20 cursor-pointer">
                  <div className="flex flex-col gap-0.5 max-w-sm">
                    <span className="text-xs font-bold text-slate-800">Direct Chat Alerts</span>
                    <p className="text-[10px] text-slate-400 leading-normal">Send browser notifications when a therapist or recovery buddy responds in messages.</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={messagesAlert}
                    onChange={(e) => {
                      setMessagesAlert(e.target.checked);
                      showToast('Chat alerts preference updated');
                    }}
                    className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                  />
                </label>
              </div>
            </div>
          )}

          {/* 3. Security Settings & Danger zone */}
          {activeTab === 'Security' && (
            <div className="flex flex-col gap-8 animate-scale-in">
              <div className="flex flex-col gap-4">
                <h3 className="font-extrabold text-slate-950 text-sm border-b border-slate-100 pb-2">Change Password</h3>
                <form onSubmit={handleSavePassword} className="flex flex-col gap-4 max-w-md">
                  <Input
                    label="Current Password"
                    type="password"
                    placeholder="Enter current password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    required
                  />
                  <Input
                    label="New Password"
                    type="password"
                    placeholder="Enter new password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    required
                  />
                  <Button type="submit" size="sm" className="rounded-xl w-36 font-bold">
                    Update Password
                  </Button>
                </form>
              </div>

              {/* Danger Zone */}
              <div className="flex flex-col gap-4 border-t border-slate-100 pt-6 select-none">
                <h3 className="font-extrabold text-red-600 text-sm flex items-center gap-1.5">
                  <ShieldAlert size={16} />
                  Danger Zone
                </h3>
                <p className="text-[10px] text-slate-400 leading-relaxed max-w-md">
                  Once deleted, your account will be lost permanently. All historical assessment logs, goals progress rates, private diary notes, and direct message threads will be scrubbed from local directories.
                </p>
                <Button
                  onClick={() => setIsDeleteOpen(true)}
                  variant="danger"
                  className="w-36 rounded-xl font-bold py-2"
                >
                  Delete Account
                </Button>
              </div>
            </div>
          )}

        </div>

      </div>

      {/* ================= DELETE ACCOUNT DIALOG ================= */}
      <Modal isOpen={isDeleteOpen} onClose={() => setIsDeleteOpen(false)} title="Permanently Delete Account">
        <div className="flex flex-col gap-4 text-center select-none">
          <div className="w-12 h-12 rounded-full bg-red-50 text-red-500 flex items-center justify-center mx-auto">
            <ShieldAlert size={22} />
          </div>
          <div className="flex flex-col gap-1">
            <h4 className="font-bold text-slate-950 text-sm">Are you absolutely sure?</h4>
            <p className="text-slate-500 text-xs leading-relaxed max-w-xs mx-auto">
              This action is destructive and irreversible. You will lose access to all Refrain check-ins and logs immediately.
            </p>
          </div>
          <div className="flex items-center gap-3 mt-2">
            <Button
              onClick={() => setIsDeleteOpen(false)}
              variant="outline"
              className="flex-1 rounded-xl"
            >
              Cancel
            </Button>
            <Button
              onClick={handleDeleteAccount}
              variant="danger"
              className="flex-1 rounded-xl font-bold"
            >
              Confirm Delete
            </Button>
          </div>
        </div>
      </Modal>

    </div>
  );
}
