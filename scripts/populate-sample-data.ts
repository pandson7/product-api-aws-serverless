import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient, PutCommand } from '@aws-sdk/lib-dynamodb';

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);

const sampleProducts = [
  {
    id: 'prod-001',
    name: 'MacBook Pro 16-inch',
    category: 'Electronics',
    brand: 'Apple',
    description: 'High-performance laptop for professionals',
    price: 2499.99,
    specifications: {
      processor: 'M2 Pro',
      memory: '16GB',
      storage: '512GB SSD',
      display: '16.2-inch Liquid Retina XDR'
    },
    tags: ['laptop', 'professional', 'high-performance'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'prod-002',
    name: 'iPhone 15 Pro',
    category: 'Electronics',
    brand: 'Apple',
    description: 'Latest flagship smartphone',
    price: 999.99,
    specifications: {
      processor: 'A17 Pro',
      storage: '128GB',
      camera: '48MP Main',
      display: '6.1-inch Super Retina XDR'
    },
    tags: ['smartphone', 'flagship', 'camera'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'prod-003',
    name: 'Samsung Galaxy S24 Ultra',
    category: 'Electronics',
    brand: 'Samsung',
    description: 'Premium Android smartphone with S Pen',
    price: 1199.99,
    specifications: {
      processor: 'Snapdragon 8 Gen 3',
      memory: '12GB',
      storage: '256GB',
      display: '6.8-inch Dynamic AMOLED 2X'
    },
    tags: ['smartphone', 'android', 's-pen'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'prod-004',
    name: 'Nike Air Max 270',
    category: 'Sports & Outdoors',
    brand: 'Nike',
    description: 'Comfortable running shoes with Air Max technology',
    price: 150.00,
    specifications: {
      material: 'Mesh and synthetic',
      sole: 'Rubber with Air Max unit',
      weight: '310g'
    },
    tags: ['shoes', 'running', 'comfort'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'prod-005',
    name: 'Levi\'s 501 Original Jeans',
    category: 'Clothing',
    brand: 'Levi\'s',
    description: 'Classic straight-leg jeans',
    price: 89.99,
    specifications: {
      material: '100% Cotton',
      fit: 'Straight',
      rise: 'Mid-rise'
    },
    tags: ['jeans', 'classic', 'denim'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'prod-006',
    name: 'KitchenAid Stand Mixer',
    category: 'Home & Garden',
    brand: 'KitchenAid',
    description: 'Professional-grade stand mixer for baking',
    price: 379.99,
    specifications: {
      capacity: '5 quarts',
      power: '325 watts',
      attachments: 'Dough hook, flat beater, wire whip'
    },
    tags: ['kitchen', 'baking', 'appliance'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'prod-007',
    name: 'The Great Gatsby',
    category: 'Books',
    brand: 'Scribner',
    description: 'Classic American novel by F. Scott Fitzgerald',
    price: 14.99,
    specifications: {
      pages: 180,
      format: 'Paperback',
      isbn: '978-0-7432-7356-5'
    },
    tags: ['book', 'classic', 'literature'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'prod-008',
    name: 'Sony WH-1000XM5',
    category: 'Electronics',
    brand: 'Sony',
    description: 'Wireless noise-canceling headphones',
    price: 399.99,
    specifications: {
      battery: '30 hours',
      connectivity: 'Bluetooth 5.2',
      features: 'Active Noise Canceling, Quick Charge'
    },
    tags: ['headphones', 'wireless', 'noise-canceling'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'prod-009',
    name: 'Adidas Ultraboost 22',
    category: 'Sports & Outdoors',
    brand: 'Adidas',
    description: 'High-performance running shoes with Boost technology',
    price: 190.00,
    specifications: {
      material: 'Primeknit upper',
      sole: 'Boost midsole with Continental rubber outsole',
      weight: '320g'
    },
    tags: ['shoes', 'running', 'boost'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'prod-010',
    name: 'Dyson V15 Detect',
    category: 'Home & Garden',
    brand: 'Dyson',
    description: 'Cordless vacuum cleaner with laser dust detection',
    price: 749.99,
    specifications: {
      battery: '60 minutes',
      suction: '230 AW',
      features: 'Laser dust detection, LCD screen'
    },
    tags: ['vacuum', 'cordless', 'cleaning'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

async function populateData(tableName: string) {
  console.log(`Populating sample data to table: ${tableName}`);
  
  for (const product of sampleProducts) {
    try {
      await docClient.send(new PutCommand({
        TableName: tableName,
        Item: product
      }));
      console.log(`✓ Added product: ${product.name}`);
    } catch (error) {
      console.error(`✗ Failed to add product ${product.name}:`, error);
    }
  }
  
  console.log('Sample data population completed!');
}

// Get table name from command line argument
const tableName = process.argv[2];
if (!tableName) {
  console.error('Usage: ts-node populate-sample-data.ts <table-name>');
  process.exit(1);
}

populateData(tableName).catch(console.error);
