import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import Button from '../components/common/Button';
import { TrashIcon } from '../components/common/Icons';
import { formatCurrency } from '../utils/formatCurrency';

const CartPage: React.FC = () => {
  const { cartItems, removeFromCart, updateQuantity, cartTotal, cartCount } = useCart();
  const navigate = useNavigate();

  const handleQuantityChange = (productId: string, value: string) => {
    const quantity = parseInt(value);
    if (!isNaN(quantity) && quantity > 0) {
      updateQuantity(productId, quantity);
    } else if (value === '') {
      // Allows user to clear input before typing new number
    }
  };

  if (cartCount === 0) {
    return (
      <div className="container mx-auto px-6 py-20 text-center animate-fade-in-up">
        <h1 className="text-4xl font-bold mb-4">Your Cart is Empty</h1>
        <p className="text-gray-600 mb-8">Looks like you haven't added anything to your cart yet.</p>
        <Link to="/shop">
          <Button variant="primary">Continue Shopping</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-gray-100 min-h-screen py-12">
      <div className="container mx-auto px-6 animate-fade-in-up">
        <h1 className="text-4xl font-extrabold text-center mb-10 text-gray-800">Shopping Cart</h1>
        <div className="flex flex-col lg:flex-row gap-12">
          <div className="lg:w-2/3">
            <div className="bg-white rounded-lg shadow-md">
              {cartItems.map(item => (
                <div key={item.id} className="flex items-center p-4 border-b last:border-b-0">
                  <img src={item.imageUrl} alt={item.name} className="w-24 h-24 object-cover rounded-md" />
                  <div className="flex-grow ml-4">
                    <Link to={`/product/${item.id}`} className="font-bold text-lg hover:text-primary">{item.name}</Link>
                    <p className="text-gray-500">{formatCurrency(item.price)}</p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <input
                      type="number"
                      value={item.quantity}
                      onChange={(e) => handleQuantityChange(item.id, e.target.value)}
                      onBlur={(e) => { if (e.target.value === '') updateQuantity(item.id, 1);}} // Reset to 1 if left empty
                      min="1"
                      className="w-16 border-gray-300 border rounded-md p-1 text-center"
                    />
                  </div>
                   <div className="ml-4 font-semibold text-lg w-32 text-right">
                        {formatCurrency(item.price * item.quantity)}
                   </div>
                  <button onClick={() => removeFromCart(item.id)} className="ml-4 text-gray-500 hover:text-red-500">
                    <TrashIcon className="w-6 h-6" />
                  </button>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:w-1/3">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
              <h2 className="text-2xl font-bold border-b pb-4 mb-4">Order Summary</h2>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">Subtotal ({cartCount} items)</span>
                <span className="font-semibold">{formatCurrency(cartTotal)}</span>
              </div>
              <div className="flex justify-between mb-4">
                <span className="text-gray-600">Shipping</span>
                <span className="font-semibold">Free</span>
              </div>
              <div className="flex justify-between font-bold text-xl border-t pt-4">
                <span>Total</span>
                <span>{formatCurrency(cartTotal)}</span>
              </div>
              <Button onClick={() => navigate('/checkout')} className="w-full mt-6 text-lg">Proceed to Checkout</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
