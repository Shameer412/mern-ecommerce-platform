import React, { createContext, useContext, useState, useEffect } from 'react';
import { toast } from 'sonner';
import api from '../api/axios';

const AdminContext = createContext();

export const useAdmin = () => useContext(AdminContext);

export const AdminProvider = ({ children }) => {
  // --- Global State ---
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [coupons, setCoupons] = useState([]);
  const [analyticsData, setAnalyticsData] = useState(null);

  const [user, setUser] = useState(localStorage.getItem('userInfo') ? JSON.parse(localStorage.getItem('userInfo')) : null);
  const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem('userInfo'));
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [loading, setLoading] = useState(true);

  // --- Auth ---
  const adminLogin = async (email, password) => {
      try {
          const { data } = await api.post('/users/login', { email, password });
          if(data.isAdmin) {
              setUser(data);
              setIsAuthenticated(true);
              localStorage.setItem('userInfo', JSON.stringify(data));
              toast.success(`Welcome back ${data.name}`);
              return true;
          } else {
              toast.error('Not authorized as Admin');
              return false;
          }
      } catch (error) {
          toast.error(error.response?.data?.message || 'Login failed');
          return false;
      }
  };

  const logout = () => {
      localStorage.removeItem('userInfo');
      setUser(null);
      setIsAuthenticated(false);
      toast.success('Logged out successfully');
  };

  // --- Data Fetching ---
  useEffect(() => {
      const fetchData = async () => {
          if (!isAuthenticated) return;
          setLoading(true);
          try {
              // Fetch Products
              const { data: productsData } = await api.get('/products');
              setProducts(productsData);

              // Fetch Orders (Mocking API endpoint if not ready or separate)
              try {
                const { data: ordersData } = await api.get('/orders');
                setOrders(ordersData);
              } catch (err) {
                 console.log("Orders API not fully ready or auth failed");
              }

              // Mock Analytics & Customers (Since we didn't build full API for these yet)
              setupMockData();

          } catch (error) {
              console.error("Error fetching data:", error);
              // Fallback or Toast
          } finally {
              setLoading(false);
          }
      };

      fetchData();
  }, [isAuthenticated]);

  const setupMockData = () => {
       const mockAnalytics = {
            revenue: [
                { name: 'Jan', value: 4000 },
                { name: 'Feb', value: 3000 },
                { name: 'Mar', value: 2000 },
                { name: 'Apr', value: 2780 },
                { name: 'May', value: 1890 },
                { name: 'Jun', value: 2390 },
                { name: 'Jul', value: 3490 },
            ],
            topCategories: [
                { name: 'Men', value: 400 },
                { name: 'Women', value: 300 },
                { name: 'Shoes', value: 300 },
                { name: 'Accessories', value: 200 },
            ]
        };
        setAnalyticsData(mockAnalytics);

        const mockCustomers = [
            { id: 1, name: 'Alice Johnson', email: 'alice@example.com', totalSpent: 45000, lastOrder: '2023-10-25', status: 'Active' },
            { id: 2, name: 'Bob Smith', email: 'bob@example.com', totalSpent: 12000, lastOrder: '2023-10-24', status: 'Active' },
        ];
        setCustomers(mockCustomers);
  }

  // --- Actions ---

  const addProduct = async (newProduct) => {
    try {
        const { data } = await api.post('/products', newProduct);
        setProducts(prev => [data, ...prev]);
        toast.success('Product added successfully');
    } catch (error) {
        toast.error('Failed to add product');
    }
  };

  const updateProduct = async (updatedProduct) => {
    try {
        await api.put(`/products/${updatedProduct.id}`, updatedProduct);
        setProducts(prev => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p)); // Optimistic or Re-fetch
        toast.success('Product updated');
    } catch (error) {
        toast.error('Failed to update product');
    }
  };

  const deleteProduct = async (id) => {
    try {
        await api.delete(`/products/${id}`);
        setProducts(prev => prev.filter(p => p._id !== id && p.id !== id));
        toast.success('Product deleted');
    } catch (error) {
        toast.error('Failed to delete product');
    }
  };

  const updateOrderStatus = async (orderId, newStatus) => {
     try {
        // Correct endpoint mapping
       if(newStatus === 'Delivered') {
           await api.put(`/orders/${orderId}/deliver`);
       } else if (newStatus === 'Paid') {
           await api.put(`/orders/${orderId}/pay`); // Simple mock for now
       }

       setOrders(prev => prev.map(o => o._id === orderId || o.id === orderId ? { ...o, status: newStatus } : o));
       toast.success(`Order status updated to ${newStatus}`);
     } catch (error) {
        toast.error('Failed to update order status');
     }
  };

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <AdminContext.Provider value={{
      processing: loading,
      products,
      orders,
      customers,
      analyticsData,
      coupons,
      isAuthenticated,
      user,
      isSidebarOpen,
      toggleSidebar,
      adminLogin,
      logout,
      addProduct,
      updateProduct,
      deleteProduct,
      updateOrderStatus,
      setCoupons,
      setCustomers
    }}>
      {children}
    </AdminContext.Provider>
  );
};
