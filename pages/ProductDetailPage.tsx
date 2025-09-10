import React, { useState } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import Button from '../components/common/Button';
import { formatCurrency } from '../utils/formatCurrency';

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { getProductById } = useProducts();
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  const product = getProductById(id || '');

  if (!product) {
    return <div className="container mx-auto text-center py-20"><h2>Product not found</h2></div>;
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
    }, 2000);
  };

  const handleAddToCartClick = () => {
    if (!isAuthenticated) {
        navigate('/login', { state: { from: location } });
    } else {
        handleAddToCart();
    }
  }
  
  return (
    <div className="container mx-auto px-6 py-12 animate-fade-in-up">
      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <img src={product.imageUrl} alt={product.name} className="w-full h-auto object-cover rounded-lg shadow-lg" />
        </div>
        <div>
          <h1 className="text-4xl font-bold mb-2 text-gray-800">{product.name}</h1>
          <p className="text-gray-500 mb-4 text-lg capitalize">{product.category}</p>
          <p className="text-3xl font-bold text-primary mb-6">{formatCurrency(product.price)}</p>
          <p className="text-gray-700 leading-relaxed mb-6">{product.description}</p>
          
          <div className="flex items-center space-x-4 mb-6">
            <label htmlFor="quantity" className="font-semibold">Quantity:</label>
            <input 
              type="number"
              id="quantity"
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
              min="1"
              className="w-20 border-gray-300 border rounded-md p-2 text-center focus:ring-primary focus:border-primary"
            />
          </div>
          
          <Button 
            onClick={handleAddToCartClick} 
            disabled={isAdded}
            variant={isAdded ? 'secondary' : 'primary'}
            className="w-full md:w-auto text-lg"
          >
            {isAdded ? 'Added!' : 'Add to Cart'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
