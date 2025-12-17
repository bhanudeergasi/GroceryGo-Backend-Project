import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

const getAuthHeaders = () => {
    // CHANGED: Check sessionStorage first for customer, then localStorage for admin
    const token = sessionStorage.getItem('customer_token') || localStorage.getItem('admin_token');
    return token ? { headers: { Authorization: `Bearer ${token}` } } : {};
};

export const api = {
    // Products
    getProducts: (params?: { category?: string; q?: string }) => 
        axios.get(`${API_URL}/products`, { params }),
    
    // Orders
    createOrder: (data: any) => axios.post(`${API_URL}/orders`, data),
    getOrder: (id: string) => axios.get(`${API_URL}/orders/${id}`),
    
    // Auth & User
    sendOtp: (phone: string) => axios.post(`${API_URL}/customer/send-otp`, { phone }),
    verifyOtp: (phone: string, otp: string) => axios.post(`${API_URL}/customer/verify-otp`, { phone, otp }),
    
    // CHANGED: Uses getAuthHeaders which now checks sessionStorage
    getMyOrders: () => axios.get(`${API_URL}/orders/user/my-orders`, getAuthHeaders()),
    
    // Admin
    adminLogin: (creds: any) => axios.post(`${API_URL}/admin/login`, creds),
    getAllOrders: () => axios.get(`${API_URL}/orders`, getAuthHeaders()),
    updateStatus: (id: string, status: string) => axios.patch(`${API_URL}/orders/${id}/status`, { status }, getAuthHeaders()),
    addProduct: (product: any) => axios.post(`${API_URL}/admin/products`, product, getAuthHeaders()),
    deleteProduct: (id: number) => axios.delete(`${API_URL}/admin/products/${id}`, getAuthHeaders()),
};
