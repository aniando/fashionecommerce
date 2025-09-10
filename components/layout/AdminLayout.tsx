import React, { ReactNode, useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useSettings } from '../../context/SettingsContext';
import { useAuth } from '../../context/AuthContext';
import { MenuIcon, DashboardIcon, ProductIcon, OrderIcon, UserIcon, AnalyticsIcon, SettingsIcon } from '../common/Icons';

interface AdminLayoutProps {
  children: ReactNode;
}

const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  const { settings } = useSettings();
  const { logout } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  
  const activeLinkStyle = {
    backgroundColor: settings.primaryColor,
    color: 'white',
  };

  const NavItem = ({ to, icon, label }: { to: string; icon: React.ReactNode; label: string }) => (
    <NavLink 
      to={to} 
      end={to === "/admin"}
      className="flex items-center py-2.5 px-4 rounded transition duration-200 hover:bg-primary hover:text-white"
      style={({ isActive }) => isActive ? activeLinkStyle : {}}
    >
      {icon}
      <span className={`ml-3 transition-opacity duration-200 ${!isSidebarOpen && 'opacity-0 hidden'}`}>{label}</span>
    </NavLink>
  );

  return (
    <div className="flex h-screen bg-gray-100">
      <aside className={`bg-gray-800 text-white flex flex-col transition-all duration-300 ${isSidebarOpen ? 'w-64' : 'w-20'}`}>
        <div className="p-4 border-b border-gray-700 flex items-center h-16">
            <Link to="/admin">
                <img src={settings.logoUrl} alt="Logo" className="h-8 w-8 rounded-full" />
            </Link>
            <Link to="/admin" className={`text-2xl font-bold ml-2 transition-opacity duration-200 ${!isSidebarOpen && 'opacity-0 hidden'}`}>
              Admin
            </Link>
        </div>
        <nav className="flex-grow p-4 space-y-2">
            <NavItem to="/admin" icon={<DashboardIcon className="h-6 w-6" />} label="Dashboard" />
            <NavItem to="/admin/products" icon={<ProductIcon className="h-6 w-6" />} label="Products" />
            <NavItem to="/admin/orders" icon={<OrderIcon className="h-6 w-6" />} label="Orders" />
            <NavItem to="/admin/users" icon={<UserIcon className="h-6 w-6" />} label="Users" />
            <NavItem to="/admin/analytics" icon={<AnalyticsIcon className="h-6 w-6" />} label="Analytics" />
            <NavItem to="/admin/settings" icon={<SettingsIcon className="h-6 w-6" />} label="Settings" />
        </nav>
        <div className="p-4 border-t border-gray-700">
            <Link to="/" className={`block text-center w-full py-2.5 px-4 rounded transition duration-200 bg-gray-700 hover:bg-gray-600 mb-2 ${!isSidebarOpen && 'hidden'}`}>View Site</Link>
            <button onClick={logout} className={`w-full py-2.5 px-4 rounded transition duration-200 bg-secondary hover:bg-secondary-dark ${!isSidebarOpen && 'hidden'}`}>Logout</button>
        </div>
      </aside>
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white shadow h-16 flex items-center justify-between px-6">
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="text-gray-600 hover:text-primary focus:outline-none">
            <MenuIcon className="h-6 w-6" />
          </button>
          <h1 className="text-2xl font-semibold text-gray-800">Admin Panel</h1>
        </header>
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-200 p-6">
          {children}
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;