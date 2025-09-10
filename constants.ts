import { Product, User, SiteSettings, Category, Order } from './types';

export const INITIAL_CATEGORIES: Category[] = [
    { id: 'dresses', name: 'Dresses' },
    { id: 'tops', name: 'Tops' },
    { id: 'jeans', name: 'Jeans' },
    { id: 'wigs', name: 'Wigs & Hair' },
    { id: 'accessories', name: 'Accessories' },
    { id: 'mens-fashion', name: 'Men\'s Fashion' },
];

export const INITIAL_PRODUCTS: Product[] = [
    { id: '1', name: 'Elegant Floral Maxi Dress', description: 'A beautiful flowing maxi dress with a vibrant floral pattern, perfect for summer events.', price: 35000, category: 'dresses', imageUrl: 'https://picsum.photos/seed/dress1/600/800' },
    { id: '2', name: 'Classic Silk Blouse', description: 'A timeless silk blouse that adds a touch of sophistication to any outfit.', price: 18000, category: 'tops', imageUrl: 'https://picsum.photos/seed/top1/600/800' },
    { id: '3', name: 'High-Waisted Skinny Jeans', description: 'Comfortable and stylish high-waisted skinny jeans that hug your curves in all the right places.', price: 25000, category: 'jeans', imageUrl: 'https://picsum.photos/seed/jeans1/600/800' },
    { id: '4', name: 'Luxury Brazilian Body Wave Wig', description: '100% virgin human hair wig with a natural look and feel. Can be styled and colored.', price: 150000, category: 'wigs', imageUrl: 'https://picsum.photos/seed/wig1/600/800' },
    { id: '5', name: 'Gold Statement Necklace', description: 'A bold and beautiful gold-plated statement necklace to elevate your look.', price: 12000, category: 'accessories', imageUrl: 'https://picsum.photos/seed/acc1/600/800' },
    { id: '6', name: 'Bohemian Summer Dress', description: 'Light and airy, this bohemian dress is perfect for beach days or casual outings.', price: 28000, category: 'dresses', imageUrl: 'https://picsum.photos/seed/dress2/600/800' },
    { id: '7', name: 'Lace Front Ombre Wig', description: 'Stunning ombre colored lace front wig for a dramatic and fashionable hairstyle.', price: 95000, category: 'wigs', imageUrl: 'https://picsum.photos/seed/wig2/600/800' },
    { id: '8', name: 'Men\'s Slim-Fit Chinos', description: 'Versatile and modern slim-fit chinos for a smart-casual look.', price: 22000, category: 'mens-fashion', imageUrl: 'https://picsum.photos/seed/men1/600/800' },
    { id: '9', name: 'Ripped Denim Jacket', description: 'A trendy ripped denim jacket, a must-have for a cool, casual style.', price: 32000, category: 'tops', imageUrl: 'https://picsum.photos/seed/jacket1/600/800' },
    { id: '10', name: 'Men\'s Graphic Tee', description: 'A soft cotton graphic tee with a unique design.', price: 10000, category: 'mens-fashion', imageUrl: 'https://picsum.photos/seed/men2/600/800' },
];

export const INITIAL_USERS: User[] = [
    { id: '1', firstName: 'Admin', lastName: 'User', email: 'admin@example.com', phone: '08012345678', country: 'Nigeria', role: 'admin', isSuspended: false, isVerified: true, createdAt: '2023-01-01T10:00:00Z' },
    { id: '2', firstName: 'John', lastName: 'Doe', email: 'user@example.com', phone: '08087654321', country: 'Nigeria', role: 'customer', isSuspended: false, isVerified: true, createdAt: '2023-01-15T12:30:00Z' },
    { id: '3', firstName: 'Jane', lastName: 'Smith', email: 'suspended@example.com', phone: '09011223344', country: 'Ghana', role: 'customer', isSuspended: true, isVerified: true, createdAt: '2023-02-20T18:00:00Z' },
];

export const INITIAL_SETTINGS: SiteSettings = {
    siteName: 'Chic Boutique',
    logoUrl: 'https://i.imgur.com/G Nine Nine.png', // A simple placeholder logo
    primaryColor: '#D946EF', // Fuchsia
    secondaryColor: '#A855F7', // Purple
    heroSlider: [
        { id: 'slide1', imageUrl: 'https://picsum.photos/seed/slide1/1400/600', title: 'New Autumn Collection', subtitle: 'Discover the latest trends for this season.' },
        { id: 'slide2', imageUrl: 'https://picsum.photos/seed/slide2/1400/600', title: 'Up to 40% Off Wigs', subtitle: 'Free Shipping On Orders Over ₦25,000' },
        { id: 'slide3', imageUrl: 'https://picsum.photos/seed/slide3/1400/600', title: 'Back-to-School Styles', subtitle: 'Shop the perfect look for the new semester.' },
    ],
    featuredProductIds: ['1', '4', '8', '5'],
    infoSection: [
        { title: 'Free Shipping', text: 'Free shipping on orders over ₦25,000' },
        { title: 'Secure Payment', text: '100% secure payment processing' },
        { title: 'Easy Returns', text: '30-day return policy' },
    ],
    promoBanner: {
        title: 'Up to 40% Off Wigs',
        subtitle: 'Plus, Free Shipping On All Orders Over ₦25,000!',
        buttonText: 'Shop Sale',
    },
    testimonials: [
        { id: '1', name: 'Jessica L.', quote: "Absolutely in love with my new wig! The quality is amazing and it looks so natural. I get compliments everywhere I go.", imageUrl: 'https://picsum.photos/seed/cust1/100/100' },
        { id: '2', name: 'Megan R.', quote: "This has become my favorite dress. The fit is perfect and the fabric is so comfortable. Fast shipping too!", imageUrl: 'https://picsum.photos/seed/cust2/100/100' },
        { id: '3', name: 'Sarah K.', quote: "I've ordered multiple times and I'm always impressed. The clothes are stylish and high-quality. Highly recommend!", imageUrl: 'https://picsum.photos/seed/cust3/100/100' },
    ]
};

export const INITIAL_ORDERS: Order[] = [
    { 
        id: 'ord1', userId: '2', userEmail: 'user@example.com', 
        items: [{ ...INITIAL_PRODUCTS[0], quantity: 1 }], 
        total: 35000, status: 'Delivered', createdAt: '2023-10-15T10:00:00Z', paymentMethod: 'Paystack', 
        shippingAddress: { firstName: 'John', lastName: 'Doe', address: '123 Main St', city: 'Lagos', country: 'Nigeria'} 
    },
    { 
        id: 'ord2', userId: '2', userEmail: 'user@example.com', 
        items: [{ ...INITIAL_PRODUCTS[3], quantity: 1 }, { ...INITIAL_PRODUCTS[4], quantity: 2 }], 
        total: 174000, status: 'Shipped', createdAt: '2023-10-22T14:30:00Z', paymentMethod: 'Pay on Delivery', 
        shippingAddress: { firstName: 'John', lastName: 'Doe', address: '123 Main St', city: 'Lagos', country: 'Nigeria'} 
    },
];

export const COUNTRIES = [
  "Nigeria",
  "Ghana",
  "Kenya",
  "South Africa",
  "Egypt",
  "United Kingdom",
  "United States",
  "Canada",
  "Australia",
  "Germany",
  "France",
  "China",
  "Japan",
  "India",
  "Brazil",
  "United Arab Emirates",
  "Netherlands",
  "Switzerland",
  "Sweden",
  "Norway"
];