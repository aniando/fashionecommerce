import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useOrders } from '../context/OrderContext';
import Button from '../components/common/Button';
import { useNavigate } from 'react-router-dom';
import { formatCurrency } from '../utils/formatCurrency';
import { useAuth } from '../context/AuthContext';

const CheckoutPage: React.FC = () => {
  const { cartTotal, cartItems, clearCart } = useCart();
  const { addOrder } = useOrders();
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const [paymentMethod, setPaymentMethod] = useState<'Paystack' | 'Pay on Delivery'>('Paystack');
  const [shippingInfo, setShippingInfo] = useState({
      firstName: user?.firstName || '',
      lastName: user?.lastName || '',
      address: '',
      city: '',
      country: user?.country || '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setShippingInfo({ ...shippingInfo, [e.target.name]: e.target.value });
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
        alert("An unexpected error occurred. Please log in again.");
        return;
    }
    
    addOrder({
        userId: user.id,
        userEmail: user.email,
        items: cartItems,
        total: cartTotal,
        status: 'Pending',
        paymentMethod: paymentMethod,
        shippingAddress: shippingInfo,
    });

    alert(`Order placed successfully using ${paymentMethod}! Total: ${formatCurrency(cartTotal)}`);
    clearCart();
    navigate('/');
  }

  if (cartItems.length === 0) {
    return (
        <div className="container mx-auto px-6 py-20 text-center">
            <h1 className="text-3xl">Your cart is empty.</h1>
            <Button onClick={()=> navigate('/shop')} className="mt-4">Shop Now</Button>
        </div>
    )
  }

  return (
    <div className="bg-gray-100 min-h-screen py-12">
      <div className="container mx-auto px-6 animate-fade-in-up">
        <h1 className="text-4xl font-extrabold text-center mb-10 text-gray-800">Checkout</h1>
        <form onSubmit={handleSubmit} className="flex flex-col lg:flex-row gap-12">
          
          {/* Shipping Information */}
          <div className="lg:w-2/3 bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold mb-6">Shipping Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input type="text" name="firstName" value={shippingInfo.firstName} onChange={handleInputChange} placeholder="First Name" required className="p-3 border rounded-md" />
              <input type="text" name="lastName" value={shippingInfo.lastName} onChange={handleInputChange} placeholder="Last Name" required className="p-3 border rounded-md" />
              <input type="text" name="address" value={shippingInfo.address} onChange={handleInputChange} placeholder="Address" required className="p-3 border rounded-md md:col-span-2" />
              <input type="text" name="city" value={shippingInfo.city} onChange={handleInputChange} placeholder="City" required className="p-3 border rounded-md" />
              <input type="text" name="country" value={shippingInfo.country} onChange={handleInputChange} placeholder="Country" required className="p-3 border rounded-md" />
            </div>
          </div>

          {/* Order Summary & Payment */}
          <div className="lg:w-1/3">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
              <h2 className="text-2xl font-bold border-b pb-4 mb-4">Your Order</h2>
              {cartItems.map(item => (
                <div key={item.id} className="flex justify-between items-center mb-2 text-gray-600">
                    <span className="truncate pr-2">{item.name} x {item.quantity}</span>
                    <span>{formatCurrency(item.price * item.quantity)}</span>
                </div>
              ))}
              <div className="flex justify-between font-bold text-xl border-t pt-4 mt-4">
                <span>Total</span>
                <span>{formatCurrency(cartTotal)}</span>
              </div>
              
              <div className="mt-8">
                <h3 className="text-xl font-bold mb-4">Payment Method</h3>
                <div className="space-y-3">
                    <label className={`flex items-center p-4 border rounded-md cursor-pointer ${paymentMethod === 'Paystack' ? 'border-primary ring-2 ring-primary' : ''}`}>
                        <input type="radio" name="paymentMethod" value="Paystack" checked={paymentMethod === 'Paystack'} onChange={() => setPaymentMethod('Paystack')} className="mr-3" />
                        Pay with Paystack (Card, Bank)
                    </label>
                     <label className={`flex items-center p-4 border rounded-md cursor-pointer ${paymentMethod === 'Pay on Delivery' ? 'border-primary ring-2 ring-primary' : ''}`}>
                        <input type="radio" name="paymentMethod" value="Pay on Delivery" checked={paymentMethod === 'Pay on Delivery'} onChange={() => setPaymentMethod('Pay on Delivery')} className="mr-3" />
                        Pay on Delivery
                    </label>
                </div>
              </div>

              <Button type="submit" className="w-full mt-8 text-lg">Place Order</Button>
            </div>
          </div>

        </form>
      </div>
    </div>
  );
};

export default CheckoutPage;
