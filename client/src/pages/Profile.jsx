import React, { useState, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/Button';
import { Modal } from '../components/Modal';
import { Input } from '../components/Input';
import { UserAvatar } from '../components/UserAvatar';
import { User, Award, Calendar, Compass, ShieldAlert, Sparkles, Edit3, Camera, Trash2 } from 'lucide-react';

export default function Profile() {
  const { user, goals, assessments, updateUserProfile, showToast } = useApp();
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  const completedGoals = goals.filter(g => g.status === 'Completed').length;
  const handleEditSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setError('Name and Email are required');
      return;
    }
    updateUserProfile({ name, email });
    setIsEditOpen(false);
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      showToast('Please select a valid image file (PNG, JPG, WEBP)', 'error');
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      showToast('Image size exceeds 2MB limit. Please choose a smaller picture.', 'error');
      return;
    }

    const reader = new FileReader();
    reader.onload = async () => {
      await updateUserProfile({ avatar: reader.result });
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleRemovePhoto = async () => {
    await updateUserProfile({ avatar: '' });
  };

  return (
    <div className="flex flex-col gap-6">
      {/* 1. Header Profile Banner */}
      <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm flex flex-col sm:flex-row items-center gap-6 relative overflow-hidden select-none">
        {/* Background gradients blob */}
        <div className="absolute top-0 right-0 w-40 h-40 bg-indigo-50 rounded-full blur-3xl opacity-70 pointer-events-none" />

        <div className="relative group shrink-0">
          <UserAvatar user={user} size="xl" className="ring-4 ring-indigo-50 shadow-md" />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            title="Upload new profile picture"
            className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-indigo-600 text-white flex items-center justify-center border-2 border-white shadow-md hover:bg-indigo-700 transition-all cursor-pointer"
          >
            <Camera size={13} />
          </button>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handlePhotoUpload}
            accept="image/*"
            className="hidden"
          />
        </div>

        <div className="flex-1 flex flex-col items-center sm:items-start text-center sm:text-left gap-1.5">
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-black text-slate-900 tracking-tight">{user.name}</h2>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-100">
              Active Member
            </span>
          </div>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Member Since: {user.memberSince}</span>
          <p className="text-xs text-slate-500 font-medium">{user.email}</p>

          <div className="flex items-center gap-2 mt-2">
            <button
              onClick={() => fileInputRef.current?.click()}
              className="text-[11px] font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 bg-indigo-50/60 px-2.5 py-1 rounded-lg transition-colors"
            >
              <Camera size={12} />
              {user.avatar ? 'Change Picture' : 'Upload Picture'}
            </button>
            {user.avatar && (
              <button
                onClick={handleRemovePhoto}
                className="text-[11px] font-semibold text-slate-500 hover:text-rose-600 flex items-center gap-1 bg-slate-100 px-2.5 py-1 rounded-lg transition-colors"
                title="Switch to Gmail-style initial"
              >
                <Trash2 size={12} />
                Use Initial Letter
              </button>
            )}
          </div>
        </div>

        <Button
          onClick={() => {
            setName(user.name);
            setEmail(user.email);
            setError('');
            setIsEditOpen(true);
          }}
          variant="outline"
          size="sm"
          className="rounded-xl flex items-center gap-1.5 self-center"
        >
          <Edit3 size={13} />
          Edit Profile
        </Button>
      </div>

      {/* 2. Stats Grid Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center select-none">
        <div className="p-4 bg-white border border-slate-100 rounded-xl shadow-sm flex flex-col gap-0.5">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Days Active</span>
          <span className="text-lg font-black text-slate-900">{user.daysOnJourney} Days</span>
        </div>
        <div className="p-4 bg-white border border-slate-100 rounded-xl shadow-sm flex flex-col gap-0.5">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Recovery Rate</span>
          <span className="text-lg font-black text-indigo-600">{user.recoveryScore} %</span>
        </div>
        <div className="p-4 bg-white border border-slate-100 rounded-xl shadow-sm flex flex-col gap-0.5">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Checkins Logged</span>
          <span className="text-lg font-black text-slate-900">{assessments.length}</span>
        </div>
        <div className="p-4 bg-white border border-slate-100 rounded-xl shadow-sm flex flex-col gap-0.5">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Goals Reached</span>
          <span className="text-lg font-black text-slate-900">{completedGoals} / {goals.length}</span>
        </div>
      </div>

      {/* 3. Split sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Card: Recovery Preferences */}
        <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm flex flex-col gap-4 select-none">
          <h3 className="font-extrabold text-slate-900 text-sm border-b border-slate-100 pb-2.5 flex items-center gap-1.5">
            <Compass size={15} className="text-indigo-600" />
            Recovery Preferences
          </h3>

          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Check-in Reminder Frequency</span>
              <span className="text-xs font-bold text-slate-700">{user.preferences?.checkInFrequency} check-ins</span>
            </div>
            <div className="flex flex-col gap-2">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">Your Focus Areas</span>
              <div className="flex flex-wrap gap-1.5">
                {user.preferences?.focusAreas?.map((area) => (
                  <span key={area} className="px-2.5 py-1 border border-indigo-100 bg-indigo-50/20 text-indigo-700 rounded-lg text-xs font-semibold">
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Card: Achievements checklists */}
        <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm flex flex-col gap-4 select-none">
          <h3 className="font-extrabold text-slate-900 text-sm border-b border-slate-100 pb-2.5 flex items-center gap-1.5">
            <Award size={15} className="text-indigo-600" />
            Milestones & Achievements
          </h3>

          <div className="flex flex-col gap-3 max-h-48 overflow-y-auto pr-1">
            {user.achievements?.map((ach) => (
              <div key={ach.id} className="flex items-start gap-3 p-2 bg-slate-50/50 border border-slate-100/50 rounded-xl">
                <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 border border-indigo-100 flex items-center justify-center shrink-0 shadow-inner">
                  <Award size={14} />
                </div>
                <div className="flex flex-col min-w-0">
                  <h5 className="font-bold text-slate-800 text-xs">{ach.title}</h5>
                  <p className="text-[10px] text-slate-400 mt-0.5 leading-normal">{ach.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* ================= EDIT PROFILE DIALOG ================= */}
      <Modal isOpen={isEditOpen} onClose={() => setIsEditOpen(false)} title="Edit Personal Information">
        <form onSubmit={handleEditSubmit} className="flex flex-col gap-4">
          {error && <div className="p-2 border border-red-200 bg-red-50 text-red-700 rounded-xl text-xs font-semibold">{error}</div>}
          <Input
            label="Full Name"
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
          <Button type="submit" className="w-full rounded-xl py-2.5 font-bold mt-2">
            Save Changes
          </Button>
        </form>
      </Modal>

    </div>
  );
}
