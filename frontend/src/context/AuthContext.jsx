import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for existing token on app load
    const token = localStorage.getItem('token');
    const userRole = localStorage.getItem('userRole');
    const userData = localStorage.getItem('userData');
    const adminData = localStorage.getItem('adminData');

    if (token && userRole) {
      if (userRole === 'admin' && adminData) {
        setUser({ ...JSON.parse(adminData), role: 'admin' });
        setIsAuthenticated(true);
      } else if (userRole === 'user' && userData) {
        setUser({ ...JSON.parse(userData), role: 'user' });
        setIsAuthenticated(true);
      }
    }
    setIsLoading(false);
  }, []);

  const login = (userData, role) => {
    setUser({ ...userData, role });
    setIsAuthenticated(true);
    localStorage.setItem('userRole', role);
    if (role === 'admin') {
      localStorage.setItem('adminData', JSON.stringify(userData));
    } else {
      localStorage.setItem('userData', JSON.stringify(userData));
    }
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('token');
    localStorage.removeItem('userRole');
    localStorage.removeItem('userData');
    localStorage.removeItem('adminData');
  };

  const value = {
    user,
    isAuthenticated,
    isLoading,
    login,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}; 