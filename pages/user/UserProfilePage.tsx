
import React from 'react';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/common/Button';

const UserProfilePage: React.FC = () => {
    const { user } = useAuth();

    if (!user) {
        return <div>Loading user profile...</div>;
    }

    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-6 border-b pb-4">Profile Settings</h1>
            <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">First Name</label>
                        <p className="mt-1 p-3 bg-gray-100 rounded-md">{user.firstName}</p>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Last Name</label>
                        <p className="mt-1 p-3 bg-gray-100 rounded-md">{user.lastName}</p>
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Email</label>
                    <p className="mt-1 p-3 bg-gray-100 rounded-md">{user.email}</p>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Phone</label>
                    <p className="mt-1 p-3 bg-gray-100 rounded-md">{user.phone}</p>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Country</label>
                    <p className="mt-1 p-3 bg-gray-100 rounded-md">{user.country}</p>
                </div>
                 <div className="pt-4">
                     <Button variant="secondary" disabled>Edit Profile (Coming Soon)</Button>
                 </div>
            </div>
        </div>
    );
};

export default UserProfilePage;
