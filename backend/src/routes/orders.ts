import { Router } from 'express';
import { readJSON, writeJSON } from '../utils/db';
import { authenticateToken } from '../middleware/auth';

const router = Router();

// Create Order
router.post('/', (req, res) => {
    const { customer, items } = req.body;
    const products = readJSON('products.json');
    
    let subtotal = 0;
    const finalItems = items.map((item: any) => {
        const product = products.find((p: any) => p.id === item.id);
        if (product) {
            subtotal += product.price * item.quantity;
            return { ...item, price: product.price, name: product.name };
        }
        return item;
    });

    const deliveryFee = 10;
    const total = subtotal + deliveryFee;
    
    // NEW: Initialize timeline
    const now = new Date().toISOString();
    const initialStatus = 'Received';
    
    const newOrder = {
        id: 'ORD-' + Date.now().toString().slice(-6),
        customer,
        items: finalItems,
        subtotal,
        deliveryFee,
        total,
        status: initialStatus,
        createdAt: now,
        // Create the timeline history
        timeline: [
            { status: initialStatus, timestamp: now }
        ]
    };

    const orders = readJSON('orders.json');
    orders.push(newOrder);
    writeJSON('orders.json', orders);

    res.status(201).json(newOrder);
});

// Update Status (with Timestamp recording)
router.patch('/:id/status', (req, res) => {
    const { status } = req.body;
    const orders = readJSON('orders.json');
    const index = orders.findIndex((o: any) => o.id === req.params.id);
    
    if (index !== -1) {
        const timestamp = new Date().toISOString();
        
        // Update current status
        orders[index].status = status;
        
        // Ensure timeline exists (for old orders)
        if (!orders[index].timeline) {
            orders[index].timeline = [];
        }

        // Add new step to history
        orders[index].timeline.push({ status, timestamp });
        
        writeJSON('orders.json', orders);
        res.json(orders[index]);
    } else {
        res.status(404).json({ message: 'Order not found' });
    }
});

// Get "My Orders"
router.get('/user/my-orders', authenticateToken, (req, res) => {
    const user = (req as any).user;
    const orders = readJSON('orders.json');
    const myOrders = orders.filter((o: any) => o.customer.phone === user.phone);
    res.json(myOrders.reverse());
});

// Get Order by ID
router.get('/:id', (req, res) => {
    const orders = readJSON('orders.json');
    const order = orders.find((o: any) => o.id === req.params.id);
    if (order) res.json(order);
    else res.status(404).json({ message: 'Order not found' });
});

// Get All Orders
router.get('/', (req, res) => {
    const orders = readJSON('orders.json');
    res.json(orders.reverse());
});

export default router;
