import { useNavigate } from 'react-router-dom';
import { MapPin, ArrowRight, ShoppingBag, Clock, Tag } from 'lucide-react';

export default function Home() {
    const navigate = useNavigate();

    const categories = [
        { id: 'vegetables', name: 'Fresh Veggies', image: 'https://images.unsplash.com/photo-1597362925123-77861d3fbac7?auto=format&fit=crop&w=300&q=80', color: 'bg-green-50 text-green-800' },
        { id: 'fruits', name: 'Fresh Fruits', image: 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=300&q=80', color: 'bg-orange-50 text-orange-800' },
        { id: 'groceries', name: 'Daily Staples', image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=300&q=80', color: 'bg-blue-50 text-blue-800' },
        { id: 'bakery', name: 'Bakery', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=300&q=80', color: 'bg-yellow-50 text-yellow-800' },
    ];

    return (
        <div className="flex flex-col min-h-screen bg-gray-50">
            {/* Hero Section */}
            <div className="bg-gradient-to-br from-green-700 to-green-900 text-white pb-20 pt-12 px-6 rounded-b-[2.5rem] shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -mr-20 -mt-20"></div>
                <div className="absolute bottom-0 left-0 w-40 h-40 bg-white opacity-5 rounded-full -ml-10 -mb-10"></div>
                
                <div className="max-w-4xl mx-auto text-center relative z-10">
                    <span className="bg-green-600 text-green-100 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4 inline-block">
                        10 Minute Delivery
                    </span>
                    <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight tracking-tight">
                        Groceries at <br/><span className="text-green-300">warp speed</span>
                    </h1>
                    <p className="text-green-100 text-lg mb-8 max-w-lg mx-auto leading-relaxed">
                        From fresh farm produce to daily essentials, we deliver quality directly to your doorstep.
                    </p>
                    
                    <div className="bg-white p-2 rounded-full shadow-2xl max-w-md mx-auto flex items-center pl-6 transition-transform hover:scale-105 duration-300">
                        <MapPin className="text-green-600 mr-3 flex-shrink-0" size={24} />
                        <input 
                            type="text" 
                            placeholder="Enter Pincode" 
                            className="flex-1 outline-none text-gray-700 font-medium bg-transparent"
                        />
                        <button 
                            onClick={() => navigate('/shop')}
                            className="bg-green-600 hover:bg-green-800 text-white px-8 py-3 rounded-full font-bold transition-all shadow-lg"
                        >
                            Shop
                        </button>
                    </div>
                </div>
            </div>

            {/* Features Strip */}
            <div className="max-w-6xl mx-auto px-6 -mt-10 grid grid-cols-1 md:grid-cols-3 gap-4 relative z-20">
                <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 flex items-center gap-4">
                    <div className="bg-green-100 p-3 rounded-full text-green-700"><ShoppingBag size={24} /></div>
                    <div><h3 className="font-bold">5000+ Items</h3><p className="text-xs text-gray-500">Wide assortment</p></div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 flex items-center gap-4">
                    <div className="bg-blue-100 p-3 rounded-full text-blue-700"><Clock size={24} /></div>
                    <div><h3 className="font-bold">Super Fast</h3><p className="text-xs text-gray-500">Delivery in 10 mins</p></div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 flex items-center gap-4">
                    <div className="bg-orange-100 p-3 rounded-full text-orange-700"><Tag size={24} /></div>
                    <div><h3 className="font-bold">Best Prices</h3><p className="text-xs text-gray-500">Cheaper than market</p></div>
                </div>
            </div>

            {/* Categories Grid */}
            <div className="max-w-6xl mx-auto px-6 py-16 w-full">
                <div className="flex justify-between items-end mb-8">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-800">Shop by Category</h2>
                        <p className="text-gray-500 text-sm mt-1">Freshness you can trust</p>
                    </div>
                    <button onClick={() => navigate('/shop')} className="text-green-600 font-bold flex items-center hover:bg-green-50 px-3 py-2 rounded-lg transition-colors">
                        View All <ArrowRight size={18} className="ml-2" />
                    </button>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {categories.map(cat => (
                        <div 
                            key={cat.id} 
                            onClick={() => navigate(`/shop?category=${cat.id}`)} 
                            className="group cursor-pointer"
                        >
                            <div className="relative overflow-hidden rounded-2xl mb-3 shadow-md aspect-square">
                                <img 
                                    src={cat.image} 
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                                />
                                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
                            </div>
                            <h3 className="text-center font-bold text-gray-800 group-hover:text-green-600 transition-colors">{cat.name}</h3>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
