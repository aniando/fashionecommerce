
import React, { ReactNode } from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useSettings } from '../../context/SettingsContext';
import { UserIcon, ClipboardListIcon } from '../common/Icons';

const UserDashboardLayout: React.FC<{ children: ReactNode }> = ({ children }) => {
    const { user } = useAuth();
    const { settings } = useSettings();

    const activeLinkStyle = {
        backgroundColor: settings.primaryColor,
        color: 'white',
    };

    return (
        <div className="container mx-auto px-6 py-12">
            <div className="flex flex-col md:flex-row gap-8">
                {/* Sidebar */}
                <aside className="md:w-1/4 lg:w-1/5">
                    <div className="bg-white p-6 rounded-lg shadow-md">
                        <div className="text-center mb-6">
                            <h2 className="text-xl font-bold">{user?.firstName} {user?.lastName}</h2>
                            <p className="text-sm text-gray-500">{user?.email}</p>
                        </div>
                        <nav className="space-y-2">
                            <NavLink 
                                to="/user/profile" 
                                className="flex items-center py-2.5 px-4 rounded transition duration-200 hover:bg-gray-200 text-gray-700 hover:text-gray-900"
                                style={({ isActive }) => isActive ? activeLinkStyle : {}}
                            >
                                <UserIcon className="h-5 w-5 mr-3" />
                                Profile Settings
                            </NavLink>
                            <NavLink 
                                to="/user/orders" 
                                className="flex items-center py-2.5 px-4 rounded transition duration-200 hover:bg-gray-200 text-gray-700 hover:text-gray-900"
                                style={({ isActive }) => isActive ? activeLinkStyle : {}}
                            >
                                <ClipboardListIcon className="h-5 w-5 mr-3" />
                                Order History
                            </NavLink>
                        </nav>
                    </div>
                </aside>
                {/* Main Content */}
                <main className="flex-1">
                    <div className="bg-white p-6 md:p-8 rounded-lg shadow-md min-h-[50vh]">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default UserDashboardLayout;
