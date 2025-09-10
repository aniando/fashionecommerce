
import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useOrders } from '../../context/OrderContext';
import { Link } from 'react-router-dom';
import { formatCurrency } from '../../utils/formatCurrency';
import Button from '../../components/common/Button';

const UserOrdersPage: React.FC = () => {
    const { user } = useAuth();
    const { orders } = useOrders();

    const userOrders = orders.filter(order => order.userId === user?.id).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-6 border-b pb-4">My Orders</h1>
            {userOrders.length === 0 ? (
                <div className="text-center py-10">
                    <p className="text-lg text-gray-600 mb-4">You have not placed any orders yet.</p>
                    <Link to="/shop">
                        <Button variant="primary">Start Shopping</Button>
                    </Link>
                </div>
            ) : (
                <div className="space-y-6">
                    {userOrders.map(order => (
                        <div key={order.id} className="border rounded-lg p-4 transition-shadow hover:shadow-md">
                            <div className="flex justify-between items-start flex-wrap gap-2">
                                <div>
                                    <h2 className="font-bold">Order ID: <span className="font-mono text-sm text-gray-600">{order.id}</span></h2>
                                    <p className="text-sm text-gray-500">Placed on: {new Date(order.createdAt).toLocaleDateString()}</p>
                                </div>
                                <div className="text-right">
                                    <p className="font-bold text-lg">{formatCurrency(order.total)}</p>
                                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                                        order.status === 'Delivered' ? 'bg-green-200 text-green-800' :
                                        order.status === 'Shipped' ? 'bg-blue-200 text-blue-800' :
                                        order.status === 'Pending' ? 'bg-yellow-200 text-yellow-800' :
                                        'bg-red-200 text-red-800'
                                    }`}>
                                        {order.status}
                                    </span>
                                </div>
                            </div>
                            <div className="mt-4 pt-4 border-t">
                                <div className="flex justify-between items-center">
                                    <p className="text-sm text-gray-600">{order.items.length} item(s)</p>
                                    <Link to={`/user/orders/${order.id}`} className="font-semibold text-primary hover:underline">
                                        View Details & Track
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default UserOrdersPage;
