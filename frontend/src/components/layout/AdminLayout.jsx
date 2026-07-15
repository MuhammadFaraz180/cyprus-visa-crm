import { Link, useLocation, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { FiHome, FiUsers, FiBookOpen, FiFileText, FiMessageSquare, FiSettings, FiLogOut, FiMenu, FiX, FiUser } from 'react-icons/fi';
import { useState } from 'react';

const AdminLayout = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const links = [
    { to: '/admin', icon: <FiHome />, name: 'Dashboard', exact: true },
    { to: '/admin/leads', icon: <FiUsers />, name: 'Leads' },
    { to: '/admin/agents', icon: <FiUser />, name: 'Agents' },
    { to: '/admin/universities', icon: <FiBookOpen />, name: 'Universities' },
    { to: '/admin/blogs', icon: <FiFileText />, name: 'Blogs' },
    { to: '/admin/testimonials', icon: <FiMessageSquare />, name: 'Testimonials' },
    { to: '/admin/contacts', icon: <FiMessageSquare />, name: 'Contacts' },
    { to: '/admin/settings', icon: <FiSettings />, name: 'Settings' },
  ];

  const isActive = (path, exact) => exact ? location.pathname === path : location.pathname.startsWith(path);

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login');
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Mobile overlay */}
      {sidebarOpen && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-primary-800 text-white transform transition-transform duration-200 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="p-6 border-b border-primary-700">
          <h2 className="text-lg font-bold">Admin Panel</h2>
          <p className="text-primary-200 text-sm">Study Cyprus CRM</p>
        </div>
        <nav className="p-4 space-y-1">
          {links.map(link => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition ${isActive(link.to, link.exact) ? 'bg-primary-700 text-white' : 'text-primary-200 hover:bg-primary-700'}`}
            >
              {link.icon} {link.name}
            </Link>
          ))}
        </nav>
        <div className="absolute bottom-0 w-full p-4 border-t border-primary-700">
          <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-primary-200 hover:bg-primary-700 w-full">
            <FiLogOut /> Logout
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white shadow-sm px-6 py-4 flex items-center justify-between">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 text-gray-600"><FiMenu className="h-6 w-6" /></button>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center text-white text-sm font-bold">{user?.name?.charAt(0) || 'A'}</div>
            <div>
              <p className="text-sm font-medium text-gray-800">{user?.name}</p>
              <p className="text-xs text-gray-500 capitalize">{user?.role?.replace('_', ' ')}</p>
            </div>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
