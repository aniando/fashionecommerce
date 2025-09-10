import React from 'react';
import { Link } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import { useSettings } from '../context/SettingsContext';
import { formatCurrency } from '../utils/formatCurrency';

import HeroSlider from '../components/home/HeroSlider';
import ProductCard from '../components/products/ProductCard';
import Modal from '../components/common/Modal';
import { Product } from '../types';
import Button from '../components/common/Button';

const HomePage: React.FC = () => {
    const { products, categories } = useProducts();
    const { settings } = useSettings();
    const [quickViewProduct, setQuickViewProduct] = React.useState<Product | null>(null);

    const featuredProducts = products.filter(p => settings.featuredProductIds.includes(p.id));

    return (
        <div className="bg-gray-50">
            <HeroSlider />
            
            {/* Info Section */}
            <section className="py-12 bg-white">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                        {settings.infoSection.map((info, index) => (
                            <div key={index} className={`p-4 ${index === 1 ? 'md:border-l md:border-r' : ''}`}>
                                <h3 className="text-xl font-semibold mb-2">{info.title}</h3>
                                <p className="text-gray-600">{info.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Products */}
            <section className="py-16">
                <div className="container mx-auto px-6 animate-fade-in-up">
                    <h2 className="text-3xl font-bold text-center mb-2 text-gray-800">Featured Products</h2>
                    <p className="text-center text-gray-600 mb-8">Hand-picked favorites just for you</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {featuredProducts.map(product => (
                            <ProductCard key={product.id} product={product} onQuickView={setQuickViewProduct} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Top Categories */}
            <section className="py-16 bg-gray-100">
                <div className="container mx-auto px-6 animate-fade-in-up">
                    <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">Top Categories</h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 text-center">
                        {categories.slice(0, 5).map(category => (
                            <Link key={category.id} to={`/shop/${category.id}`} className="block p-6 bg-white rounded-lg shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                                <h3 className="text-xl font-semibold text-primary">{category.name}</h3>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
            
            {/* Promotion Banner */}
            <section className="py-20 bg-secondary text-white">
                 <div className="container mx-auto px-6 text-center animate-fade-in-up">
                    <h2 className="text-4xl font-extrabold mb-4">{settings.promoBanner.title}</h2>
                    <p className="text-xl mb-8">{settings.promoBanner.subtitle}</p>
                    <Link to="/shop/wigs">
                        <button className="bg-white text-primary font-bold py-3 px-8 rounded-full hover:bg-gray-200 transition-colors">{settings.promoBanner.buttonText}</button>
                    </Link>
                 </div>
            </section>

             {/* Trending Looks */}
            <section className="py-16">
                <div className="container mx-auto px-6 animate-fade-in-up">
                    <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">Trending Looks</h2>
                    <div className="grid md:grid-cols-2 gap-8 items-center">
                        <div className="rounded-lg overflow-hidden shadow-xl">
                            <img src="https://picsum.photos/seed/look1/800/600" alt="Trending Look 1" className="w-full h-full object-cover"/>
                        </div>
                        <div className="text-center md:text-left">
                            <h3 className="text-2xl font-bold mb-4">Effortless Chic</h3>
                            <p className="text-gray-600 mb-6">Combine our classic silk blouse with high-waisted skinny jeans for a look that's both timeless and trendy. Perfect for a day at the office or a night out.</p>
                            <Link to="/shop" className="text-primary font-bold hover:underline">Shop The Look &rarr;</Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-16 bg-gray-100">
                <div className="container mx-auto px-6 animate-fade-in-up">
                    <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">What Our Customers Say</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        {settings.testimonials.map(testimonial => (
                            <div key={testimonial.id} className="bg-white p-6 rounded-lg shadow-md text-center">
                                <img src={testimonial.imageUrl} alt="Customer" className="w-24 h-24 rounded-full mx-auto mb-4"/>
                                <p className="text-gray-600 italic mb-4">"{testimonial.quote}"</p>
                                <p className="font-semibold text-primary">- {testimonial.name}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <Modal isOpen={!!quickViewProduct} onClose={() => setQuickViewProduct(null)} title={quickViewProduct?.name || ''}>
                {quickViewProduct && (
                    <div>
                        <img src={quickViewProduct.imageUrl} alt={quickViewProduct.name} className="w-full h-64 object-cover rounded-md mb-4"/>
                        <p className="text-gray-700 mb-4">{quickViewProduct.description}</p>
                        <p className="text-2xl font-bold text-primary mb-4">{formatCurrency(quickViewProduct.price)}</p>
                        <Link to={`/product/${quickViewProduct.id}`}>
                            <Button variant="secondary" className="w-full">View Full Details</Button>
                        </Link>
                    </div>
                )}
            </Modal>
        </div>
    );
};

export default HomePage;
