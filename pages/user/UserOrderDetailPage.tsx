
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useOrders } from '../../context/OrderContext';
import { formatCurrency } from '../../utils/formatCurrency';

const UserOrderDetailPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const { orders } = useOrders();

    const order = orders.find(o => o.id === id);
    
    if (!order) {
        return (
            <div>
                <h1 className="text-2xl font-bold">Order Not Found</h1>
                <p>We couldn't find an order with that ID.</p>
                <Link to="/user/orders" className="text-primary hover:underline mt-4 inline-block">&larr; Back to Order History</Link>
            </div>
        );
    }
    
    const statuses: Array<"Pending" | "Shipped" | "Delivered"> = ["Pending", "Shipped", "Delivered"];
    const currentStatusIndex = order.status === 'Cancelled' ? -1 : statuses.indexOf(order.status as "Pending" | "Shipped" | "Delivered");

    return (
        <div>
            <Link to="/user/orders" className="text-primary hover:underline mb-4 inline-block">&larr; Back to Order History</Link>
            <h1 className="text-3xl font-bold text-gray-800">Order Details</h1>
            <p className="text-gray-500 mb-6">Order ID: <span className="font-mono">{order.id}</span></p>

            {/* Tracking timeline */}
            <div className="my-8">
                <h2 className="text-xl font-semibold mb-4">Order Status</h2>
                {order.status === 'Cancelled' ? (
                    <p className="text-red-600 font-bold">This order has been cancelled.</p>
                ) : (
                    <div className="flex justify-between items-center relative max-w-xl mx-auto">
                        <div className="absolute left-0 top-1/2 w-full h-1 bg-gray-200 transform -translate-y-1/2"></div>
                        <div 
                            className="absolute left-0 top-1/2 h-1 bg-primary transform -translate-y-1/2 transition-all duration-500"
                            style={{ width: `${(currentStatusIndex / (statuses.length - 1)) * 100}%` }}
                        ></div>
                        {statuses.map((status, index) => (
                            <div key={status} className="z-10 text-center">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-2 transition-colors duration-500 ${index <= currentStatusIndex ? 'bg-primary text-white' : 'bg-gray-200 text-gray-500'}`}>
                                    ✓
                                </div>
                                <p className="text-sm font-medium">{status}</p>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
                 {/* Items summary */}
                <div className="border rounded-lg p-4">
                    <h2 className="text-xl font-semibold mb-4 border-b pb-2">Items in this Order</h2>
                    <div className="space-y-4">
                        {order.items.map(item => (
                            <div key={item.id} className="flex items-center gap-4">
                                <img src={item.imageUrl} alt={item.name} className="w-16 h-16 object-cover rounded-md"/>
                                <div>
                                    <p className="font-semibold">{item.name}</p>
                                    <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                                </div>
                                <p className="ml-auto font-medium">{formatCurrency(item.price * item.quantity)}</p>
                            </div>
                        ))}
                    </div>
                     <div className="flex justify-between font-bold text-lg border-t pt-4 mt-4">
                        <span>Total</span>
                        <span>{formatCurrency(order.total)}</span>
                    </div>
                </div>

                {/* Shipping info */}
                <div className="border rounded-lg p-4">
                    <h2 className="text-xl font-semibold mb-4 border-b pb-2">Shipping Address</h2>
                    <div className="text-gray-700 space-y-1">
                        <p>{order.shippingAddress.firstName} {order.shippingAddress.lastName}</p>
                        <p>{order.shippingAddress.address}</p>
                        <p>{order.shippingAddress.city}</p>
                        <p>{order.shippingAddress.country}</p>
                        <p className="pt-2"><strong>Payment Method:</strong> {order.paymentMethod}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserOrderDetailPage;
