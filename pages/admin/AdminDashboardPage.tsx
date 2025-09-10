import React from 'react';
import { useProducts } from '../../context/ProductContext';
import { useAuth } from '../../context/AuthContext';
import { useOrders } from '../../context/OrderContext';
import { formatCurrency } from '../../utils/formatCurrency';

const AdminDashboardPage: React.FC = () => {
  const { products } = useProducts();
  const { users } = useAuth();
  const { orders } = useOrders();
  
  const totalSales = orders
    .filter(o => o.status === 'Delivered')
    .reduce((sum, order) => sum + order.total, 0);

  const totalOrders = orders.length;
  const pendingOrders = orders.filter(o => o.status === 'Pending').length;

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-gray-500 text-sm font-medium">Total Sales (Delivered)</h3>
          <p className="text-3xl font-bold text-primary">{formatCurrency(totalSales)}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-gray-500 text-sm font-medium">Total Orders</h3>
          <p className="text-3xl font-bold text-secondary">{totalOrders}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-gray-500 text-sm font-medium">Total Products</h3>
          <p className="text-3xl font-bold text-green-500">{products.length}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-gray-500 text-sm font-medium">Total Users</h3>
          <p className="text-3xl font-bold text-blue-500">{users.length}</p>
        </div>
      </div>
      
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Recent Orders</h2>
           <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                    <thead>
                        <tr className="border-b">
                            <th className="p-2">Order ID</th>
                            <th className="p-2">Customer</th>
                            <th className="p-2">Total</th>
                            <th className="p-2">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.slice(0, 5).map(order => (
                            <tr key={order.id} className="border-b hover:bg-gray-50">
                                <td className="p-2 font-mono text-xs">{order.id}</td>
                                <td className="p-2">{order.userEmail}</td>
                                <td className="p-2">{formatCurrency(order.total)}</td>
                                <td className="p-2">
                                     <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                                        order.status === 'Delivered' ? 'bg-green-200 text-green-800' :
                                        order.status === 'Shipped' ? 'bg-blue-200 text-blue-800' :
                                        order.status === 'Pending' ? 'bg-yellow-200 text-yellow-800' :
                                        'bg-red-200 text-red-800'
                                    }`}>
                                        {order.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
           <h2 className="text-xl font-semibold mb-4">Most Bought Items (Mock)</h2>
           <p className="text-gray-600">Analytics for most purchased items would be shown here.</p>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardPage;
