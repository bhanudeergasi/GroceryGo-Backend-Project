import { useState, useEffect } from 'react';
import { Product, Variant } from '../lib/types';
import { useCart } from '../context/CartContext';
import { Plus, Check } from 'lucide-react';

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    const { addToCart } = useCart();
    const [selectedVariant, setSelectedVariant] = useState<Variant>(product.variants[0]);
    const [isAdded, setIsAdded] = useState(false);

    // Reset variant when product prop changes (e.g. search results refresh)
    useEffect(() => {
        setSelectedVariant(product.variants[0]);
    }, [product]);

    const handleAdd = () => {
        addToCart({
            id: product.id,
            name: product.name,
            category: product.category,
            image: product.image,
            price: selectedVariant.price,
            unit: selectedVariant.unit,
            quantity: 1
        });
        
        // Visual feedback
        setIsAdded(true);
        setTimeout(() => setIsAdded(false), 1000);
    };

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col h-full group hover:shadow-md transition-all duration-300">
            {/* Image Area */}
            <div className="relative h-48 overflow-hidden bg-gray-50 p-4">
                <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                />
            </div>

            {/* Content Area */}
            <div className="p-4 flex-1 flex flex-col">
                <div className="mb-2">
                    <span className="text-[10px] uppercase font-bold text-green-600 bg-green-50 px-2 py-1 rounded-full">
                        {product.category}
                    </span>
                </div>
                
                <h3 className="font-bold text-gray-800 leading-tight mb-1 text-sm md:text-base line-clamp-2">
                    {product.name}
                </h3>
                <p className="text-xs text-gray-500 line-clamp-2 mb-4">
                    {product.description}
                </p>

                {/* Variant & Price Action - Pushed to bottom */}
                <div className="mt-auto">
                    <div className="bg-gray-50 rounded-lg p-2 mb-3">
                        <label className="text-[10px] font-bold text-gray-400 block mb-1">PACK SIZE</label>
                        <select 
                            className="w-full bg-white border border-gray-200 text-xs font-medium rounded p-1.5 outline-none focus:border-green-500"
                            value={selectedVariant.unit}
                            onChange={(e) => {
                                const v = product.variants.find(v => v.unit === e.target.value);
                                if (v) setSelectedVariant(v);
                            }}
                        >
                            {product.variants.map(v => (
                                <option key={v.unit} value={v.unit}>
                                    {v.unit} - ₹{v.price}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="flex items-center justify-between">
                        <span className="text-lg font-bold text-gray-900">
                            ₹{selectedVariant.price}
                        </span>
                        
                        <button 
                            onClick={handleAdd}
                            className={`flex items-center gap-1 px-4 py-2 rounded-lg font-bold text-sm transition-all duration-200 ${
                                isAdded 
                                ? 'bg-green-600 text-white' 
                                : 'bg-green-50 text-green-700 hover:bg-green-100'
                            }`}
                        >
                            {isAdded ? <Check size={16} /> : <Plus size={16} />}
                            {isAdded ? 'ADDED' : 'ADD'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
