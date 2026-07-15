import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { FiHome, FiUsers, FiLogOut } from 'react-icons/fi';
import { useState } from 'react';

const AgentLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/agent/login');
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <aside className="w-64 bg-primary-800 text-white flex flex-col">
        <div className="p-6 border-b border-primary-700">
          <h2 className="text-lg font-bold">Agent Panel</h2>
          <p className="text-primary-200 text-sm">Study Cyprus</p>
        </div>
        <nav className="p-4 space-y-1 flex-1">
          <Link to="/agent" className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-primary-200 hover:bg-primary-700">
            <FiHome /> Dashboard
          </Link>
          <Link to="/agent/leads" className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-primary-200 hover:bg-primary-700">
            <FiUsers /> My Leads
          </Link>
        </nav>
        <div className="p-4 border-t border-primary-700">
          <div className="flex items-center gap-3 mb-3 px-2">
            <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center text-sm font-bold">{user?.name?.charAt(0)}</div>
            <span className="text-sm">{user?.name}</span>
          </div>
          <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-primary-200 hover:bg-primary-700 w-full">
            <FiLogOut /> Logout
          </button>
        </div>
      </aside>
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white shadow-sm px-6 py-4">
          <h1 className="text-lg font-semibold text-gray-800">Welcome, {user?.name}</h1>
        </header>
        <main className="flex-1 overflow-y-auto p-6"><Outlet /></main>
      </div>
    </div>
  );
};

export default AgentLayout;
