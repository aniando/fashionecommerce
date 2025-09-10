
import React from 'react';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import { useEffect } from 'react';

import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { ProductProvider } from './context/ProductContext';
import { SettingsProvider, useSettings } from './context/SettingsContext';
import { OrderProvider } from './context/OrderContext';

import HomePage from './pages/HomePage';
import ShopPage from './pages/ShopPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import LoginPage from './pages/LoginPage';
import SignUpPage from './pages/SignUpPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import VerifyEmailPage from './pages/VerifyEmailPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminProductsPage from './pages/admin/AdminProductsPage';
import AdminUsersPage from './pages/admin/AdminUsersPage';
import AdminSettingsPage from './pages/admin/AdminSettingsPage';
import AdminAnalyticsPage from './pages/admin/AdminAnalyticsPage';
import AdminOrdersPage from './pages/admin/AdminOrdersPage';
import UserProfilePage from './pages/user/UserProfilePage';
import UserOrdersPage from './pages/user/UserOrdersPage';
import UserOrderDetailPage from './pages/user/UserOrderDetailPage';

import ProtectedRoute from './components/auth/ProtectedRoute';
import AdminRoute from './components/auth/AdminRoute';
import MainLayout from './components/layout/MainLayout';
import AdminLayout from './components/layout/AdminLayout';
import UserDashboardLayout from './components/layout/UserDashboardLayout';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const ThemedApp = () => {
    const { settings } = useSettings();

    useEffect(() => {
        document.title = settings.siteName;
        const root = document.documentElement;
        root.style.setProperty('--color-primary', settings.primaryColor);
        root.style.setProperty('--color-secondary', settings.secondaryColor);
        
        const styleId = 'dynamic-tailwind-colors';
        let styleTag = document.getElementById(styleId);
        if (!styleTag) {
            styleTag = document.createElement('style');
            styleTag.id = styleId;
            document.head.appendChild(styleTag);
        }
        styleTag.innerHTML = `
          .bg-primary { background-color: ${settings.primaryColor}; }
          .text-primary { color: ${settings.primaryColor}; }
          .border-primary { border-color: ${settings.primaryColor}; }
          .hover\\:bg-primary-dark:hover { filter: brightness(90%); }
          .focus\\:ring-primary:focus { --tw-ring-color: ${settings.primaryColor}; }
          .bg-secondary { background-color: ${settings.secondaryColor}; }
          .text-secondary { color: ${settings.secondaryColor}; }
          .border-secondary { border-color: ${settings.secondaryColor}; }
          .hover\\:bg-secondary-dark:hover { filter: brightness(90%); }
          .focus\\:ring-secondary:focus { --tw-ring-color: ${settings.secondaryColor}; }
        `;
    }, [settings.siteName, settings.primaryColor, settings.secondaryColor]);

    return (
        <HashRouter>
            <ScrollToTop />
            <Routes>
                <Route path="/login" element={<LoginPage />} />
                <Route path="/signup" element={<SignUpPage />} />
                <Route path="/verify-email" element={<VerifyEmailPage />} />

                <Route path="/admin/*" element={
                    <AdminRoute>
                        <AdminLayout>
                            <Routes>
                                <Route path="/" element={<AdminDashboardPage />} />
                                <Route path="/products" element={<AdminProductsPage />} />
                                <Route path="/orders" element={<AdminOrdersPage />} />
                                <Route path="/users" element={<AdminUsersPage />} />
                                <Route path="/settings" element={<AdminSettingsPage />} />
                                <Route path="/analytics" element={<AdminAnalyticsPage />} />
                            </Routes>
                        </AdminLayout>
                    </AdminRoute>
                } />

                <Route path="/*" element={
                    <MainLayout>
                        <Routes>
                            <Route path="/" element={<HomePage />} />
                            <Route path="/shop" element={<ShopPage />} />
                            <Route path="/shop/:category" element={<ShopPage />} />
                            <Route path="/product/:id" element={<ProductDetailPage />} />
                            <Route path="/cart" element={<CartPage />} />
                            <Route path="/about" element={<AboutPage />} />
                            <Route path="/contact" element={<ContactPage />} />
                            <Route path="/checkout" element={<ProtectedRoute><CheckoutPage /></ProtectedRoute>} />
                            
                            <Route path="/user/*" element={
                                <ProtectedRoute>
                                    <UserDashboardLayout>
                                        <Routes>
                                            <Route path="/profile" element={<UserProfilePage />} />
                                            <Route path="/orders" element={<UserOrdersPage />} />
                                            <Route path="/orders/:id" element={<UserOrderDetailPage />} />
                                        </Routes>
                                    </UserDashboardLayout>
                                </ProtectedRoute>
                            } />
                        </Routes>
                    </MainLayout>
                } />
            </Routes>
        </HashRouter>
    );
}

const App = () => {
    return (
        <SettingsProvider>
            <AuthProvider>
                <ProductProvider>
                    <OrderProvider>
                        <CartProvider>
                            <ThemedApp />
                        </CartProvider>
                    </OrderProvider>
                </ProductProvider>
            </AuthProvider>
        </SettingsProvider>
    );
};

export default App;
