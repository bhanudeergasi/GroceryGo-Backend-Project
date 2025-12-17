import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { api } from '../lib/api';
import { useNavigate } from 'react-router-dom';

export default function Checkout() {
    const { cart, clearCart, cartTotal } = useCart();
    const navigate = useNavigate();
    const [form, setForm] = useState({ name: '', phone: '', address: '' });
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await api.createOrder({
                customer: form,
                items: cart
            });
            clearCart();
            navigate(`/status/${res.data.id}`);
        } catch (error) {
            alert('Order failed');
        } finally {
            setLoading(false);
        }
    };

    if (cart.length === 0) return <div>Cart is empty</div>;

    return (
        <div className="p-4">
            <h2 className="text-xl font-bold mb-6">Checkout</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Name</label>
                    <input 
                        required
                        className="w-full border p-2 rounded-lg mt-1"
                        value={form.name}
                        onChange={e => setForm({...form, name: e.target.value})}
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Phone</label>
                    <input 
                        required
                        type="tel"
                        className="w-full border p-2 rounded-lg mt-1"
                        value={form.phone}
                        onChange={e => setForm({...form, phone: e.target.value})}
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Address (within 2km)</label>
                    <textarea 
                        required
                        rows={3}
                        className="w-full border p-2 rounded-lg mt-1"
                        value={form.address}
                        onChange={e => setForm({...form, address: e.target.value})}
                    />
                </div>

                <div className="bg-yellow-50 p-3 rounded-lg text-sm border border-yellow-200">
                    <p>Total to Pay: <strong>₹{cartTotal + 10}</strong></p>
                    <p className="text-gray-500">Payment method: Cash/UPI on Delivery</p>
                </div>

                <button 
                    disabled={loading}
                    type="submit" 
                    className="w-full bg-brand text-white font-bold py-3 rounded-xl disabled:opacity-50"
                >
                    {loading ? 'Placing Order...' : 'Confirm Order'}
                </button>
            </form>
        </div>
    );
}
