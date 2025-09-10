import React, { useState, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import ProductCard from '../components/products/ProductCard';
import Modal from '../components/common/Modal';
import { Product } from '../types';
import { formatCurrency } from '../utils/formatCurrency';
import Button from '../components/common/Button';


const ShopPage: React.FC = () => {
  const { products, categories } = useProducts();
  const { category: categoryParam } = useParams<{ category?: string }>();
  const navigate = useNavigate();
  
  const [selectedCategory, setSelectedCategory] = useState<string>(categoryParam || 'all');
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const handleCategoryChange = (categoryId: string) => {
      setSelectedCategory(categoryId);
      if(categoryId === 'all') {
        navigate('/shop');
      } else {
        navigate(`/shop/${categoryId}`);
      }
  };

  const filteredProducts = useMemo(() => {
    let tempProducts = products;
    
    // Filter by category
    if (selectedCategory !== 'all') {
      tempProducts = tempProducts.filter(p => p.category.toLowerCase().replace(/\s+/g, '-') === selectedCategory);
    }

    // Filter by search query
    if (searchQuery.trim() !== '') {
        tempProducts = tempProducts.filter(p => 
            p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.description.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }
    
    return tempProducts;
  }, [products, selectedCategory, searchQuery]);

  return (
    <div className="container mx-auto px-6 py-12">
      <h1 className="text-4xl font-extrabold text-center mb-4 text-gray-800 animate-fade-in-down">Our Collection</h1>
      <p className="text-center text-gray-600 mb-10 animate-fade-in-down">Browse our curated selection of high-quality fashion items.</p>
        
      {/* Filters and Search */}
      <div className="mb-12 animate-fade-in-up">
          <div className="max-w-2xl mx-auto mb-8 relative">
              <input 
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for products..."
                className="w-full px-5 py-3 text-lg border-2 border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition"
              />
              <svg className="absolute right-5 top-1/2 transform -translate-y-1/2 h-6 w-6 text-gray-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
          </div>
          
          <div className="flex flex-wrap justify-center items-center gap-3">
             <button
                onClick={() => handleCategoryChange('all')}
                className={`px-5 py-2 text-sm font-semibold rounded-full transition-all duration-300 ${selectedCategory === 'all' ? 'bg-primary text-white shadow-md' : 'bg-white text-gray-700 hover:bg-gray-200'}`}
              >
                All Products
              </button>
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => handleCategoryChange(cat.id)}
                className={`px-5 py-2 text-sm font-semibold rounded-full transition-all duration-300 ${selectedCategory === cat.id ? 'bg-primary text-white shadow-md' : 'bg-white text-gray-700 hover:bg-gray-200'}`}
              >
                {cat.name}
              </button>
            ))}
          </div>
      </div>

      <main className="animate-fade-in-up">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.length > 0 ? filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} onQuickView={setQuickViewProduct} />
          )) : (
            <div className="col-span-full text-center py-16">
              <h3 className="text-2xl font-semibold text-gray-700">No products found</h3>
              <p className="text-gray-500 mt-2">Try adjusting your search or category filters.</p>
            </div>
          )}
        </div>
      </main>

      <Modal isOpen={!!quickViewProduct} onClose={() => setQuickViewProduct(null)} title={quickViewProduct?.name || ''}>
        {quickViewProduct && (
          <div>
            <img src={quickViewProduct.imageUrl} alt={quickViewProduct.name} className="w-full h-64 object-cover rounded-md mb-4" />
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

export default ShopPage;