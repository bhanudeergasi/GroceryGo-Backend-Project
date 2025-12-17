import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../lib/api';
import { Product } from '../lib/types';
import ProductCard from '../components/ProductCard';
import { Search, SlidersHorizontal, ShoppingBag } from 'lucide-react';

const CATEGORIES = [
    { id: 'all', label: 'All' },
    { id: 'vegetables', label: 'Vegetables' },
    { id: 'fruits', label: 'Fruits' },
    { id: 'groceries', label: 'Groceries' },
    { id: 'dairy', label: 'Dairy & Eggs' },
    { id: 'bakery', label: 'Bakery' },
    { id: 'cosmetics', label: 'Personal Care' },
];

export default function Shop() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchParams, setSearchParams] = useSearchParams();
    
    const category = searchParams.get('category') || 'all';
    const searchQuery = searchParams.get('q') || '';

    useEffect(() => {
        setLoading(true);
        // Scroll to top on category change
        window.scrollTo(0,0);
        
        api.getProducts({ 
            category: category === 'all' ? undefined : category,
            q: searchQuery
        })
        .then(res => {
            setProducts(res.data);
            setLoading(false);
        })
        .catch(err => {
            console.error(err);
            setLoading(false);
        });
    }, [category, searchQuery]);

    const handleCategory = (id: string) => {
        setSearchParams(prev => {
            prev.set('category', id);
            return prev;
        });
    };

    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearchParams(prev => {
            if (e.target.value) prev.set('q', e.target.value);
            else prev.delete('q');
            return prev;
        });
    };

    return (
        <div className="max-w-7xl mx-auto px-4 py-6 min-h-screen">
            {/* Header Area */}
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                    <ShoppingBag className="text-green-600" />
                    Marketplace
                </h1>
                
                {/* Search Bar */}
                <div className="relative max-w-lg">
                    <input 
                        type="text"
                        placeholder="Search for onion, milk, bread..."
                        className="w-full pl-11 pr-4 py-3 rounded-xl border-none bg-white shadow-sm ring-1 ring-gray-200 focus:ring-2 focus:ring-green-500 outline-none transition-all"
                        value={searchQuery}
                        onChange={handleSearch}
                    />
                    <Search className="absolute left-4 top-3.5 text-gray-400" size={20} />
                </div>
            </div>

            <div className="flex flex-col md:flex-row gap-8">
                {/* Sidebar (Desktop) / Tabs (Mobile) */}
                <aside className="w-full md:w-64 flex-shrink-0">
                    <div className="sticky top-24 bg-white rounded-xl shadow-sm border border-gray-100 p-2 md:p-4">
                        <div className="hidden md:flex items-center gap-2 mb-4 font-bold text-gray-700 px-2">
                            <SlidersHorizontal size={18} /> Filters
                        </div>
                        
                        <div className="flex flex-row md:flex-col overflow-x-auto md:overflow-visible gap-2 pb-2 md:pb-0 scrollbar-hide">
                            {CATEGORIES.map(cat => (
                                <button
                                    key={cat.id}
                                    onClick={() => handleCategory(cat.id)}
                                    className={`px-4 py-2.5 rounded-lg text-sm font-medium text-left whitespace-nowrap transition-all flex-shrink-0 ${
                                        category === cat.id 
                                        ? 'bg-green-600 text-white shadow-md shadow-green-200' 
                                        : 'text-gray-600 hover:bg-green-50'
                                    }`}
                                >
                                    {cat.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </aside>

                {/* Product Grid */}
                <main className="flex-1">
                    {loading ? (
                        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                            {[...Array(8)].map((_, i) => (
                                <div key={i} className="bg-white h-80 rounded-xl animate-pulse border border-gray-100" />
                            ))}
                        </div>
                    ) : products.length === 0 ? (
                        <div className="text-center py-20 bg-white rounded-xl border border-dashed border-gray-300">
                            <div className="bg-gray-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Search className="text-gray-400" />
                            </div>
                            <h3 className="text-lg font-bold text-gray-700">No products found</h3>
                            <p className="text-gray-500">Try adjusting your search or filter.</p>
                            <button 
                                onClick={() => setSearchParams({ category: 'all' })}
                                className="mt-4 text-green-600 font-bold hover:underline"
                            >
                                Clear all filters
                            </button>
                        </div>
                    ) : (
                        <div>
                             <p className="text-sm text-gray-500 mb-4">
                                Showing <strong>{products.length}</strong> items in <span className="capitalize">{category}</span>
                            </p>
                            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                                {products.map(product => (
                                    <ProductCard key={product.id} product={product} />
                                ))}
                            </div>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
}
