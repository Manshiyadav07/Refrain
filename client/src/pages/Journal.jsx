import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { EmptyState } from '../components/EmptyState';
import { Calendar as CalendarIcon, BookOpen, Lock, Plus, Trash2, Smile, Sparkles } from 'lucide-react';

export default function Journal() {
  const {
    journalEntries,
    addJournalEntry,
    deleteJournalEntry
  } = useApp();

  // Search filter
  const [search, setSearch] = useState('');

  // Selected Entry for viewing
  const [selectedEntry, setSelectedEntry] = useState(null);

  // Editor States
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState('');
  const [mood, setMood] = useState('Good');
  const [selectedTags, setSelectedTags] = useState([]);
  const [content, setContent] = useState('');

  const tagsList = ['Positive', 'Challenging', 'Milestone', 'Reflection'];

  const filteredEntries = journalEntries.filter((item) => {
    return (
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.content.toLowerCase().includes(search.toLowerCase())
    );
  });

  const handleStartNew = () => {
    setSelectedEntry(null);
    setTitle('');
    setMood('Good');
    setSelectedTags([]);
    setContent('');
    setIsEditing(true);
  };

  const handleSelectEntry = (entry) => {
    setSelectedEntry(entry);
    setIsEditing(false);
  };

  const handleToggleTag = (tag) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter((t) => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    addJournalEntry(title, mood, selectedTags, content);
    setIsEditing(false);
    // clear form
    setTitle('');
    setContent('');
    setSelectedTags([]);
  };

  const handleDelete = (id, e) => {
    e.stopPropagation(); // prevent select trigger
    deleteJournalEntry(id);
    if (selectedEntry && selectedEntry.id === id) {
      setSelectedEntry(null);
    }
  };

  // Calendar rendering (Mock calendar grid for August 2026, starting Saturday)
  const renderCalendar = () => {
    const daysInMonth = 31;
    const startDayIndex = 6; // Sat
    const blanks = Array.from({ length: startDayIndex }, (_, i) => null);
    const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
    const calendarCells = [...blanks, ...days];

    const moodColorClasses = {
      Good: 'bg-indigo-500',
      Okay: 'bg-amber-500',
      Challenging: 'bg-orange-500',
      Great: 'bg-emerald-500'
    };

    return (
      <div className="grid grid-cols-7 gap-1 text-center select-none text-[10px]">
        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => (
          <span key={d} className="font-extrabold text-slate-400 py-1">{d}</span>
        ))}
        {calendarCells.map((day, index) => {
          if (!day) return <span key={`blank-${index}`} className="py-1" />;
          // Form target date: 2026-08-XX
          const dateStr = `2026-08-${day.toString().padStart(2, '0')}`;
          const entryForDay = journalEntries.find(j => j.date === dateStr);

          return (
            <div
              key={`day-${day}`}
              className="py-1.5 border border-slate-50 flex flex-col items-center justify-center relative rounded-md bg-slate-50/50 hover:bg-slate-100 transition-colors"
            >
              <span className="font-semibold text-slate-500">{day}</span>
              {entryForDay && (
                <span className={`w-1.5 h-1.5 rounded-full absolute bottom-1 ${moodColorClasses[entryForDay.mood] || 'bg-indigo-500'}`} />
              )}
            </div>
          );
        })}
      </div>
    );
  };

  const getMoodColor = (m) => {
    if (m === 'Great') return 'text-emerald-700 bg-emerald-50 border-emerald-100';
    if (m === 'Good') return 'text-indigo-700 bg-indigo-50 border-indigo-100';
    if (m === 'Okay') return 'text-amber-700 bg-amber-50 border-amber-100';
    return 'text-orange-700 bg-orange-50 border-orange-100';
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 select-none border-b border-slate-100 pb-4">
        <div className="flex flex-col gap-1">
          <h2 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <BookOpen className="text-indigo-600" size={24} />
            Journal
          </h2>
          <p className="text-slate-500 text-xs font-semibold">Write securely. Express feelings, reflect on triggers, and log breakthroughs.</p>
        </div>

        <Button
          onClick={handleStartNew}
          className="rounded-xl flex items-center justify-center gap-1.5 py-2.5 font-bold"
        >
          <Plus size={16} />
          New Entry
        </Button>
      </div>

      {/* Main split grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left column: Calendar & List (5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          {/* Calendar Box */}
          <div className="bg-white border border-slate-100 p-4 rounded-2xl shadow-sm">
            <h4 className="font-bold text-slate-900 text-xs flex items-center gap-1.5 mb-3 border-b border-slate-100 pb-2">
              <CalendarIcon size={14} className="text-indigo-500" />
              August 2026 logs
            </h4>
            {renderCalendar()}
          </div>

          {/* Search and logs list */}
          <div className="bg-white border border-slate-100 p-4 rounded-2xl shadow-sm flex flex-col gap-3 max-h-[400px] overflow-hidden">
            <div className="relative">
              <input
                type="text"
                placeholder="Search entries..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-100 text-xs rounded-xl outline-none focus:bg-white focus:border-slate-200 text-slate-800"
              />
            </div>

            <div className="flex-1 overflow-y-auto space-y-2 pr-1">
              {filteredEntries.length === 0 ? (
                <div className="text-center py-6 text-xs text-slate-400">No matching entries.</div>
              ) : (
                filteredEntries.map((entry) => (
                  <div
                    key={entry.id}
                    onClick={() => handleSelectEntry(entry)}
                    className={`p-3 border rounded-xl flex items-center justify-between gap-3 cursor-pointer transition-colors ${
                      selectedEntry && selectedEntry.id === entry.id
                        ? 'border-indigo-600 bg-indigo-50/15'
                        : 'border-slate-100 bg-slate-50/20 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex flex-col gap-0.5 min-w-0">
                      <h5 className="font-bold text-slate-800 text-xs truncate leading-snug">{entry.title}</h5>
                      <span className="text-[9px] text-slate-400 font-semibold">{entry.date}</span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span className={`px-1.5 py-0.5 rounded-md text-[8px] font-black uppercase ${getMoodColor(entry.mood)}`}>
                        {entry.mood}
                      </span>
                      <button
                        onClick={(e) => handleDelete(entry.id, e)}
                        className="text-slate-400 hover:text-red-600 transition-colors p-1 rounded-lg"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Right column: Editor or Detail View (7 cols) */}
        <div className="lg:col-span-7 bg-white border border-slate-100 p-5 rounded-2xl shadow-sm min-h-[460px] flex flex-col justify-between">
          {isEditing ? (
            // Form Editor Mode
            <form onSubmit={handleSave} className="flex flex-col gap-4 flex-1">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3 select-none">
                <h4 className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
                  <Sparkles size={16} className="text-indigo-500" />
                  New Journal Entry
                </h4>
                <Button
                  onClick={() => setIsEditing(false)}
                  variant="ghost"
                  size="sm"
                  className="text-slate-400 hover:text-slate-600 rounded-lg text-xs"
                >
                  Cancel
                </Button>
              </div>

              <Input
                label="Entry Title"
                placeholder="Give today a title..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5 select-none">
                  <span className="text-xs font-semibold text-slate-700">Mood Association</span>
                  <select
                    value={mood}
                    onChange={(e) => setMood(e.target.value)}
                    className="w-full px-3.5 py-2 bg-white text-slate-900 border border-slate-200 text-xs rounded-xl outline-none transition-all focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                  >
                    <option value="Great">Great</option>
                    <option value="Good">Good</option>
                    <option value="Okay">Okay</option>
                    <option value="Challenging">Challenging</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5 select-none">
                  <span className="text-xs font-semibold text-slate-700">Select tag markers</span>
                  <div className="flex flex-wrap gap-1">
                    {tagsList.map(tag => {
                      const isSelected = selectedTags.includes(tag);
                      return (
                        <button
                          key={tag}
                          type="button"
                          onClick={() => handleToggleTag(tag)}
                          className={`px-2 py-1 border rounded-lg text-[9px] font-bold uppercase transition-all ${
                            isSelected
                              ? 'bg-indigo-600 border-indigo-600 text-white'
                              : 'border-slate-200 text-slate-500 hover:border-slate-300'
                          }`}
                        >
                          {tag}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-1.5 flex-1">
                <span className="text-xs font-semibold text-slate-700">What's on your mind today?</span>
                <textarea
                  placeholder="Express your thoughts freely here..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full min-h-[160px] p-3 text-slate-900 bg-white border border-slate-200 text-xs rounded-xl outline-none transition-all focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 flex-1 resize-none"
                  required
                />
              </div>

              <Button type="submit" className="w-full rounded-xl py-2.5 font-bold mt-2">
                Save Entry
              </Button>
            </form>
          ) : selectedEntry ? (
            // Detail View Mode
            <div className="flex flex-col justify-between flex-1 gap-6">
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div className="flex flex-col gap-0.5">
                    <h3 className="font-extrabold text-slate-900 text-base leading-snug">{selectedEntry.title}</h3>
                    <span className="text-[10px] text-slate-400 font-semibold uppercase">{selectedEntry.date}</span>
                  </div>
                  <span className={`px-2.5 py-1 border rounded-xl text-xs font-extrabold uppercase ${getMoodColor(selectedEntry.mood)}`}>
                    Mood: {selectedEntry.mood}
                  </span>
                </div>

                {/* Tags display */}
                {selectedEntry.tags && selectedEntry.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 select-none">
                    {selectedEntry.tags.map((t) => (
                      <span key={t} className="px-2 py-0.5 border border-slate-100 bg-slate-50 text-slate-400 rounded-md text-[9px] font-bold uppercase">
                        {t}
                      </span>
                    ))}
                  </div>
                )}

                {/* Text Content */}
                <p className="text-xs text-slate-600 leading-relaxed whitespace-pre-wrap font-medium">
                  {selectedEntry.content}
                </p>
              </div>

              <Button
                onClick={handleStartNew}
                variant="outline"
                className="w-full rounded-xl font-bold flex items-center justify-center gap-1.5"
              >
                <Plus size={15} />
                Draft Another Reflection
              </Button>
            </div>
          ) : (
            // Welcome empty state
            <div className="flex flex-col items-center justify-center text-center my-auto">
              <BookOpen size={42} className="text-indigo-100 mb-4" />
              <h4 className="font-extrabold text-slate-800 text-sm mb-1">Secure Journal Database</h4>
              <p className="text-xs text-slate-500 max-w-xs mb-6 leading-relaxed">
                Select an entry in the list to review, or click "New Entry" to log daily thoughts.
              </p>
              <Button onClick={handleStartNew} variant="secondary" className="rounded-xl px-5">
                Draft Reflection
              </Button>
            </div>
          )}

          {/* Privacy footer */}
          <div className="mt-5 border-t border-slate-100 pt-3 flex items-center gap-2 text-[10px] text-slate-400 font-semibold select-none bg-slate-50/50 -mx-5 -mb-5 px-5 py-3 rounded-b-2xl">
            <Lock size={12} className="text-slate-400 shrink-0" />
            <span>Your journal entries are private. They are kept securely on your local device.</span>
          </div>

        </div>

      </div>

    </div>
  );
}
