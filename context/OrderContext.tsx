import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import { Order } from '../types';
import { INITIAL_ORDERS } from '../constants';
import { useAuth } from './AuthContext';


interface OrderContextType {
  orders: Order[];
  addOrder: (order: Omit<Order, 'id' | 'createdAt'>) => void;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
}

// NOTE TO DEVELOPER:
// This context simulates order management using localStorage. In a real application,
// this would be replaced with API calls to a backend service to create, fetch,
// and update orders in a database.

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const OrderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[]>(() => {
      try {
          const stored = localStorage.getItem('orders');
          return stored ? JSON.parse(stored) : INITIAL_ORDERS;
      } catch (error) {
          return INITIAL_ORDERS;
      }
  });

  useEffect(() => {
      localStorage.setItem('orders', JSON.stringify(orders));
  }, [orders]);

  const addOrder = (orderData: Omit<Order, 'id' | 'createdAt'>) => {
    const newOrder: Order = {
        ...orderData,
        id: `ord${Date.now()}`,
        createdAt: new Date().toISOString(),
    };
    setOrders(prev => [...prev, newOrder]);
  };
  
  const updateOrderStatus = (orderId: string, status: Order['status']) => {
      setOrders(prev => prev.map(o => o.id === orderId ? {...o, status} : o));
  }


  return (
    <OrderContext.Provider value={{ orders, addOrder, updateOrderStatus }}>
      {children}
    </OrderContext.Provider>
  );
};

export const useOrders = (): OrderContextType => {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrders must be used within a OrderProvider');
  }
  return context;
};
