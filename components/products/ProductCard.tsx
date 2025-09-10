import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Product } from '../../types';
import Button from '../common/Button';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { formatCurrency } from '../../utils/formatCurrency';

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onQuickView }) => {
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(product);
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
    <div className="group relative bg-white border rounded-lg shadow-sm overflow-hidden transition-shadow duration-300 hover:shadow-xl">
      <Link to={`/product/${product.id}`} className="block">
        <img src={product.imageUrl} alt={product.name} className="w-full h-72 object-cover transition-transform duration-500 group-hover:scale-110" />
      </Link>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 truncate">
            <Link to={`/product/${product.id}`}>{product.name}</Link>
        </h3>
        <p className="text-gray-500 text-sm mb-2 capitalize">{product.category}</p>
        <p className="text-xl font-bold text-primary mb-4">{formatCurrency(product.price)}</p>
        <div className="flex flex-col space-y-2">
            <Button 
              onClick={handleAddToCartClick} 
              disabled={isAdded}
              variant={isAdded ? 'secondary' : 'primary'} 
              className="w-full"
            >
              {isAdded ? 'Added!' : 'Add to Cart'}
            </Button>
            <Button onClick={() => onQuickView(product)} variant="outline" className="w-full">Quick View</Button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
