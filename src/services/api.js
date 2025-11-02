// API Configuration
const API_BASE_URL = 'https://69070030b1879c890ed88917.mockapi.io';

// Orchids API endpoints
export const orchidsAPI = {
  // GET all orchids
  getAll: async () => {
    try {
  const response = await fetch(`${API_BASE_URL}/orichid`);
      if (!response.ok) throw new Error('Failed to fetch orchids');
      return await response.json();
    } catch (error) {
      console.error('Error fetching orchids:', error);
      throw error;
    }
  },

  // GET single orchid by ID
  getById: async (id) => {
    try {
  const response = await fetch(`${API_BASE_URL}/orichid/${id}`);
      if (!response.ok) throw new Error('Failed to fetch orchid');
      return await response.json();
    } catch (error) {
      console.error('Error fetching orchid:', error);
      throw error;
    }
  },

  // POST create new orchid
  create: async (orchidData) => {
    try {
  const response = await fetch(`${API_BASE_URL}/orichid`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orchidData),
      });
      if (!response.ok) throw new Error('Failed to create orchid');
      return await response.json();
    } catch (error) {
      console.error('Error creating orchid:', error);
      throw error;
    }
  },

  // PUT update orchid
  update: async (id, orchidData) => {
    try {
  const response = await fetch(`${API_BASE_URL}/orichid/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orchidData),
      });
      if (!response.ok) throw new Error('Failed to update orchid');
      return await response.json();
    } catch (error) {
      console.error('Error updating orchid:', error);
      throw error;
    }
  },

  // DELETE orchid
  delete: async (id) => {
    try {
  const response = await fetch(`${API_BASE_URL}/orichid/${id}`, {
        method: 'DELETE',
      });
      if (!response.ok) throw new Error('Failed to delete orchid');
      return await response.json();
    } catch (error) {
      console.error('Error deleting orchid:', error);
      throw error;
    }
  },
};

// Simple authentication (mock)
export const authAPI = {
  login: (username, password) => {
    // Mock admin credentials
    if (username === 'admin' && password === 'admin123') {
      const user = { username: 'admin', role: 'admin' };
      localStorage.setItem('user', JSON.stringify(user));
      return { success: true, user };
    }
    return { success: false, message: 'Invalid credentials' };
  },

  logout: () => {
    localStorage.removeItem('user');
  },

  getCurrentUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },

  isAuthenticated: () => {
    return localStorage.getItem('user') !== null;
  },
};
