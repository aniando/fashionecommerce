import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import { User } from '../types';
import { INITIAL_USERS } from '../constants';

type SignUpData = Omit<User, 'id' | 'role' | 'isSuspended' | 'isVerified' | 'createdAt'>;

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  users: User[];
  login: (email: string, pass: string) => Promise<{ success: boolean; message: string; }>;
  logout: () => void;
  signup: (data: SignUpData, pass: string) => Promise<{ success: boolean, message: string, userId: string | null }>;
  verifyEmail: (userId: string) => Promise<void>;
  toggleSuspendUser: (userId: string) => Promise<void>;
}

// NOTE TO DEVELOPER:
// This context simulates a full authentication flow using localStorage.
// The functions are now async to mimic real API calls to a service like Supabase Auth.

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const FAKE_API_DELAY = 500; // ms

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [users, setUsers] = useState<User[]>(() => {
    try {
      const storedUsers = localStorage.getItem('users');
      return storedUsers ? JSON.parse(storedUsers) : INITIAL_USERS;
    } catch (error) {
      return INITIAL_USERS;
    }
  });

  const [user, setUser] = useState<User | null>(() => {
    try {
      const storedUser = sessionStorage.getItem('authUser');
      return storedUser ? JSON.parse(storedUser) : null;
    } catch (error) {
      return null;
    }
  });

  useEffect(() => {
    localStorage.setItem('users', JSON.stringify(users));
  }, [users]);

  const login = async (email: string, pass: string): Promise<{ success: boolean; message: string; }> => {
    return new Promise(resolve => {
        setTimeout(() => {
            const foundUser = users.find(u => u.email === email);
            
            if (!foundUser) {
                resolve({ success: false, message: 'Invalid email or password.' });
                return;
            }
            if (foundUser.isSuspended) {
                resolve({ success: false, message: 'Your account has been suspended.' });
                return;
            }
            if (!foundUser.isVerified) {
                resolve({ success: false, message: 'Please verify your email before logging in.' });
                return;
            }

            setUser(foundUser);
            sessionStorage.setItem('authUser', JSON.stringify(foundUser));
            resolve({ success: true, message: 'Login successful!' });
        }, FAKE_API_DELAY);
    });
  };

  const logout = () => {
    setUser(null);
    sessionStorage.removeItem('authUser');
  };

  const signup = async (data: SignUpData, pass: string): Promise<{ success: boolean, message: string, userId: string | null }> => {
     return new Promise(resolve => {
        setTimeout(() => {
            if (users.some(u => u.email === data.email)) {
                resolve({ success: false, message: 'An account with this email already exists.', userId: null });
                return;
            }
            const newUser: User = {
              ...data,
              id: String(Date.now()),
              role: 'customer',
              isSuspended: false,
              isVerified: false, 
              createdAt: new Date().toISOString(),
            };
            setUsers(prev => [...prev, newUser]);
            resolve({ success: true, message: 'Signup successful! Please verify your email.', userId: newUser.id });
        }, FAKE_API_DELAY);
     });
  };
  
  const verifyEmail = async (userId: string): Promise<void> => {
    return new Promise(resolve => {
        setTimeout(() => {
            setUsers(prevUsers => prevUsers.map(u => 
              u.id === userId ? { ...u, isVerified: true } : u
            ));
            resolve();
        }, FAKE_API_DELAY);
    });
  };
  
  const toggleSuspendUser = async (userId: string): Promise<void> => {
     return new Promise(resolve => {
        setTimeout(() => {
            setUsers(prevUsers => prevUsers.map(u => 
              u.id === userId ? { ...u, isSuspended: !u.isSuspended } : u
            ));
            resolve();
        }, FAKE_API_DELAY);
    });
  };


  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, users, login, logout, signup, verifyEmail, toggleSuspendUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
