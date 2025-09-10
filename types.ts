export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  imageUrl: string;
}

export interface Category {
    id: string;
    name: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  country: string;
  role: 'admin' | 'customer';
  isSuspended: boolean;
  isVerified: boolean;
  createdAt: string;
}

export interface SiteSettings {
    siteName: string;
    logoUrl: string;
    primaryColor: string;
    secondaryColor: string;
    heroSlider: { id: string; imageUrl: string; title: string; subtitle: string; }[];
    featuredProductIds: string[];
    infoSection: { title: string; text: string; }[];
    promoBanner: { title: string; subtitle: string; buttonText: string; };
    testimonials: { id: string; name: string; quote: string; imageUrl: string; }[];
}

export interface Order {
    id: string;
    userId: string;
    userEmail: string;
    items: CartItem[];
    total: number;
    status: 'Pending' | 'Shipped' | 'Delivered' | 'Cancelled';
    createdAt: string;
    paymentMethod: 'Paystack' | 'Pay on Delivery';
    shippingAddress: {
        firstName: string;
        lastName: string;
        address: string;
        city: string;
        country: string;
    };
}
