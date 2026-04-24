import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

const DEFAULT_USERS = [
  { username: 'admin', password: 'admin123', email: 'admin@metro.com' }
];

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load users from localStorage or use default
    const savedUsers = localStorage.getItem('auth_users');
    if (savedUsers) {
      setUsers(JSON.parse(savedUsers));
    } else {
      setUsers(DEFAULT_USERS);
      localStorage.setItem('auth_users', JSON.stringify(DEFAULT_USERS));
    }

    // Load active session
    const savedUser = localStorage.getItem('auth_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = (username, password) => {
    const foundUser = users.find(u => u.username === username && u.password === password);
    if (foundUser) {
      const { password: _, ...userData } = foundUser;
      setUser(userData);
      localStorage.setItem('auth_user', JSON.stringify(userData));
      return { success: true };
    }
    return { success: false, message: 'Invalid username or password' };
  };

  const signup = (userData) => {
    const exists = users.find(u => u.username === userData.username || u.email === userData.email);
    if (exists) {
      return { success: false, message: 'Username or email already exists' };
    }

    const newUsers = [...users, userData];
    setUsers(newUsers);
    localStorage.setItem('auth_users', JSON.stringify(newUsers));
    return { success: true };
  };

  const resetPassword = (username, newPassword) => {
    const userIndex = users.findIndex(u => u.username === username);
    if (userIndex === -1) {
      return { success: false, message: 'User not found' };
    }

    const newUsers = [...users];
    newUsers[userIndex].password = newPassword;
    setUsers(newUsers);
    localStorage.setItem('auth_users', JSON.stringify(newUsers));
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('auth_user');
  };

  return (
    <AuthContext.Provider value={{ user, users, login, signup, logout, resetPassword, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
