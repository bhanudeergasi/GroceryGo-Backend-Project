import { useCart } from '../context/CartContext';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Store, Lock, User } from 'lucide-react';

export default function Navbar() {
    const { itemsCount } = useCart();
    const location = useLocation();
    
    // CHANGED: Check sessionStorage instead of localStorage
    // This ensures login persists on Refresh, but clears on Tab Close
    const isLoggedIn = !!sessionStorage.getItem('customer_token');
    
    const isActive = (path: string) => location.pathname === path ? "text-green-200" : "text-white hover:text-green-100";

    return (
        <nav className="fixed top-0 w-full bg-green-700 text-white shadow-lg z-50">
            <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
                {/* Logo */}
                <Link to="/" className="flex items-center space-x-2 font-bold text-xl tracking-tight">
                    <Store size={24} />
                    <span>GroceryGo</span>
                </Link>
                
                <div className="flex items-center space-x-6">
                    <Link to="/shop" className={`font-medium ${isActive('/shop')}`}>Shop</Link>
                    
                    <Link to="/cart" className="relative group">
                        <ShoppingCart size={24} className={isActive('/cart')} />
                        {itemsCount > 0 && (
                            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center border-2 border-green-700">
                                {itemsCount}
                            </span>
                        )}
                    </Link>

                    {/* Admin Login */}
                    <Link to="/admin-login" className={isActive('/admin-login')} title="Store Owner Login">
                        <Lock size={22} />
                    </Link>

                    {/* Customer Login (Restored & using Session) */}
                    {isLoggedIn ? (
                        <Link to="/my-orders" className={isActive('/my-orders')} title="My Orders">
                            <User size={22} />
                        </Link>
                    ) : (
                        <Link to="/login" className="bg-white text-green-700 px-3 py-1 rounded-full text-sm font-bold hover:bg-green-50 transition">
                            Login
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    );
}
