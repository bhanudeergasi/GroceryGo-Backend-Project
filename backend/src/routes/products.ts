import { Router } from 'express';
import { readJSON } from '../utils/db';

const router = Router();

router.get('/', (req, res) => {
    const products = readJSON('products.json');
    
    let result = products;
    const { category, q, id } = req.query;

    // 1. Filter by Single ID
    if (id) {
        result = products.filter((p: any) => p.id == id);
    }

    // 2. Filter by Category
    if (category && category !== 'all') {
        result = result.filter((p: any) => p.category.toLowerCase() === (category as string).toLowerCase());
    }

    // 3. Filter by Search Query (Name or Description)
    if (q) {
        const query = (q as string).toLowerCase();
        result = result.filter((p: any) => 
            p.name.toLowerCase().includes(query) || 
            p.description.toLowerCase().includes(query)
        );
    }

    res.json(result);
});

export default router;
