import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../lib/api';
import { Order } from '../lib/types';
import { CheckCircle, Clock, Truck, Package, ArrowLeft } from 'lucide-react';

export default function OrderStatus() {
    const { id } = useParams();
    const [order, setOrder] = useState<Order | null>(null);
    const [loading, setLoading] = useState(true);

    const fetchOrder = async () => {
        try {
            const res = await api.getOrder(id!);
            setOrder(res.data);
            setLoading(false);
        } catch (e) { 
            console.error(e);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrder();
        const interval = setInterval(fetchOrder, 5000); 
        return () => clearInterval(interval);
    }, [id]);

    if (loading) return <div className="p-10 text-center text-gray-500">Finding your order...</div>;
    if (!order) return <div className="p-10 text-center text-red-500">Order not found.</div>;

    const steps = ['Received', 'Packing', 'Out for Delivery', 'Delivered'];
    const currentStepIndex = steps.indexOf(order.status);
    const icons = [Clock, Package, Truck, CheckCircle];

    // NEW: Helper to find time for a specific status
    const getTimeForStep = (stepName: string) => {
        if (!order.timeline) return null;
        const entry = order.timeline.find(t => t.status === stepName);
        if (!entry) return null;
        return new Date(entry.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    return (
        <div className="max-w-3xl mx-auto px-4 py-8">
            <Link to="/shop" className="text-gray-500 hover:text-green-600 flex items-center mb-6">
                <ArrowLeft size={18} className="mr-1" /> Back to Shop
            </Link>

            <div className="card mb-8">
                <div className="flex justify-between items-start border-b border-gray-100 pb-4 mb-6">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-800">Order Status</h1>
                        <p className="text-gray-500 text-sm">Order ID: <span className="font-mono text-gray-700">{order.id}</span></p>
                    </div>
                    {/* Display Last Updated Time */}
                    <div className="text-right">
                        <p className="text-sm text-gray-500">Last Updated</p>
                        <p className="font-bold text-green-600">
                             {order.timeline && order.timeline.length > 0 
                                ? new Date(order.timeline[order.timeline.length - 1].timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                                : new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                             }
                        </p>
                    </div>
                </div>

                <div className="relative space-y-8 px-2">
                    <div className="absolute left-6 top-2 bottom-2 w-0.5 bg-gray-200" />

                    {steps.map((step, index) => {
                        const Icon = icons[index];
                        const isCompleted = index <= currentStepIndex;
                        const isCurrent = index === currentStepIndex;
                        const stepTime = getTimeForStep(step); // Get the time
                        
                        return (
                            <div key={step} className={`relative flex items-center justify-between ${isCompleted ? 'opacity-100' : 'opacity-40'}`}>
                                <div className="flex items-center space-x-6">
                                    <div className={`relative z-10 w-12 h-12 rounded-full flex items-center justify-center border-4 transition-all duration-500 ${
                                        isCompleted ? 'bg-green-600 border-green-100 text-white shadow-lg' : 'bg-white border-gray-200 text-gray-400'
                                    }`}>
                                        <Icon size={20} />
                                    </div>
                                    <div>
                                        <h3 className={`font-bold text-lg ${isCompleted ? 'text-gray-800' : 'text-gray-400'}`}>{step}</h3>
                                        {isCurrent && <p className="text-xs text-green-600 font-bold animate-pulse">Processing...</p>}
                                    </div>
                                </div>
                                
                                {/* NEW: Display Timestamp if available */}
                                {stepTime && (
                                    <div className="text-right pr-4">
                                        <span className="text-xs font-bold text-gray-500 bg-gray-100 px-2 py-1 rounded-md">
                                            {stepTime}
                                        </span>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>

            <div className="card bg-gray-50">
                <h3 className="font-bold text-gray-700 mb-4">Order Summary</h3>
                <div className="space-y-2">
                    {order.items.map((item, idx) => (
                        <div key={idx} className="flex justify-between text-sm text-gray-600">
                            <span>{item.quantity} x {item.name}</span>
                            <span className="font-medium">₹{item.price * item.quantity}</span>
                        </div>
                    ))}
                </div>
                <div className="border-t border-gray-200 mt-4 pt-4 flex justify-between items-center">
                    <span className="text-gray-500">Total Paid</span>
                    <span className="text-xl font-bold text-gray-800">₹{order.total}</span>
                </div>
            </div>
        </div>
    );
}
