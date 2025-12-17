import fs from 'fs';
import path from 'path';

// Types for the Master Data
interface MasterItem {
    title: string;
    description: string;
    image: string;
    variants: { label: string; price: number }[];
}

interface MasterData {
    [category: string]: MasterItem[];
}

// Types for the Output Data (Runtime)
interface RuntimeProduct {
    id: number;
    name: string;
    category: string;
    description: string;
    image: string;
    variants: { unit: string; price: number }[];
    inStock: boolean;
}

const MASTER_FILE = path.join(__dirname, '../data/product-prices.json');
const OUTPUT_FILE = path.join(__dirname, '../data/products.json');

const generate = () => {
    try {
        if (!fs.existsSync(MASTER_FILE)) {
            console.error('❌ product-prices.json not found!');
            return;
        }

        const rawData = fs.readFileSync(MASTER_FILE, 'utf-8');
        const masterData: MasterData = JSON.parse(rawData);
        
        const runtimeProducts: RuntimeProduct[] = [];
        let idCounter = 1;

        // Iterate through categories
        for (const [category, items] of Object.entries(masterData)) {
            items.forEach((item) => {
                runtimeProducts.push({
                    id: idCounter++,
                    name: item.title,
                    category: category.toLowerCase(),
                    description: item.description,
                    image: item.image,
                    variants: item.variants.map(v => ({
                        unit: v.label,
                        price: v.price
                    })),
                    inStock: true
                });
            });
        }

        fs.writeFileSync(OUTPUT_FILE, JSON.stringify(runtimeProducts, null, 2));
        console.log(`✅ Successfully generated ${runtimeProducts.length} products in products.json`);

    } catch (error) {
        console.error('❌ Error generating products:', error);
    }
};

generate();
