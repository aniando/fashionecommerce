import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useOrders } from '../../context/OrderContext';
import { useProducts } from '../../context/ProductContext';
import { formatCurrency } from '../../utils/formatCurrency';

const AdminAnalyticsPage: React.FC = () => {
  const { orders } = useOrders();
  const { categories } = useProducts();

  const deliveredOrders = useMemo(() => orders.filter(o => o.status === 'Delivered'), [orders]);

  const categorySalesData = useMemo(() => {
    if (deliveredOrders.length === 0) return [];
    
    const salesByCat = categories.reduce((acc, category) => {
        acc[category.id] = { name: category.name, sales: 0 };
        return acc;
    }, {} as Record<string, { name: string, sales: number }>);

    for (const order of deliveredOrders) {
      for (const item of order.items) {
        if (salesByCat[item.category]) {
          salesByCat[item.category].sales += item.price * item.quantity;
        }
      }
    }
    
    return Object.values(salesByCat).filter(cat => cat.sales > 0);
  }, [deliveredOrders, categories]);
  
  const monthlySalesData = useMemo(() => {
    if (deliveredOrders.length === 0) return [];

    const salesByMonth = deliveredOrders.reduce((acc, order) => {
        const month = new Date(order.createdAt).toLocaleString('default', { month: 'short', year: '2-digit' });
        if (!acc[month]) {
            acc[month] = 0;
        }
        acc[month] += order.total;
        return acc;
    }, {} as Record<string, number>);

    return Object.entries(salesByMonth).map(([name, sales]) => ({ name, sales }));
  }, [deliveredOrders]);

  const mostBoughtItems = useMemo(() => {
    if (deliveredOrders.length === 0) return [];

    const itemCounts: { [key: string]: { name: string; imageUrl: string; count: number } } = {};

    for (const order of deliveredOrders) {
      for (const item of order.items) {
        if (itemCounts[item.id]) {
          itemCounts[item.id].count += item.quantity;
        } else {
          itemCounts[item.id] = {
            name: item.name,
            imageUrl: item.imageUrl,
            count: item.quantity,
          };
        }
      }
    }

    return Object.values(itemCounts)
      .sort((a, b) => b.count - a.count)
      .slice(0, 5); // Display top 5 items
  }, [deliveredOrders]);

  return (
    <div className="container mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Site Analytics</h1>
      
      {orders.length === 0 ? (
        <div className="text-center bg-white p-10 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold text-gray-700">No Data Yet</h2>
            <p className="text-gray-500 mt-2">Analytics will be displayed here once you have some orders.</p>
        </div>
      ) : (
        <div className="space-y-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-semibold mb-4">Sales by Category</h2>
              {categorySalesData.length > 0 ? (
                  <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={categorySalesData} margin={{ top: 5, right: 20, left: 30, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis tickFormatter={(value) => formatCurrency(Number(value))} />
                      <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                      <Legend />
                      <Bar dataKey="sales" name="Total Sales" fill="#D946EF" />
                      </BarChart>
                  </ResponsiveContainer>
              ) : <p className="text-gray-500 text-center py-24">No delivered orders with valid categories yet.</p>}
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-semibold mb-4">Monthly Sales</h2>
              {monthlySalesData.length > 0 ? (
                  <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={monthlySalesData} margin={{ top: 5, right: 20, left: 30, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis tickFormatter={(value) => formatCurrency(Number(value))} />
                      <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                      <Legend />
                      <Bar dataKey="sales" name="Total Sales" fill="#A855F7" />
                      </BarChart>
                  </ResponsiveContainer>
              ) : <p className="text-gray-500 text-center py-24">No delivered orders to show monthly data.</p>}
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">Most Bought Items</h2>
            {mostBoughtItems.length > 0 ? (
              <ul className="space-y-4">
                {mostBoughtItems.map((item, index) => (
                  <li key={index} className="flex items-center justify-between p-2 rounded-md hover:bg-gray-50">
                    <div className="flex items-center">
                      <img src={item.imageUrl} alt={item.name} className="w-12 h-12 object-cover rounded-md mr-4" />
                      <div>
                        <p className="font-semibold text-gray-800">{item.name}</p>
                      </div>
                    </div>
                    <p className="font-bold text-lg text-primary">{item.count} <span className="text-sm font-normal text-gray-500">sold</span></p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500 text-center py-10">No sales data available to determine top products.</p>
            )}
          </div>

        </div>
      )}
    </div>
  );
};

export default AdminAnalyticsPage;