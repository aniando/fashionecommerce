
import React, { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useSettings } from '../../context/SettingsContext';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { ShoppingCartIcon, UserIcon, MenuIcon, CloseIcon } from '../common/Icons';

const Header: React.FC = () => {
    const { settings } = useSettings();
    const { user, isAuthenticated, logout } = useAuth();
    const { cartCount } = useCart();
    const navigate = useNavigate();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
    const userMenuRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
                setIsUserMenuOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const handleLogout = () => {
        logout();
        setIsUserMenuOpen(false);
        navigate('/');
    };
    
    const activeLinkStyle = {
        color: settings.primaryColor,
        textDecoration: 'underline',
    };

    const navLinks = (
        <>
            <NavLink to="/" className="py-2 px-4 hover:text-primary transition-colors" style={({ isActive }) => isActive ? activeLinkStyle : {}}>Home</NavLink>
            <NavLink to="/shop" className="py-2 px-4 hover:text-primary transition-colors" style={({ isActive }) => isActive ? activeLinkStyle : {}}>Shop</NavLink>
            <NavLink to="/about" className="py-2 px-4 hover:text-primary transition-colors" style={({ isActive }) => isActive ? activeLinkStyle : {}}>About</NavLink>
            <NavLink to="/contact" className="py-2 px-4 hover:text-primary transition-colors" style={({ isActive }) => isActive ? activeLinkStyle : {}}>Contact</NavLink>
            {user?.role === 'admin' && <NavLink to="/admin" className="py-2 px-4 hover:text-primary transition-colors" style={({ isActive }) => isActive ? activeLinkStyle : {}}>Admin</NavLink>}
        </>
    );

    return (
        <header className="bg-white shadow-md sticky top-0 z-40 transition-all duration-300 animate-fade-in-down">
            <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                <Link to="/" className="flex items-center space-x-2">
                    <img src={settings.logoUrl} alt={`${settings.siteName} Logo`} className="h-10 w-auto" />
                    <span className="text-2xl font-bold text-gray-800">{settings.siteName}</span>
                </Link>

                <nav className="hidden md:flex items-center space-x-4 font-semibold text-gray-600">
                    {navLinks}
                </nav>

                <div className="flex items-center space-x-4">
                    <Link to="/cart" className="relative text-gray-600 hover:text-primary transition-colors">
                        <ShoppingCartIcon className="h-6 w-6" />
                        {cartCount > 0 && (
                            <span className="absolute -top-2 -right-2 bg-primary text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">{cartCount}</span>
                        )}
                    </Link>
                    <div className="relative" ref={userMenuRef}>
                         <button type="button" onClick={() => setIsUserMenuOpen(prev => !prev)}>
                            <UserIcon className="h-6 w-6 cursor-pointer text-gray-600 hover:text-primary transition-colors" />
                         </button>
                         <div className={`absolute right-0 mt-2 w-48 bg-white rounded-md shadow-xl z-20 ${isUserMenuOpen ? 'block' : 'hidden'}`}>
                            {isAuthenticated ? (
                                <>
                                    <p className="px-4 py-2 text-sm text-gray-700">Hello, {user?.firstName}</p>
                                    <Link to="/user/profile" onClick={() => setIsUserMenuOpen(false)} className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-primary hover:text-white">My Account</Link>
                                    <button onClick={handleLogout} className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-primary hover:text-white">Logout</button>
                                </>
                            ) : (
                                <>
                                    <Link to="/login" onClick={() => setIsUserMenuOpen(false)} className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary hover:text-white">Login</Link>
                                    <Link to="/signup" onClick={() => setIsUserMenuOpen(false)} className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary hover:text-white">Sign Up</Link>
                                </>
                            )}
                         </div>
                    </div>
                    <div className="md:hidden">
                        <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
                            {isMenuOpen ? <CloseIcon className="h-6 w-6"/> : <MenuIcon className="h-6 w-6"/>}
                        </button>
                    </div>
                </div>
            </div>
            {isMenuOpen && (
                <div className="md:hidden bg-white py-4">
                    <nav className="flex flex-col items-center space-y-2 font-semibold text-gray-600">
                        {navLinks}
                    </nav>
                </div>
            )}
        </header>
    );
};

export default Header;
