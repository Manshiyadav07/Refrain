import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { GoalCard } from '../components/GoalCard';
import { Button } from '../components/Button';
import { Modal } from '../components/Modal';
import { Input } from '../components/Input';
import { EmptyState } from '../components/EmptyState';
import { Target, Plus, ClipboardList } from 'lucide-react';

export default function Goals() {
  const {
    goals,
    addGoal,
    updateGoal,
    toggleGoalCompletion,
    deleteGoal
  } = useApp();

  const [activeTab, setActiveTab] = useState('Active');
  // Modals Toggles
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  // Form States
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [targetProgress, setTargetProgress] = useState(5);
  const [currentProgress, setCurrentProgress] = useState(0);
  const [unit, setUnit] = useState('days');
  const [dueDate, setDueDate] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [selectedGoalId, setSelectedGoalId] = useState(null);

  // Form Validation errors
  const [errors, setErrors] = useState({});

  const filteredGoals = goals.filter((g) => {
    if (activeTab === 'All') return true;
    return g.status === activeTab;
  });

  const handleOpenAdd = () => {
    setTitle('');
    setDescription('');
    setTargetProgress(5);
    setUnit('days');
    setDueDate(new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]); // 1 week out default
    setPriority('Medium');
    setErrors({});
    setIsAddOpen(true);
  };

  const handleAddSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!title.trim()) newErrors.title = 'Title is required';
    if (!description.trim()) newErrors.description = 'Description is required';
    if (targetProgress <= 0) newErrors.targetProgress = 'Target must be greater than 0';
    if (!dueDate) newErrors.dueDate = 'Due date is required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    addGoal({
      title,
      description,
      targetProgress: parseInt(targetProgress),
      unit,
      dueDate,
      priority
    });
    setIsAddOpen(false);
  };

  const handleOpenEdit = (goal) => {
    setSelectedGoalId(goal.id);
    setTitle(goal.title);
    setDescription(goal.description);
    setTargetProgress(goal.targetProgress);
    setCurrentProgress(goal.currentProgress);
    setUnit(goal.unit);
    setDueDate(goal.dueDate);
    setPriority(goal.priority);
    setErrors({});
    setIsEditOpen(true);
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!title.trim()) newErrors.title = 'Title is required';
    if (targetProgress <= 0) newErrors.targetProgress = 'Target must be greater than 0';
    if (currentProgress < 0 || currentProgress > targetProgress) {
      newErrors.currentProgress = `Progress must be between 0 and ${targetProgress}`;
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    updateGoal(selectedGoalId, {
      title,
      description,
      targetProgress: parseInt(targetProgress),
      currentProgress: parseInt(currentProgress),
      unit,
      dueDate,
      priority
    });
    setIsEditOpen(false);
  };

  const handleOpenDelete = (goalId) => {
    setSelectedGoalId(goalId);
    setIsDeleteOpen(true);
  };

  const handleDeleteConfirm = () => {
    deleteGoal(selectedGoalId);
    setIsDeleteOpen(false);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 select-none">
        <div className="flex flex-col gap-1">
          <h2 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <Target className="text-indigo-600" size={24} />
            Goals
          </h2>
          <p className="text-slate-500 text-xs font-semibold">Monitor tasks, habits, streaks, and focus items.</p>
        </div>

        <Button
          onClick={handleOpenAdd}
          className="rounded-xl flex items-center justify-center gap-1.5 py-2.5 font-bold"
        >
          <Plus size={16} />
          New Goal
        </Button>
      </div>

      {/* Tabs Menu */}
      <div className="flex items-center gap-1.5 border-b border-slate-200 select-none pb-0.5">
        {['All', 'Active', 'Completed'].map((tab) => {
          const isActive = activeTab === tab;
          let count = 0;
          if (tab === 'All') count = goals.length;
          else if (tab === 'Active') count = goals.filter(g => g.status === 'Active').length;
          else if (tab === 'Completed') count = goals.filter(g => g.status === 'Completed').length;

          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              type="button"
              className={`px-4 py-2 border-b-2 font-bold text-xs transition-all flex items-center gap-1.5 outline-none ${
                isActive
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-slate-400 hover:text-slate-600'
              }`}
            >
              {tab}
              <span className={`px-1.5 py-0.5 rounded-full text-[9px] font-extrabold ${
                isActive ? 'bg-indigo-50 text-indigo-700' : 'bg-slate-100 text-slate-500'
              }`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Grid of Goals */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredGoals.length === 0 ? (
          <div className="col-span-full">
            <EmptyState
              icon="Target"
              title={`No ${activeTab.toLowerCase()} goals found`}
              description={
                activeTab === 'Completed'
                  ? "You haven't completed any goals yet. Toggle a checkbox in your active list to complete it!"
                  : "You don't have any active goals listed. Create one now to maintain accountability."
              }
              actionText={activeTab !== 'Completed' ? 'Create First Goal' : null}
              onActionClick={activeTab !== 'Completed' ? handleOpenAdd : null}
            />
          </div>
        ) : (
          filteredGoals.map((g) => (
            <GoalCard
              key={g.id}
              goal={g}
              onToggleComplete={toggleGoalCompletion}
              onEdit={handleOpenEdit}
              onDelete={handleOpenDelete}
            />
          ))
        )}
      </div>

      {/* ================= MODALS ================= */}

      {/* 1. Add Goal Modal */}
      <Modal isOpen={isAddOpen} onClose={() => setIsAddOpen(false)} title="Create New Goal">
        <form onSubmit={handleAddSubmit} className="flex flex-col gap-4">
          <Input
            label="Goal Title"
            placeholder="e.g. Meditate daily"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            error={errors.title}
            required
          />

          <Input
            label="Description"
            placeholder="e.g. Complete 10 minutes of deep breath mindfulness"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            error={errors.description}
            required
          />

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Target Progress limit"
              type="number"
              min="1"
              value={targetProgress}
              onChange={(e) => setTargetProgress(e.target.value)}
              error={errors.targetProgress}
              required
            />
            <Input
              label="Progress Unit"
              placeholder="e.g. days, sessions"
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Due Date"
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              error={errors.dueDate}
              required
            />
            <div className="flex flex-col gap-1.5 w-full select-none">
              <span className="text-xs font-semibold text-slate-700">Priority Level</span>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white text-slate-900 border border-slate-200 text-sm rounded-xl outline-none transition-all focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
              >
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>
          </div>

          <Button type="submit" className="w-full rounded-xl py-2.5 font-bold mt-2">
            Create Goal
          </Button>
        </form>
      </Modal>

      {/* 2. Edit Goal Modal */}
      <Modal isOpen={isEditOpen} onClose={() => setIsEditOpen(false)} title="Modify Goal">
        <form onSubmit={handleEditSubmit} className="flex flex-col gap-4">
          <Input
            label="Goal Title"
            placeholder="e.g. Meditate daily"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            error={errors.title}
            required
          />

          <Input
            label="Description"
            placeholder="e.g. Complete 10 minutes of deep breath mindfulness"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            error={errors.description}
            required
          />

          <div className="grid grid-cols-3 gap-3">
            <Input
              label="Current Progress"
              type="number"
              min="0"
              value={currentProgress}
              onChange={(e) => setCurrentProgress(e.target.value)}
              error={errors.currentProgress}
              required
            />
            <Input
              label="Target limit"
              type="number"
              min="1"
              value={targetProgress}
              onChange={(e) => setTargetProgress(e.target.value)}
              error={errors.targetProgress}
              required
            />
            <Input
              label="Progress Unit"
              placeholder="e.g. days"
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Due Date"
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              error={errors.dueDate}
              required
            />
            <div className="flex flex-col gap-1.5 w-full select-none">
              <span className="text-xs font-semibold text-slate-700">Priority Level</span>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white text-slate-900 border border-slate-200 text-sm rounded-xl outline-none transition-all focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
              >
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
            </div>
          </div>

          <Button type="submit" className="w-full rounded-xl py-2.5 font-bold mt-2">
            Save Changes
          </Button>
        </form>
      </Modal>

      {/* 3. Delete Confirmation Dialog */}
      <Modal isOpen={isDeleteOpen} onClose={() => setIsDeleteOpen(false)} title="Delete Goal">
        <div className="flex flex-col gap-4 text-center select-none">
          <div className="w-12 h-12 rounded-full bg-red-50 text-red-500 flex items-center justify-center mx-auto">
            <ClipboardList size={22} />
          </div>
          <div className="flex flex-col gap-1">
            <h4 className="font-bold text-slate-950 text-sm">Are you sure?</h4>
            <p className="text-slate-500 text-xs leading-relaxed max-w-xs mx-auto">
              This action cannot be undone. This goal will be permanently removed from your history database.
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
              onClick={handleDeleteConfirm}
              variant="danger"
              className="flex-1 rounded-xl"
            >
              Delete Goal
            </Button>
          </div>
        </div>
      </Modal>

    </div>
  );
}
