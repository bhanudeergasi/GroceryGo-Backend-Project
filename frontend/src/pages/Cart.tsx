import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

export default function Cart() {
    const { cart, updateQuantity, removeFromCart, cartTotal } = useCart();
    const deliveryFee = 10;
    const finalTotal = cartTotal + deliveryFee;

    if (cart.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center h-[60vh]">
                <p className="text-gray-500 mb-4">Your cart is empty</p>
                <Link to="/shop" className="bg-brand text-white px-6 py-2 rounded-lg">Start Shopping</Link>
            </div>
        );
    }

    return (
        <div className="pb-24 pt-4 px-4">
            <h2 className="text-xl font-bold mb-4">My Cart</h2>
            <div className="space-y-4">
                {cart.map(item => (
                    <div key={item.id} className="flex items-center justify-between bg-white p-3 rounded-lg shadow-sm border">
                        <div className="flex items-center space-x-3">
                             <div className="w-12 h-12 bg-gray-100 rounded flex items-center justify-center text-xs">IMG</div>
                             <div>
                                 <h3 className="font-medium">{item.name}</h3>
                                 <p className="text-xs text-gray-500">₹{item.price} x {item.quantity}</p>
                             </div>
                        </div>
                        <div className="flex items-center space-x-3 bg-gray-100 rounded-lg px-2 py-1">
                            <button onClick={() => item.quantity > 1 ? updateQuantity(item.id, -1) : removeFromCart(item.id)}>-</button>
                            <span className="text-sm font-semibold">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-8 bg-white p-4 rounded-xl shadow-lg border">
                <div className="flex justify-between mb-2 text-sm">
                    <span>Item Total</span>
                    <span>₹{cartTotal}</span>
                </div>
                <div className="flex justify-between mb-2 text-sm">
                    <span>Delivery Fee</span>
                    <span>₹{deliveryFee}</span>
                </div>
                {cartTotal >= 100 && (
                    <div className="flex justify-between mb-2 text-sm text-brand font-medium">
                        <span>Offer Applied</span>
                        <span>Free Biscuit!</span>
                    </div>
                )}
                <div className="border-t my-2 pt-2 flex justify-between font-bold text-lg">
                    <span>To Pay</span>
                    <span>₹{finalTotal}</span>
                </div>
                <Link to="/checkout" className="block w-full bg-brand text-center text-white font-bold py-3 rounded-xl mt-4">
                    Proceed to Checkout
                </Link>
            </div>
        </div>
    );
}
