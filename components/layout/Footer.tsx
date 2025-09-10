
import React from 'react';
import { Link } from 'react-router-dom';
import { useSettings } from '../../context/SettingsContext';
import { useAuth } from '../../context/AuthContext';

const Footer: React.FC = () => {
    const { settings } = useSettings();
    const { isAuthenticated } = useAuth();

    return (
        <footer className="bg-gray-800 text-white">
            <div className="container mx-auto px-6 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div>
                        <h3 className="text-xl font-bold mb-4">{settings.siteName}</h3>
                        <p className="text-gray-400">Your one-stop shop for the latest trends in fashion. Quality and style delivered to your doorstep.</p>
                    </div>
                    <div>
                        <h3 className="font-bold mb-4">Quick Links</h3>
                        <ul>
                            <li className="mb-2"><Link to="/about" className="hover:text-primary transition-colors">About Us</Link></li>
                            <li className="mb-2"><Link to="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
                            <li className="mb-2"><Link to="/shop" className="hover:text-primary transition-colors">Shop</Link></li>
                             {isAuthenticated && <li className="mb-2"><Link to="/user/profile" className="hover:text-primary transition-colors">My Account</Link></li>}
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-bold mb-4">Customer Service</h3>
                        <ul>
                            <li className="mb-2"><a href="#" className="hover:text-primary transition-colors">FAQ</a></li>
                            <li className="mb-2"><a href="#" className="hover:text-primary transition-colors">Shipping & Returns</a></li>
                            <li className="mb-2"><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-bold mb-4">Newsletter</h3>
                        <p className="text-gray-400 mb-4">Subscribe to get the latest on sales, new releases and more.</p>
                        <form>
                            <div className="flex">
                                <input type="email" placeholder="Your email" className="w-full px-4 py-2 text-gray-800 rounded-l-md focus:outline-none" />
                                <button type="submit" className="bg-primary px-4 py-2 rounded-r-md hover:bg-primary-dark transition-colors">Subscribe</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
            <div className="bg-gray-900 py-4">
                <p className="text-center text-gray-500 text-sm">© {new Date().getFullYear()} {settings.siteName}. All Rights Reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
