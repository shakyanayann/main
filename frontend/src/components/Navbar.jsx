import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <nav className="bg-white shadow-soft border-b border-secondary-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo/Brand */}
          <div className="flex items-center">
            <NavLink to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">F</span>
              </div>
              <span className="text-xl font-bold text-gradient">Nepa Futsal</span>
            </NavLink>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-1">
            <NavLink 
              to="/" 
              className={({ isActive }) => 
                isActive ? 'nav-link-active' : 'nav-link'
              }
            >
              Home
            </NavLink>
            
            {isAuthenticated && (
              <NavLink 
                to="/dashboard" 
                className={({ isActive }) => 
                  isActive ? 'nav-link-active' : 'nav-link'
                }
              >
                Dashboard
              </NavLink>
            )}
            
            {isAuthenticated && (
              <NavLink 
                to="/reservations" 
                className={({ isActive }) => 
                  isActive ? 'nav-link-active' : 'nav-link'
                }
              >
                Reservations
              </NavLink>
            )}
            
            <NavLink 
              to="/about" 
              className={({ isActive }) => 
                isActive ? 'nav-link-active' : 'nav-link'
              }
            >
              About
            </NavLink>
          </div>

          {/* Right side - Auth buttons and user info */}
          <div className="flex items-center space-x-4">
            {!isAuthenticated ? (
              <>
                <NavLink 
                  to="/login" 
                  className="btn-primary text-sm px-4 py-2"
                >
                  Login
                </NavLink>
                <NavLink 
                  to="/register" 
                  className="btn-secondary text-sm px-4 py-2"
                >
                  Register
                </NavLink>
                <NavLink 
                  to="/admin-login" 
                  className="text-secondary-600 hover:text-primary-600 text-sm font-medium transition-colors duration-200"
                >
                  Admin
                </NavLink>
              </>
            ) : (
              <div className="flex items-center space-x-4">
                {user?.role === 'admin' && (
                  <NavLink 
                    to="/admin" 
                    className="btn-primary text-sm px-4 py-2"
                  >
                    Admin Panel
                  </NavLink>
                )}
                
                <div className="flex items-center space-x-3">
                  <div className="hidden sm:flex items-center space-x-2">
                    <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                      <span className="text-primary-700 font-medium text-sm">
                        {user?.username?.charAt(0) || user?.admin_name?.charAt(0) || 'U'}
                      </span>
                    </div>
                    <span className="text-secondary-700 text-sm font-medium">
                      {user?.username || user?.admin_name || 'User'}
                    </span>
                  </div>
                  
                  <button 
                    onClick={handleLogout} 
                    className="btn-danger text-sm px-4 py-2"
                  >
                    Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile menu - simplified for now */}
      <div className="md:hidden">
        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 border-t border-secondary-200">
          <NavLink 
            to="/" 
            className={({ isActive }) => 
              isActive ? 'nav-link-active block' : 'nav-link block'
            }
          >
            Home
          </NavLink>
          
          {isAuthenticated && (
            <NavLink 
              to="/dashboard" 
              className={({ isActive }) => 
                isActive ? 'nav-link-active block' : 'nav-link block'
              }
            >
              Dashboard
            </NavLink>
          )}
          
          {isAuthenticated && (
            <NavLink 
              to="/reservations" 
              className={({ isActive }) => 
                isActive ? 'nav-link-active block' : 'nav-link block'
              }
            >
              Reservations
            </NavLink>
          )}
          
          <NavLink 
            to="/about" 
            className={({ isActive }) => 
              isActive ? 'nav-link-active block' : 'nav-link block'
            }
          >
            About
          </NavLink>
        </div>
      </div>
    </nav>
  );
}
