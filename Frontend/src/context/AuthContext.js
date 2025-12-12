import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

// Mock users storage (simulates database)
const USERS_STORAGE_KEY = 'mock_users';
const CURRENT_USER_KEY = 'current_user';

// Helper to get all users from localStorage
const getUsers = () => {
  const users = localStorage.getItem(USERS_STORAGE_KEY);
  return users ? JSON.parse(users) : [];
};

// Helper to save users to localStorage
const saveUsers = (users) => {
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem(CURRENT_USER_KEY);
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const register = async (userData) => {
    try {
      setError(null);

      // Simulate async operation
      await new Promise(resolve => setTimeout(resolve, 500));

      const users = getUsers();

      // Check if email already exists
      if (users.find(u => u.email === userData.email)) {
        throw new Error('Пользователь с таким email уже существует');
      }

      // Create new user
      const newUser = {
        id: users.length + 1,
        username: userData.username,
        email: userData.email,
        full_name: userData.fullName || userData.username,
        role: 'user', // First user can be admin if you want
        created_at: new Date().toISOString()
      };

      // Save to mock database
      users.push({ ...newUser, password: userData.password });
      saveUsers(users);

      // Set current user (without password)
      const userWithoutPassword = { ...newUser };
      delete userWithoutPassword.password;

      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userWithoutPassword));
      setUser(userWithoutPassword);

      return { success: true, user: userWithoutPassword };
    } catch (err) {
      const errorMessage = err.message || 'Ошибка регистрации';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  const login = async (credentials) => {
    try {
      setError(null);

      // Simulate async operation
      await new Promise(resolve => setTimeout(resolve, 500));

      const users = getUsers();

      // Find user by email
      const foundUser = users.find(u => u.email === credentials.email);

      if (!foundUser) {
        throw new Error('Неверный email или пароль');
      }

      // Check password
      if (foundUser.password !== credentials.password) {
        throw new Error('Неверный email или пароль');
      }

      // Create user object without password
      const userWithoutPassword = { ...foundUser };
      delete userWithoutPassword.password;

      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userWithoutPassword));
      setUser(userWithoutPassword);

      return { success: true, user: userWithoutPassword };
    } catch (err) {
      const errorMessage = err.message || 'Ошибка входа';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  const logout = async () => {
    localStorage.removeItem(CURRENT_USER_KEY);
    setUser(null);
  };

  const updateProfile = async (data) => {
    try {
      setError(null);

      // Simulate async operation
      await new Promise(resolve => setTimeout(resolve, 500));

      const users = getUsers();
      const userIndex = users.findIndex(u => u.id === user.id);

      if (userIndex === -1) {
        throw new Error('Пользователь не найден');
      }

      // Update user data
      users[userIndex] = {
        ...users[userIndex],
        username: data.username || users[userIndex].username,
        full_name: data.fullName || users[userIndex].full_name
      };

      saveUsers(users);

      // Update current user
      const updatedUser = { ...users[userIndex] };
      delete updatedUser.password;

      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(updatedUser));
      setUser(updatedUser);

      return { success: true, user: updatedUser };
    } catch (err) {
      const errorMessage = err.message || 'Ошибка обновления профиля';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  const isAdmin = () => {
    return user?.role === 'admin';
  };

  const value = {
    user,
    loading,
    error,
    register,
    login,
    logout,
    updateProfile,
    isAdmin,
    isAuthenticated: !!user
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
