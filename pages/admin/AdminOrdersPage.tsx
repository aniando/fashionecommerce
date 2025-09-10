import React, { useState, useMemo } from 'react';
import { useOrders } from '../../context/OrderContext';
import { Order } from '../../types';
import { formatCurrency } from '../../utils/formatCurrency';

const AdminOrdersPage: React.FC = () => {
  const { orders, updateOrderStatus } = useOrders();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredOrders = useMemo(() => {
    if (!searchQuery) {
      return orders;
    }
    const lowercasedQuery = searchQuery.toLowerCase();
    return orders.filter(order =>
      order.id.toLowerCase().includes(lowercasedQuery) ||
      order.userEmail.toLowerCase().includes(lowercasedQuery) ||
      `${order.shippingAddress.firstName} ${order.shippingAddress.lastName}`.toLowerCase().includes(lowercasedQuery)
    );
  }, [orders, searchQuery]);

  const handleStatusChange = (orderId: string, status: Order['status']) => {
    updateOrderStatus(orderId, status);
  };

  return (
    <div className="container mx-auto">
      <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
        <h1 className="text-3xl font-bold text-gray-800">Manage Orders</h1>
        <input
          type="text"
          placeholder="Search by ID, name, or email..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full max-w-xs p-2 border rounded-md"
        />
      </div>
      <div className="bg-white p-6 rounded-lg shadow-md overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b">
              <th className="p-3">Order ID</th>
              <th className="p-3">Date</th>
              <th className="p-3">Customer</th>
              <th className="p-3">Total</th>
              <th className="p-3">Payment</th>
              <th className="p-3">Status</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.map(order => (
              <tr key={order.id} className="border-b hover:bg-gray-50">
                <td className="p-3 font-mono text-xs">{order.id}</td>
                <td className="p-3">{new Date(order.createdAt).toLocaleDateString()}</td>
                <td className="p-3">
                    <div>{order.shippingAddress.firstName} {order.shippingAddress.lastName}</div>
                    <div className="text-xs text-gray-500">{order.userEmail}</div>
                </td>
                <td className="p-3 font-semibold">{formatCurrency(order.total)}</td>
                <td className="p-3">{order.paymentMethod}</td>
                <td className="p-3">
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                    order.status === 'Delivered' ? 'bg-green-200 text-green-800' :
                    order.status === 'Shipped' ? 'bg-blue-200 text-blue-800' :
                    order.status === 'Pending' ? 'bg-yellow-200 text-yellow-800' :
                    'bg-red-200 text-red-800'
                  }`}>
                    {order.status}
                  </span>
                </td>
                <td className="p-3">
                   <select 
                     value={order.status} 
                     onChange={(e) => handleStatusChange(order.id, e.target.value as Order['status'])}
                     className="p-1 border rounded-md text-xs"
                    >
                       <option value="Pending">Pending</option>
                       <option value="Shipped">Shipped</option>
                       <option value="Delivered">Delivered</option>
                       <option value="Cancelled">Cancelled</option>
                   </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminOrdersPage;