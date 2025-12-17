export interface Variant {
    unit: string;
    price: number;
}

export interface Product {
    id: number;
    name: string;
    category: string;
    description: string;
    image: string;
    variants: Variant[];
    inStock: boolean;
}

export interface CartItem {
    id: number;
    name: string;
    price: number;
    unit: string;
    category: string;
    image: string;
    quantity: number;
}

// NEW: Timeline Step Interface
export interface TimelineStep {
    status: string;
    timestamp: string;
}

export interface Order {
    id: string;
    items: CartItem[];
    total: number;
    subtotal: number;
    deliveryFee: number;
    status: string;
    createdAt: string;
    // NEW: Array to store history
    timeline: TimelineStep[]; 
    customer: {
        name: string;
        address: string;
        phone: string;
    }
}
