import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  authAPI,
  goalsAPI,
  assessmentsAPI,
  journalAPI,
  communityAPI,
  messagesAPI
} from '../services/api';
import {
  initialUser,
  initialGoals,
  initialAssessments,
  initialJournalEntries,
  initialCommunityPosts,
  initialConversations,
  initialNotifications
} from '../data/mockData';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Authentication states
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    const token = localStorage.getItem('refrain_token');
    const authFlag = localStorage.getItem('refrain_auth');
    return Boolean(token && authFlag === 'true');
  });

  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(() => {
    return localStorage.getItem('refrain_onboarding') === 'true';
  });

  // Data states
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('refrain_user');
    return saved ? JSON.parse(saved) : initialUser;
  });

  const [goals, setGoals] = useState(() => {
    const saved = localStorage.getItem('refrain_goals');
    return saved ? JSON.parse(saved) : initialGoals;
  });

  const [assessments, setAssessments] = useState(() => {
    const saved = localStorage.getItem('refrain_assessments');
    return saved ? JSON.parse(saved) : initialAssessments;
  });

  const [journalEntries, setJournalEntries] = useState(() => {
    const saved = localStorage.getItem('refrain_journal');
    return saved ? JSON.parse(saved) : initialJournalEntries;
  });

  const [communityPosts, setCommunityPosts] = useState(() => {
    const saved = localStorage.getItem('refrain_community');
    return saved ? JSON.parse(saved) : initialCommunityPosts;
  });

  const [conversations, setConversations] = useState(() => {
    const saved = localStorage.getItem('refrain_conversations');
    return saved ? JSON.parse(saved) : initialConversations;
  });

  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem('refrain_notifications');
    return saved ? JSON.parse(saved) : initialNotifications;
  });

  const [activeConversationId, setActiveConversationId] = useState(null);
  const [isSendingMessage, setIsSendingMessage] = useState(false);

  // Success/error toasts system
  const [toasts, setToasts] = useState([]);

  const showToast = (message, type = 'success') => {
    const id = Date.now().toString() + Math.random().toString(36).substr(2, 4);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  // Sync state changes to localStorage cache
  useEffect(() => {
    localStorage.setItem('refrain_auth', isAuthenticated);
  }, [isAuthenticated]);

  useEffect(() => {
    localStorage.setItem('refrain_onboarding', hasCompletedOnboarding);
  }, [hasCompletedOnboarding]);

  useEffect(() => {
    localStorage.setItem('refrain_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('refrain_goals', JSON.stringify(goals));
  }, [goals]);

  useEffect(() => {
    localStorage.setItem('refrain_assessments', JSON.stringify(assessments));
  }, [assessments]);

  useEffect(() => {
    localStorage.setItem('refrain_journal', JSON.stringify(journalEntries));
  }, [journalEntries]);

  useEffect(() => {
    localStorage.setItem('refrain_community', JSON.stringify(communityPosts));
  }, [communityPosts]);

  useEffect(() => {
    localStorage.setItem('refrain_conversations', JSON.stringify(conversations));
  }, [conversations]);

  useEffect(() => {
    localStorage.setItem('refrain_notifications', JSON.stringify(notifications));
  }, [notifications]);

  // Fetch initial data from MongoDB API
  const refreshUserData = async () => {
    const token = localStorage.getItem('refrain_token');
    if (!token) return;

    try {
      const [meRes, goalsRes, assessmentsRes, journalRes, messagesRes] = await Promise.allSettled([
        authAPI.me(),
        goalsAPI.getAll(),
        assessmentsAPI.getAll(),
        journalAPI.getAll(),
        messagesAPI.getAll()
      ]);

      if (meRes.status === 'fulfilled' && meRes.value.user) {
        setUser(meRes.value.user);
      }
      if (goalsRes.status === 'fulfilled' && Array.isArray(goalsRes.value)) {
        setGoals(goalsRes.value);
      }
      if (assessmentsRes.status === 'fulfilled' && Array.isArray(assessmentsRes.value)) {
        setAssessments(assessmentsRes.value);
      }
      if (journalRes.status === 'fulfilled' && Array.isArray(journalRes.value)) {
        setJournalEntries(journalRes.value);
      }
      if (messagesRes.status === 'fulfilled' && Array.isArray(messagesRes.value)) {
        setConversations(messagesRes.value);
        setActiveConversationId((prevId) => {
          const exists = messagesRes.value.some((c) => c.id === prevId);
          return exists ? prevId : messagesRes.value[0]?.id || null;
        });
      }
    } catch (err) {
      console.warn('Could not sync user data with backend:', err.message);
    }
  };

  const refreshCommunityFeed = async () => {
    try {
      const posts = await communityAPI.getAll();
      if (Array.isArray(posts) && posts.length > 0) {
        setCommunityPosts(posts);
      }
    } catch (err) {
      console.warn('Community feed fetch warning:', err.message);
    }
  };

  useEffect(() => {
    refreshCommunityFeed();
    if (isAuthenticated) {
      refreshUserData();
    }
  }, [isAuthenticated]);

  // Auth Actions
  const login = async (email, password) => {
    try {
      const data = await authAPI.login(email, password);
      localStorage.setItem('refrain_token', data.token);
      localStorage.setItem('refrain_auth', 'true');
      localStorage.setItem('refrain_onboarding', 'true');

      setIsAuthenticated(true);
      setHasCompletedOnboarding(true);
      setUser(data.user);

      // Load user records from MongoDB Atlas
      await refreshUserData();

      showToast(`Welcome back, ${data.user.name}!`, 'success');
      return { success: true };
    } catch (err) {
      showToast(err.message || 'Invalid email or password', 'error');
      throw err;
    }
  };

  const signup = async (name, email, password) => {
    try {
      const data = await authAPI.signup(name, email, password);
      localStorage.setItem('refrain_token', data.token);
      localStorage.setItem('refrain_auth', 'true');
      localStorage.setItem('refrain_onboarding', 'false');

      setIsAuthenticated(true);
      setHasCompletedOnboarding(false);
      setUser(data.user);
      setGoals([]);
      setAssessments([]);
      setJournalEntries([]);
      setConversations([]);
      setActiveConversationId(null);

      showToast('Account created successfully!', 'success');
      return { success: true };
    } catch (err) {
      showToast(err.message || 'Failed to sign up', 'error');
      throw err;
    }
  };

  const logout = () => {
    setIsAuthenticated(false);
    setHasCompletedOnboarding(false);
    setConversations([]);
    setActiveConversationId(null);
    localStorage.removeItem('refrain_auth');
    localStorage.removeItem('refrain_onboarding');
    localStorage.removeItem('refrain_token');
    localStorage.removeItem('refrain_conversations');
    showToast('Signed out successfully', 'info');
  };

  const completeOnboarding = async (focusAreas, checkInFrequency, firstGoal) => {
    setHasCompletedOnboarding(true);
    localStorage.setItem('refrain_onboarding', 'true');

    try {
      const res = await authAPI.completeOnboarding(focusAreas, checkInFrequency, firstGoal);
      if (res.user) setUser(res.user);
      if (res.goal) setGoals((prev) => [res.goal, ...prev]);
      showToast('Onboarding completed! Welcome to Refrain.', 'success');
    } catch (err) {
      console.error('Onboarding sync warning:', err);
    }
  };

  // Goals Actions
  const addGoal = async (goalData) => {
    try {
      const newGoal = await goalsAPI.create(goalData);
      setGoals((prev) => [newGoal, ...prev]);
      showToast('Goal saved to MongoDB Atlas!', 'success');
      return newGoal;
    } catch (err) {
      showToast(err.message || 'Failed to create goal', 'error');
    }
  };

  const updateGoal = async (goalId, updatedFields) => {
    // Optimistic state update
    setGoals((prev) =>
      prev.map((g) => {
        const idMatch = g.id === goalId || g._id === goalId;
        if (idMatch) {
          const updated = { ...g, ...updatedFields };
          if (updated.currentProgress >= updated.targetProgress) {
            updated.status = 'Completed';
          }
          return updated;
        }
        return g;
      })
    );

    try {
      const updated = await goalsAPI.update(goalId, updatedFields);
      setGoals((prev) =>
        prev.map((g) => (g.id === goalId || g._id === goalId ? updated : g))
      );
      showToast('Goal updated', 'success');
    } catch (err) {
      showToast(err.message || 'Failed to update goal', 'error');
    }
  };

  const toggleGoalCompletion = async (goalId) => {
    const target = goals.find((g) => g.id === goalId || g._id === goalId);
    if (!target) return;
    const isCompleting = target.status !== 'Completed';
    const newStatus = isCompleting ? 'Completed' : 'Active';
    const newProgress = isCompleting ? target.targetProgress : 0;

    await updateGoal(goalId, { status: newStatus, currentProgress: newProgress });
  };

  const deleteGoal = async (goalId) => {
    setGoals((prev) => prev.filter((g) => g.id !== goalId && g._id !== goalId));
    try {
      await goalsAPI.delete(goalId);
      showToast('Goal deleted', 'info');
    } catch (err) {
      showToast(err.message || 'Failed to delete goal', 'error');
    }
  };

  // Assessments Actions
  const addAssessment = async (assessmentAnswers) => {
    try {
      const newAssessment = await assessmentsAPI.create(assessmentAnswers);
      setAssessments((prev) => [newAssessment, ...prev]);
      setUser((prev) => ({
        ...prev,
        recoveryScore: newAssessment.recoveryScore
      }));
      showToast('Assessment recorded in MongoDB Atlas!', 'success');
      return newAssessment;
    } catch (err) {
      showToast(err.message || 'Failed to log assessment', 'error');
    }
  };

  // Journal Actions
  const addJournalEntry = async (title, mood, tags, content) => {
    try {
      const newEntry = await journalAPI.create({ title, mood, tags, content });
      setJournalEntries((prev) => [newEntry, ...prev]);
      showToast('Journal entry saved securely', 'success');
      return newEntry;
    } catch (err) {
      showToast(err.message || 'Failed to save journal entry', 'error');
    }
  };

  const deleteJournalEntry = async (id) => {
    setJournalEntries((prev) => prev.filter((j) => j.id !== id && j._id !== id));
    try {
      await journalAPI.delete(id);
      showToast('Journal entry removed', 'info');
    } catch (err) {
      showToast(err.message || 'Failed to remove journal entry', 'error');
    }
  };

  // Community Actions
  const addCommunityPost = async (content, group) => {
    try {
      const newPost = await communityAPI.create({ content, group });
      setCommunityPosts((prev) => [newPost, ...prev]);
      showToast('Post shared with community', 'success');
      return newPost;
    } catch (err) {
      showToast(err.message || 'Failed to share post', 'error');
    }
  };

  const likeCommunityPost = async (postId) => {
    // Optimistic update
    setCommunityPosts((prev) =>
      prev.map((p) => {
        if (p.id === postId || p._id === postId) {
          const hasLiked = !p.hasLiked;
          return {
            ...p,
            hasLiked,
            likes: hasLiked ? p.likes + 1 : Math.max(0, p.likes - 1)
          };
        }
        return p;
      })
    );

    try {
      const updated = await communityAPI.like(postId);
      setCommunityPosts((prev) =>
        prev.map((p) => (p.id === postId || p._id === postId ? updated : p))
      );
    } catch (err) {
      console.warn('Like sync warning:', err.message);
    }
  };

  const addCommentToPost = async (postId, commentText) => {
    try {
      const updated = await communityAPI.comment(postId, commentText);
      setCommunityPosts((prev) =>
        prev.map((p) => (p.id === postId || p._id === postId ? updated : p))
      );
      showToast('Comment posted', 'success');
    } catch (err) {
      showToast(err.message || 'Failed to post comment', 'error');
    }
  };

  // Messages Actions (MongoDB-persisted threads + AI Care Companion replies)
  const selectConversation = async (convId) => {
    setActiveConversationId(convId);
    setConversations((prev) =>
      prev.map((c) => (c.id === convId ? { ...c, unreadCount: 0 } : c))
    );
    try {
      await messagesAPI.markRead(convId);
    } catch (err) {
      console.warn('Mark read warning:', err.message);
    }
  };

  const sendMessage = async (text) => {
    if (!text.trim() || !activeConversationId || isSendingMessage) return;

    const trimmed = text.trim();
    const targetConvId = activeConversationId;
    const optimisticMsg = {
      id: `m-temp-${Date.now()}`,
      sender: 'user',
      text: trimmed,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      date: new Date().toISOString().split('T')[0]
    };

    // Optimistic UI append
    setConversations((prev) =>
      prev.map((conv) =>
        conv.id === targetConvId
          ? { ...conv, unreadCount: 0, messages: [...conv.messages, optimisticMsg] }
          : conv
      )
    );
    setIsSendingMessage(true);

    try {
      const data = await messagesAPI.send(targetConvId, trimmed);
      if (data.conversation) {
        setConversations((prev) =>
          prev.map((conv) => (conv.id === targetConvId ? data.conversation : conv))
        );

        const contactName = data.conversation.contactName;
        const newNotification = {
          id: `notif-${Date.now()}`,
          text: `${contactName === 'Recovery Group Chat' ? 'Dave (Recovery Circle)' : contactName} sent you a reply.`,
          time: 'Just now',
          read: false,
          type: 'message'
        };
        setNotifications((prev) => [newNotification, ...prev]);
      }
    } catch (err) {
      showToast(err.message || 'Failed to send message', 'error');
    } finally {
      setIsSendingMessage(false);
    }
  };

  // Notifications Actions
  const markNotificationAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllNotificationsAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    showToast('All notifications marked as read', 'info');
  };

  const updateUserProfile = async (updatedProfile) => {
    try {
      const res = await authAPI.updateProfile(updatedProfile);
      if (res.user) setUser(res.user);
      showToast('Profile settings saved to MongoDB', 'success');
      return true;
    } catch (err) {
      showToast(err.message || 'Failed to save profile settings', 'error');
      return false;
    }
  };

  return (
    <AppContext.Provider
      value={{
        isAuthenticated,
        hasCompletedOnboarding,
        user,
        goals,
        assessments,
        journalEntries,
        communityPosts,
        conversations,
        notifications,
        activeConversationId,
        setActiveConversationId,
        selectConversation,
        isSendingMessage,
        toasts,
        showToast,
        removeToast,
        login,
        signup,
        logout,
        completeOnboarding,
        addGoal,
        updateGoal,
        toggleGoalCompletion,
        deleteGoal,
        addAssessment,
        addJournalEntry,
        deleteJournalEntry,
        addCommunityPost,
        likeCommunityPost,
        addCommentToPost,
        sendMessage,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        updateUserProfile,
        refreshUserData
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
