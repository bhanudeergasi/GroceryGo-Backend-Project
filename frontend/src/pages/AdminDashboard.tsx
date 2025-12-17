import { useEffect, useState } from 'react';
import { api } from '../lib/api';
import { Order, Product } from '../lib/types';
import { useNavigate } from 'react-router-dom';
import { Package, ShoppingBag, LogOut, Plus, Trash2, Search, Clock } from 'lucide-react';

export default function AdminDashboard() {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState<'orders' | 'products'>('orders');
    const [orders, setOrders] = useState<Order[]>([]);
    const [products, setProducts] = useState<Product[]>([]);
    const [searchTerm, setSearchTerm] = useState(''); // NEW: Search State
    
    const [newProd, setNewProd] = useState({ name: '', price: '', unit: '', category: '', image: 'https://placehold.co/100x100', variants: [] });

    useEffect(() => {
        if (!localStorage.getItem('admin_token')) navigate('/admin-login');
        refreshData();
    }, []);

    const refreshData = () => {
        api.getAllOrders().then(res => setOrders(res.data));
        api.getProducts().then(res => setProducts(res.data));
    };

    const handleLogout = () => {
        localStorage.removeItem('admin_token');
        navigate('/admin-login');
    };

    const handleUpdateStatus = async (id: string, status: string) => {
        await api.updateStatus(id, status);
        refreshData();
    };

    // NEW: Search Filter Logic
    const filteredOrders = orders.filter(order => 
        order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.customer.phone.includes(searchTerm)
    );

    // Format time helper
    const formatTime = (isoString: string) => {
        if(!isoString) return '-';
        return new Date(isoString).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    return (
        <div className="max-w-6xl mx-auto px-4 py-8">
            <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                <h1 className="text-2xl font-bold">Admin Dashboard</h1>
                <button onClick={handleLogout} className="flex items-center text-red-500 hover:bg-red-50 px-3 py-1 rounded">
                    <LogOut size={18} className="mr-2" /> Logout
                </button>
            </div>

            <div className="flex space-x-4 mb-6 border-b">
                <button onClick={() => setActiveTab('orders')} className={`pb-3 px-4 font-medium flex items-center ${activeTab === 'orders' ? 'border-b-2 border-green-600 text-green-600' : 'text-gray-500'}`}>
                    <Package size={18} className="mr-2" /> Orders
                </button>
                <button onClick={() => setActiveTab('products')} className={`pb-3 px-4 font-medium flex items-center ${activeTab === 'products' ? 'border-b-2 border-green-600 text-green-600' : 'text-gray-500'}`}>
                    <ShoppingBag size={18} className="mr-2" /> Products
                </button>
            </div>

            {activeTab === 'orders' ? (
                <div>
                    {/* NEW: Search Bar */}
                    <div className="mb-4 relative">
                        <input 
                            type="text" 
                            placeholder="Search Order ID, Name or Phone..." 
                            className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <Search className="absolute left-3 top-2.5 text-gray-400" size={20} />
                    </div>

                    <div className="card overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-gray-50 border-b">
                                <tr>
                                    <th className="p-3">ID & Time</th>
                                    <th className="p-3">Customer</th>
                                    <th className="p-3">Status</th>
                                    <th className="p-3">Update</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredOrders.map(order => (
                                    <tr key={order.id} className="border-b last:border-0 hover:bg-gray-50">
                                        <td className="p-3">
                                            <div className="font-mono text-sm font-bold">{order.id}</div>
                                            <div className="text-xs text-gray-500 flex items-center mt-1">
                                                <Clock size={12} className="mr-1"/> 
                                                {/* Show latest update time */}
                                                {formatTime(order.timeline?.[order.timeline.length - 1]?.timestamp || order.createdAt)}
                                            </div>
                                        </td>
                                        <td className="p-3">
                                            <div className="font-bold text-gray-800">{order.customer.name}</div>
                                            <div className="text-xs text-gray-500">{order.customer.phone}</div>
                                            <div className="text-xs font-bold mt-1">₹{order.total}</div>
                                        </td>
                                        <td className="p-3">
                                            <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                                                order.status === 'Delivered' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                                            }`}>
                                                {order.status}
                                            </span>
                                        </td>
                                        <td className="p-3">
                                            <select 
                                                className="border rounded p-1 text-sm bg-white cursor-pointer hover:border-green-500"
                                                value={order.status}
                                                onChange={(e) => handleUpdateStatus(order.id, e.target.value)}
                                            >
                                                <option>Received</option>
                                                <option>Packing</option>
                                                <option>Out for Delivery</option>
                                                <option>Delivered</option>
                                            </select>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        {filteredOrders.length === 0 && <p className="text-center p-4 text-gray-500">No orders found.</p>}
                    </div>
                </div>
            ) : (
                <div className="text-center py-10 text-gray-500">
                    <ShoppingBag size={40} className="mx-auto mb-2 text-gray-300"/>
                    Product Management is simplified for this view.
                </div>
            )}
        </div>
    );
}
