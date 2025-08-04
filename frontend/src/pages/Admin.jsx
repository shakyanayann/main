import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { FaUsers, FaCalendarAlt, FaCog, FaSignOutAlt, FaBars, FaTimes, FaHome, FaSearch } from 'react-icons/fa';
import { FiUserPlus, FiEdit, FiTrash2, FiCheck, FiX, FiPlus, FiUser, FiBarChart2, FiGrid } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

// Mock data - replace with actual API calls
const mockUsers = [
  { id: 1, name: 'John Doe', email: 'john@example.com', role: 'user', status: 'active' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'user', status: 'active' },
  { id: 3, name: 'Admin User', email: 'admin@example.com', role: 'admin', status: 'active' },
];

const mockReservations = [
  { id: 1, user: 'John Doe', date: '2025-08-10', time: '19:00', guests: 4, status: 'confirmed' },
  { id: 2, user: 'Jane Smith', date: '2025-08-12', time: '20:00', guests: 2, status: 'pending' },
];

const Admin = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [users, setUsers] = useState(mockUsers);
  const [reservations, setReservations] = useState(mockReservations);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { user: currentUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Stats data
  const stats = [
    { name: 'Total Users', value: users.length, icon: FaUsers, change: '+12%', changeType: 'increase' },
    { name: 'Active Reservations', value: reservations.filter(r => r.status === 'confirmed').length, icon: FaCalendarAlt, change: '+5%', changeType: 'increase' },
    { name: 'Pending Approvals', value: reservations.filter(r => r.status === 'pending').length, icon: FiCheck, change: '-2%', changeType: 'decrease' },
    { name: 'Tables Available', value: '12/20', icon: FiGrid, change: '3%', changeType: 'increase' },
  ];

  // Toggle sidebar on mobile
  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userRole');
    localStorage.removeItem('adminData');
    navigate('/admin-login');
  };

  // Filter users based on search term
  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Toggle user status
  const toggleUserStatus = (userId) => {
    setUsers(users.map(user => 
      user.id === userId 
        ? { ...user, status: user.status === 'active' ? 'inactive' : 'active' } 
        : user
    ));
  };

  // Toggle reservation status
  const toggleReservationStatus = (reservationId) => {
    setReservations(reservations.map(reservation => 
      reservation.id === reservationId 
        ? { ...reservation, status: reservation.status === 'confirmed' ? 'cancelled' : 'confirmed' } 
        : reservation
    ));
  };

  // Navigation items
  const navItems = [
    { id: 'dashboard', icon: <FiBarChart2 className="w-5 h-5" />, label: 'Dashboard' },
    { id: 'users', icon: <FaUsers className="w-5 h-5" />, label: 'Users' },
    { id: 'reservations', icon: <FaCalendarAlt className="w-5 h-5" />, label: 'Reservations' },
    { id: 'settings', icon: <FaCog className="w-5 h-5" />, label: 'Settings' },
  ];

  // Set active tab based on URL
  useEffect(() => {
    const path = location.pathname.split('/').pop();
    if (path === 'admin' || !path) {
      setActiveTab('users');
    } else {
      setActiveTab(path);
    }
  }, [location]);

  return (
    <div className="min-h-screen bg-secondary-50">
      {/* Mobile menu button */}
      <button
        onClick={toggleSidebar}
        className="md:hidden fixed top-4 left-4 z-50 p-2 rounded-full bg-white shadow-md text-primary-600 hover:bg-primary-50 focus:outline-none focus:ring-2 focus:ring-primary-500"
      >
        {isSidebarOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
      </button>

      {/* Sidebar */}
      <AnimatePresence>
        {(isSidebarOpen || window.innerWidth >= 768) && (
          <motion.div
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed md:relative z-40 w-72 bg-gradient-to-b from-primary-700 to-primary-800 text-white shadow-xl h-full"
          >
            <div className="flex flex-col h-full">
              <div className="p-6 border-b border-primary-600">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                    <FiUser className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h1 className="text-xl font-bold">Admin Panel</h1>
                    <p className="text-xs text-primary-200">Restaurant Management</p>
                  </div>
                </div>
              </div>
              
              {/* User Profile */}
              <div className="p-4 border-b border-primary-600">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-primary-500 flex items-center justify-center text-white font-medium">
                    {currentUser?.name?.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{currentUser?.name || 'Admin User'}</p>
                    <p className="text-xs text-primary-200 truncate">{currentUser?.email || 'admin@example.com'}</p>
                  </div>
                </div>
              </div>
              
              {/* Navigation */}
              <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`flex items-center w-full px-4 py-3 text-left rounded-lg transition-all ${
                      activeTab === item.id
                        ? 'bg-white/10 text-white shadow-md'
                        : 'text-primary-100 hover:bg-white/5'
                    }`}
                  >
                    <span className="text-primary-200">{item.icon}</span>
                    <span className="ml-3">{item.label}</span>
                  </button>
                ))}
              </nav>
              
              {/* Footer */}
              <div className="p-4 border-t border-primary-600">
                <button
                  onClick={handleLogout}
                  className="flex items-center w-full px-4 py-3 text-left text-primary-100 hover:bg-white/5 rounded-lg transition-colors group"
                >
                  <FaSignOutAlt className="text-primary-200 group-hover:text-white transition-colors" />
                  <span className="ml-3">Logout</span>
                </button>
                <div className="mt-2 text-xs text-center text-primary-300">
                  v1.0.0
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main content */}
      <div className="flex-1 overflow-auto">
        <div className="p-6">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-800">
              {activeTab === 'users' && 'User Management'}
              {activeTab === 'reservations' && 'Reservations'}
              {activeTab === 'settings' && 'System Settings'}
            </h2>
            <p className="text-gray-600">
              {activeTab === 'users' && 'Manage user accounts and permissions'}
              {activeTab === 'reservations' && 'View and manage all reservations'}
              {activeTab === 'settings' && 'Configure system settings'}
            </p>
          </div>

          {/* Content based on active tab */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            {activeTab === 'users' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <div className="relative w-64">
                    <input
                      type="text"
                      placeholder="Search users..."
                      className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <svg
                      className="absolute left-3 top-2.5 h-5 w-5 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                      />
                    </svg>
                  </div>
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                    Add New User
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Role</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {filteredUsers.map((user) => (
                        <tr key={user.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="flex-shrink-0 h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                                <span className="text-blue-600 font-medium">
                                  {user.name.split(' ').map(n => n[0]).join('')}
                                </span>
                              </div>
                              <div className="ml-4">
                                <div className="text-sm font-medium text-gray-900">{user.name}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.email}</td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                              user.role === 'admin' 
                                ? 'bg-purple-100 text-purple-800' 
                                : 'bg-green-100 text-green-800'
                            }`}>
                              {user.role}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                              user.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                            }`}>
                              {user.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <button className="text-blue-600 hover:text-blue-900 mr-3">Edit</button>
                            <button 
                              className={`${
                                user.status === 'active' ? 'text-red-600 hover:text-red-900' : 'text-green-600 hover:text-green-900'
                              }`}
                              onClick={() => toggleUserStatus(user.id)}
                            >
                              {user.status === 'active' ? 'Deactivate' : 'Activate'}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'reservations' && (
              <div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h3 className="text-sm font-medium text-gray-500">Total Reservations</h3>
                    <p className="text-2xl font-bold text-gray-900">{reservations.length}</p>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <h3 className="text-sm font-medium text-gray-500">Confirmed</h3>
                    <p className="text-2xl font-bold text-gray-900">
                      {reservations.filter(r => r.status === 'confirmed').length}
                    </p>
                  </div>
                  <div className="bg-yellow-50 p-4 rounded-lg">
                    <h3 className="text-sm font-medium text-gray-500">Pending</h3>
                    <p className="text-2xl font-bold text-gray-900">
                      {reservations.filter(r => r.status === 'pending').length}
                    </p>
                  </div>
                  <div className="bg-red-50 p-4 rounded-lg">
                    <h3 className="text-sm font-medium text-gray-500">Cancelled</h3>
                    <p className="text-2xl font-bold text-gray-900">
                      {reservations.filter(r => r.status === 'cancelled').length}
                    </p>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date & Time</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Guests</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {reservations.map((reservation) => (
                        <tr key={reservation.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            #{reservation.id}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {reservation.user}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {new Date(reservation.date).toLocaleDateString()} at {reservation.time}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {reservation.guests} {reservation.guests === 1 ? 'guest' : 'guests'}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                              reservation.status === 'confirmed' 
                                ? 'bg-green-100 text-green-800' 
                                : reservation.status === 'pending'
                                ? 'bg-yellow-100 text-yellow-800'
                                : 'bg-red-100 text-red-800'
                            }`}>
                              {reservation.status.charAt(0).toUpperCase() + reservation.status.slice(1)}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <button 
                              className={`mr-3 ${
                                reservation.status === 'confirmed' 
                                  ? 'text-yellow-600 hover:text-yellow-900' 
                                  : 'text-green-600 hover:text-green-900'
                              }`}
                              onClick={() => toggleReservationStatus(reservation.id)}
                            >
                              {reservation.status === 'confirmed' ? 'Mark as Pending' : 'Confirm'}
                            </button>
                            <button className="text-red-600 hover:text-red-900">Cancel</button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'settings' && (
              <div>
                <div className="bg-white shadow overflow-hidden sm:rounded-lg">
                  <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
                    <h3 className="text-lg leading-6 font-medium text-gray-900">System Settings</h3>
                    <p className="mt-1 max-w-2xl text-sm text-gray-500">
                      Configure your restaurant's settings and preferences.
                    </p>
                  </div>
                  <div className="px-4 py-5 sm:p-6">
                    <div className="space-y-6">
                      <div>
                        <label htmlFor="restaurant-name" className="block text-sm font-medium text-gray-700">
                          Restaurant Name
                        </label>
                        <div className="mt-1">
                          <input
                            type="text"
                            name="restaurant-name"
                            id="restaurant-name"
                            className="shadow-sm focus:ring-blue-500 focus:border-blue-500 block w-full sm:text-sm border-gray-300 rounded-md"
                            placeholder="Your Restaurant Name"
                            defaultValue="Gourmet Delight"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="opening-hours" className="block text-sm font-medium text-gray-700">
                          Opening Hours
                        </label>
                        <div className="mt-1 flex rounded-md shadow-sm">
                          <input
                            type="time"
                            name="opening-time"
                            id="opening-time"
                            className="focus:ring-blue-500 focus:border-blue-500 flex-1 block w-full rounded-none rounded-l-md sm:text-sm border-gray-300"
                            defaultValue="11:00"
                          />
                          <span className="inline-flex items-center px-3 rounded-r-md border border-l-0 border-gray-300 bg-gray-50 text-gray-500 text-sm">
                            to
                          </span>
                          <input
                            type="time"
                            name="closing-time"
                            id="closing-time"
                            className="focus:ring-blue-500 focus:border-blue-500 flex-1 block w-full rounded-none rounded-r-md sm:text-sm border-gray-300"
                            defaultValue="23:00"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700">
                          Table Configuration
                        </label>
                        <div className="mt-2 grid grid-cols-1 md:grid-cols-3 gap-4">
                          {[2, 4, 6].map((size) => (
                            <div key={size} className="border rounded-md p-4">
                              <div className="flex justify-between items-center">
                                <span className="text-sm font-medium text-gray-700">
                                  {size}-person tables
                                </span>
                                <input
                                  type="number"
                                  min="0"
                                  className="w-20 px-2 py-1 border border-gray-300 rounded-md text-sm"
                                  placeholder="0"
                                  defaultValue={size * 2}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="pt-4 border-t border-gray-200">
                        <div className="flex justify-end">
                          <button
                            type="button"
                            className="bg-gray-200 border border-transparent rounded-md shadow-sm py-2 px-4 inline-flex justify-center text-sm font-medium text-gray-700 hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 mr-3"
                          >
                            Cancel
                          </button>
                          <button
                            type="submit"
                            className="ml-3 inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                          >
                            Save Changes
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
