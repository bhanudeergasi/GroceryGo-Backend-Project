import { Router } from 'express';
import jwt from 'jsonwebtoken';
import { readJSON, writeJSON } from '../utils/db';
import { SECRET_KEY, authenticateToken } from '../middleware/auth';

const router = Router();

// Admin Login
router.post('/login', (req, res) => {
    const { username, password } = req.body;
    // Hardcoded credentials for MVP
    if (username === 'admin' && password === 'admin123') {
        const token = jwt.sign({ username }, SECRET_KEY, { expiresIn: '1h' });
        res.json({ token });
    } else {
        res.status(401).json({ message: 'Invalid credentials' });
    }
});

// Add Product (Protected)
router.post('/products', authenticateToken, (req, res) => {
    const products = readJSON('products.json');
    const newProduct = { id: Date.now(), ...req.body };
    products.push(newProduct);
    writeJSON('products.json', products);
    res.json(newProduct);
});

// Delete Product (Protected)
router.delete('/products/:id', authenticateToken, (req, res) => {
    const products = readJSON('products.json');
    const filtered = products.filter((p: any) => p.id != req.params.id);
    writeJSON('products.json', filtered);
    res.json({ success: true });
});

export default router;
