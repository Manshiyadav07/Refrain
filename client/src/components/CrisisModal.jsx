import React, { useState, useEffect } from 'react';
import {
  X,
  Phone,
  AlertCircle,
  ShieldCheck,
  Heart,
  ExternalLink,
  Copy,
  Check,
  Wind,
  Bot,
  UserPlus,
  Edit3
} from 'lucide-react';
import { Button } from './Button';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const INDIA_CRISIS_RESOURCES = [
  {
    name: 'Tele-MANAS (Govt. of India)',
    tagline: '24/7 free, confidential mental health & behavioral counseling in 20 Indian languages.',
    phone: '14416',
    altPhone: '1800-891-4416',
    portalUrl: 'https://telemanas.mohfw.gov.in/',
    badge: '24/7 Toll-Free',
    color: 'border-rose-200 bg-rose-50/40 text-rose-700'
  },
  {
    name: 'NIMHANS De-Addiction & Mental Health',
    tagline: 'Centre for Addiction Medicine & psychosocial support (Bengaluru / National).',
    phone: '1800-112-356',
    altPhone: '080-46110007',
    badge: 'Addiction Support',
    color: 'border-indigo-200 bg-indigo-50/40 text-indigo-700'
  },
  {
    name: 'KIRAN Mental Health Helpline',
    tagline: '24/7 national helpline by the Ministry of Social Justice & Empowerment.',
    phone: '1800-599-0019',
    badge: '24/7 Toll-Free',
    color: 'border-emerald-200 bg-emerald-50/40 text-emerald-700'
  }
];

export const CrisisModal = ({ isOpen, onClose, onStartBreathing }) => {
  const { user, updateUserProfile, showToast } = useApp();
  const [copiedPhone, setCopiedPhone] = useState('');
  const [isEditingContact, setIsEditingContact] = useState(false);
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [savingContact, setSavingContact] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setContactName(user?.emergencyContact?.name || '');
      setContactPhone(user?.emergencyContact?.phone || '');
      setIsEditingContact(!user?.emergencyContact?.phone);
    }
  }, [isOpen, user]);

  if (!isOpen) return null;

  const handleCopyNumber = async (phone, label) => {
    try {
      await navigator.clipboard.writeText(phone);
      setCopiedPhone(phone);
      showToast(`Copied ${label} number (${phone}) to clipboard`, 'success');
      setTimeout(() => setCopiedPhone(''), 2500);
    } catch {
      showToast(`Helpline number: ${phone}`, 'info');
    }
  };

  const handleSaveEmergencyContact = async (e) => {
    e.preventDefault();
    if (!contactName.trim() || !contactPhone.trim()) {
      showToast('Please enter both contact name and phone number', 'error');
      return;
    }
    setSavingContact(true);
    const ok = await updateUserProfile({
      emergencyContact: {
        name: contactName.trim(),
        phone: contactPhone.trim()
      }
    });
    setSavingContact(false);
    if (ok) {
      setIsEditingContact(false);
    }
  };

  const savedContact = user?.emergencyContact;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl border border-slate-100 shadow-2xl w-full max-w-lg overflow-hidden flex flex-col relative animate-scale-in max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-5 bg-gradient-to-r from-rose-50 via-white to-orange-50/30 border-b border-rose-100 flex items-center justify-between select-none">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-rose-500 text-white flex items-center justify-center shadow-sm shadow-rose-200">
              <Heart size={20} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-slate-900 text-base">Immediate Crisis Support</h3>
                <span className="px-2 py-0.5 rounded-full bg-white border border-rose-200 text-[9px] font-black text-rose-700 uppercase tracking-wider">
                  India
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium">
                Verified national helplines & instant grounding tools
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 flex flex-col gap-5 overflow-y-auto">
          {/* Instant In-App Relief Shortcuts (Always work on Desktop & Mobile) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {onStartBreathing && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onStartBreathing();
                }}
                className="p-3 rounded-2xl bg-indigo-50/80 hover:bg-indigo-100 border border-indigo-200/70 flex items-center gap-2.5 text-left transition-colors"
              >
                <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0">
                  <Wind size={16} />
                </div>
                <div>
                  <span className="block text-xs font-extrabold text-slate-900">Start Box Breathing</span>
                  <span className="block text-[10px] text-slate-500 font-medium">Calm your nervous system now</span>
                </div>
              </button>
            )}

            <Link
              to="/messages"
              onClick={onClose}
              className="p-3 rounded-2xl bg-violet-50/80 hover:bg-violet-100 border border-violet-200/70 flex items-center gap-2.5 text-left transition-colors"
            >
              <div className="w-8 h-8 rounded-xl bg-violet-600 text-white flex items-center justify-center shrink-0">
                <Bot size={16} />
              </div>
              <div>
                <span className="block text-xs font-extrabold text-slate-900">Talk to AI Care Coach</span>
                <span className="block text-[10px] text-slate-500 font-medium">24/7 private in-app support</span>
              </div>
            </Link>
          </div>

          {/* Personal Trusted Emergency Contact (Saved to MongoDB) */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <UserPlus size={15} className="text-indigo-600" />
                <span className="text-xs font-extrabold text-slate-900">My Trusted Contact / Sponsor</span>
              </div>
              {savedContact?.phone && !isEditingContact && (
                <button
                  type="button"
                  onClick={() => setIsEditingContact(true)}
                  className="text-[11px] font-bold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
                >
                  <Edit3 size={11} />
                  Edit
                </button>
              )}
            </div>

            {isEditingContact ? (
              <form onSubmit={handleSaveEmergencyContact} className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  placeholder="Name (e.g. Mom, Sponsor)"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  className="flex-1 px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs outline-none focus:border-indigo-500"
                />
                <input
                  type="tel"
                  placeholder="+91 98XXXXXXXX"
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  className="flex-1 px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs outline-none focus:border-indigo-500"
                />
                <Button type="submit" size="sm" loading={savingContact} className="rounded-xl text-xs font-bold">
                  Save
                </Button>
              </form>
            ) : (
              <div className="flex items-center justify-between gap-2 bg-white p-3 rounded-xl border border-slate-100">
                <div>
                  <p className="text-xs font-bold text-slate-900">{savedContact.name}</p>
                  <p className="text-[11px] font-mono text-slate-500">{savedContact.phone}</p>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleCopyNumber(savedContact.phone, savedContact.name)}
                    className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-bold flex items-center gap-1 transition-colors"
                  >
                    {copiedPhone === savedContact.phone ? <Check size={12} className="text-emerald-600" /> : <Copy size={12} />}
                    {copiedPhone === savedContact.phone ? 'Copied' : 'Copy'}
                  </button>
                  <a
                    href={`tel:${savedContact.phone.replace(/\s+/g, '')}`}
                    className="px-2.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-bold flex items-center gap-1 transition-colors"
                  >
                    <Phone size={12} />
                    Call
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* India Crisis Hotline Cards */}
          <div className="flex flex-col gap-3">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              Verified India Helplines
            </span>
            {INDIA_CRISIS_RESOURCES.map((resource, i) => (
              <div
                key={i}
                className={`p-4 rounded-2xl border ${resource.color} flex flex-col gap-3`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex flex-col gap-0.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-extrabold text-slate-900 text-xs sm:text-sm">{resource.name}</span>
                      <span className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/90 border border-current">
                        {resource.badge}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-600 leading-snug">{resource.tagline}</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-black/5">
                  <div className="flex items-center gap-2 text-xs font-black text-slate-900 font-mono">
                    <span>{resource.phone}</span>
                    {resource.altPhone && (
                      <span className="text-[11px] font-semibold text-slate-500">/ {resource.altPhone}</span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleCopyNumber(resource.phone, resource.name)}
                      className="px-2.5 py-1.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-[11px] font-bold flex items-center gap-1 transition-colors shadow-sm"
                    >
                      {copiedPhone === resource.phone ? (
                        <>
                          <Check size={12} className="text-emerald-600" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy size={12} />
                          Copy
                        </>
                      )}
                    </button>

                    <a
                      href={`tel:${resource.phone}`}
                      className="px-2.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-bold flex items-center gap-1 transition-colors shadow-sm"
                      title="Opens phone dialer on mobile or linked calling app on desktop"
                    >
                      <Phone size={12} />
                      Dial
                    </a>

                    {resource.portalUrl && (
                      <a
                        href={resource.portalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-2.5 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-[11px] font-bold flex items-center gap-1 transition-colors shadow-sm"
                      >
                        Portal
                        <ExternalLink size={11} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Direct India Emergency 112 Notice */}
          <div className="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200/80 flex items-start justify-between gap-3 text-xs text-amber-900 select-none">
            <div className="flex items-start gap-2.5">
              <AlertCircle size={16} className="text-amber-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold">Medical Emergency in India (112):</span>
                <p className="text-[11px] text-amber-800 leading-relaxed mt-0.5">
                  If you or someone near you is in immediate physical danger or medical crisis, dial <strong>112</strong> (National Emergency Number) or visit the nearest hospital emergency department.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => handleCopyNumber('112', 'Emergency 112')}
              className="px-2.5 py-1.5 rounded-xl bg-white border border-amber-200 text-amber-900 text-[11px] font-bold shrink-0 hover:bg-amber-100 transition-colors"
            >
              {copiedPhone === '112' ? 'Copied' : 'Copy 112'}
            </button>
          </div>

          {/* Reassurance note */}
          <div className="flex items-center gap-2 text-[11px] text-slate-400 font-medium">
            <ShieldCheck size={14} className="text-indigo-500 shrink-0" />
            <span>Note: Browser Dial buttons open your phone dialer on mobile; use Copy or Portal on desktop laptops.</span>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-100 bg-slate-50 flex items-center justify-end">
          <Button
            onClick={onClose}
            variant="ghost"
            size="sm"
            className="rounded-xl text-xs text-slate-500 font-bold"
          >
            Close Support Window
          </Button>
        </div>
      </div>
    </div>
  );
};
