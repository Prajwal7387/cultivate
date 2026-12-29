import React, { createContext, useContext, useState, useEffect } from 'react';

/**
 * Auth Context
 * 
 * Simple demo authentication using localStorage.
 * For jury demo purposes - shows login/logout functionality.
 */

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check for existing session on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('cultiv8_user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (error) {
        console.error('Error parsing saved user:', error);
        localStorage.removeItem('cultiv8_user');
      }
    }
    setLoading(false);
  }, []);

  const login = (userType, name, email = '') => {
    const userData = {
      type: userType, // 'farmer' or 'buyer'
      name: name,
      email: email || `${name.toLowerCase().replace(/\s+/g, '')}@demo.com`,
      loginTime: new Date().toISOString()
    };

    setUser(userData);
    localStorage.setItem('cultiv8_user', JSON.stringify(userData));
  };

  const switchRole = () => {
    if (!user) return;
    const newRole = user.type === 'farmer' ? 'buyer' : 'farmer';
    const updatedUser = { ...user, type: newRole };
    setUser(updatedUser);
    localStorage.setItem('cultiv8_user', JSON.stringify(updatedUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('cultiv8_user');
  };

  const value = {
    user,
    login,
    logout,
    switchRole,
    isAuthenticated: !!user,
    loading
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
