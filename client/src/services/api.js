// Refrain API Service Client
// Uses VITE_API_URL in hosted production (e.g. https://api.example.com/api), or '/api' via Vite proxy in dev
const rawBase = import.meta.env.VITE_API_URL || '/api';
const API_BASE = rawBase.endsWith('/') ? rawBase.slice(0, -1) : rawBase;

const getHeaders = () => {
  const token = localStorage.getItem('refrain_token');
  const headers = {
    'Content-Type': 'application/json'
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
};

const handleResponse = async (response) => {
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Request failed with status ${response.status}`);
  }
  return data;
};

// Auth API
export const authAPI = {
  signup: async (name, email, password) => {
    const res = await fetch(`${API_BASE}/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password })
    });
    return handleResponse(res);
  },

  login: async (email, password) => {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    return handleResponse(res);
  },

  me: async () => {
    const res = await fetch(`${API_BASE}/auth/me`, {
      headers: getHeaders()
    });
    return handleResponse(res);
  },

  updateProfile: async (profileData) => {
    const res = await fetch(`${API_BASE}/auth/profile`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify(profileData)
    });
    return handleResponse(res);
  },

  completeOnboarding: async (focusAreas, checkInFrequency, firstGoal) => {
    const res = await fetch(`${API_BASE}/auth/onboarding`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ focusAreas, checkInFrequency, firstGoal })
    });
    return handleResponse(res);
  }
};

// Goals API
export const goalsAPI = {
  getAll: async () => {
    const res = await fetch(`${API_BASE}/goals`, {
      headers: getHeaders()
    });
    return handleResponse(res);
  },

  create: async (goalData) => {
    const res = await fetch(`${API_BASE}/goals`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(goalData)
    });
    return handleResponse(res);
  },

  update: async (id, goalData) => {
    const res = await fetch(`${API_BASE}/goals/${id}`, {
      method: 'PATCH',
      headers: getHeaders(),
      body: JSON.stringify(goalData)
    });
    return handleResponse(res);
  },

  delete: async (id) => {
    const res = await fetch(`${API_BASE}/goals/${id}`, {
      method: 'DELETE',
      headers: getHeaders()
    });
    return handleResponse(res);
  }
};

// Assessments API
export const assessmentsAPI = {
  getAll: async () => {
    const res = await fetch(`${API_BASE}/assessments`, {
      headers: getHeaders()
    });
    return handleResponse(res);
  },

  create: async (answers) => {
    const res = await fetch(`${API_BASE}/assessments`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(answers)
    });
    return handleResponse(res);
  }
};

// Journal API
export const journalAPI = {
  getAll: async () => {
    const res = await fetch(`${API_BASE}/journal`, {
      headers: getHeaders()
    });
    return handleResponse(res);
  },

  create: async (entryData) => {
    const res = await fetch(`${API_BASE}/journal`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(entryData)
    });
    return handleResponse(res);
  },

  delete: async (id) => {
    const res = await fetch(`${API_BASE}/journal/${id}`, {
      method: 'DELETE',
      headers: getHeaders()
    });
    return handleResponse(res);
  }
};

// Community API
export const communityAPI = {
  getAll: async () => {
    const res = await fetch(`${API_BASE}/community`, {
      headers: getHeaders()
    });
    return handleResponse(res);
  },

  create: async (postData) => {
    const res = await fetch(`${API_BASE}/community`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(postData)
    });
    return handleResponse(res);
  },

  like: async (id) => {
    const res = await fetch(`${API_BASE}/community/${id}/like`, {
      method: 'POST',
      headers: getHeaders()
    });
    return handleResponse(res);
  },

  comment: async (id, text) => {
    const res = await fetch(`${API_BASE}/community/${id}/comment`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ text })
    });
    return handleResponse(res);
  }
};

// Messages API
export const messagesAPI = {
  getAll: async () => {
    const res = await fetch(`${API_BASE}/messages`, {
      headers: getHeaders()
    });
    return handleResponse(res);
  },

  send: async (conversationId, text) => {
    const res = await fetch(`${API_BASE}/messages/${conversationId}`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ text })
    });
    return handleResponse(res);
  },

  markRead: async (conversationId) => {
    const res = await fetch(`${API_BASE}/messages/${conversationId}/read`, {
      method: 'POST',
      headers: getHeaders()
    });
    return handleResponse(res);
  }
};
