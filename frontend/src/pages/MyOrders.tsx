import { useEffect, useState } from 'react';
import { api } from '../lib/api';
import { Order } from '../lib/types';
import { useNavigate, Link } from 'react-router-dom';
import { Package, ChevronRight, Clock } from 'lucide-react';

export default function MyOrders() {
    const [orders, setOrders] = useState<Order[]>([]);
    const navigate = useNavigate();

    useEffect(() => {
        // CHANGED: Check sessionStorage
        const token = sessionStorage.getItem('customer_token');
        if (!token) {
            navigate('/login');
            return;
        }

        api.getMyOrders()
            .then(res => setOrders(res.data))
            .catch(() => {
                sessionStorage.removeItem('customer_token');
                navigate('/login');
            });
    }, []);

    if (orders.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center h-[60vh] text-center px-4">
                <div className="bg-gray-100 p-4 rounded-full mb-4"><Package size={40} className="text-gray-400" /></div>
                <h2 className="text-xl font-bold text-gray-700">No orders yet</h2>
                <p className="text-gray-500 mb-6">Looks like you haven't placed an order yet.</p>
                <Link to="/shop" className="btn-primary">Start Shopping</Link>
            </div>
        );
    }

    return (
        <div className="max-w-3xl mx-auto px-4 py-8">
            <h1 className="text-2xl font-bold mb-6">My Orders</h1>
            <div className="space-y-4">
                {orders.map(order => (
                    <div 
                        key={order.id} 
                        onClick={() => navigate(`/status/${order.id}`)}
                        className="card hover:border-green-500 cursor-pointer transition-all flex justify-between items-center"
                    >
                        <div className="flex items-center space-x-4">
                            <div className="bg-green-50 p-3 rounded-full text-green-600">
                                <Package size={24} />
                            </div>
                            <div>
                                <p className="font-bold text-gray-800">Order #{order.id}</p>
                                <p className="text-xs text-gray-500 flex items-center">
                                    <Clock size={12} className="mr-1" /> 
                                    {new Date(order.createdAt).toLocaleDateString()}
                                </p>
                                <p className="text-sm font-medium mt-1">₹{order.total} • {order.items.length} Items</p>
                            </div>
                        </div>
                        <div className="text-right">
                            <span className={`px-2 py-1 rounded text-xs font-bold ${
                                order.status === 'Delivered' ? 'bg-gray-100 text-gray-600' : 'bg-green-100 text-green-700'
                            }`}>
                                {order.status}
                            </span>
                            <ChevronRight size={16} className="text-gray-400 mt-2 ml-auto" />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
