import React, { useState, useMemo } from 'react';
import { useAuth } from '../../context/AuthContext';

const AdminUsersPage: React.FC = () => {
  const { users, toggleSuspendUser } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredUsers = useMemo(() => {
    if (!searchQuery) {
      return users;
    }
    return users.filter(user =>
      user.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [users, searchQuery]);

  return (
    <div className="container mx-auto">
      <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
        <h1 className="text-3xl font-bold text-gray-800">Manage Users</h1>
        <input
          type="text"
          placeholder="Search by name or email..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full max-w-xs p-2 border rounded-md"
        />
      </div>
      <div className="bg-white p-6 rounded-lg shadow-md overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b">
              <th className="p-3">Name</th>
              <th className="p-3">Email / Phone</th>
              <th className="p-3">Country</th>
              <th className="p-3">Joined On</th>
              <th className="p-3">Status</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map(user => (
              <tr key={user.id} className="border-b hover:bg-gray-50">
                <td className="p-3">{user.firstName} {user.lastName}</td>
                <td className="p-3">
                    <div>{user.email}</div>
                    <div className="text-xs text-gray-500">{user.phone}</div>
                </td>
                <td className="p-3">{user.country}</td>
                <td className="p-3">{new Date(user.createdAt).toLocaleDateString()}</td>
                <td className="p-3">
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${user.isSuspended ? 'bg-red-200 text-red-800' : 'bg-green-200 text-green-800'}`}>
                    {user.isSuspended ? 'Suspended' : 'Active'}
                  </span>
                   {!user.isVerified && (
                     <span className="ml-2 px-2 py-1 text-xs font-semibold rounded-full bg-yellow-200 text-yellow-800">
                        Unverified
                    </span>
                   )}
                </td>
                <td className="p-3">
                  {user.role !== 'admin' && (
                     <button 
                        onClick={() => toggleSuspendUser(user.id)} 
                        className={`font-medium ${user.isSuspended ? 'text-green-600 hover:underline' : 'text-red-600 hover:underline'}`}
                     >
                        {user.isSuspended ? 'Unsuspend' : 'Suspend'}
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminUsersPage;