const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, PutCommand } = require('@aws-sdk/lib-dynamodb');

const client = new DynamoDBClient({ region: 'us-east-1' });
const docClient = DynamoDBDocumentClient.from(client);

const sampleProducts = [
  {
    productId: 'ELEC001',
    name: 'iPhone 15 Pro',
    category: 'Electronics',
    brand: 'Apple',
    description: 'Latest iPhone with advanced camera system',
    price: 999.99,
    specifications: {
      storage: '256GB',
      color: 'Natural Titanium',
      display: '6.1-inch Super Retina XDR'
    },
    tags: ['smartphone', 'premium', 'camera'],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    productId: 'ELEC002',
    name: 'MacBook Air M3',
    category: 'Electronics',
    brand: 'Apple',
    description: 'Ultra-thin laptop with M3 chip',
    price: 1299.99,
    specifications: {
      processor: 'Apple M3',
      memory: '16GB',
      storage: '512GB SSD'
    },
    tags: ['laptop', 'portable', 'performance'],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    productId: 'CLOTH001',
    name: 'Classic Cotton T-Shirt',
    category: 'Clothing',
    brand: 'Uniqlo',
    description: 'Comfortable everyday cotton t-shirt',
    price: 19.99,
    specifications: {
      material: '100% Cotton',
      fit: 'Regular',
      care: 'Machine washable'
    },
    tags: ['casual', 'cotton', 'basic'],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    productId: 'CLOTH002',
    name: 'Running Shoes',
    category: 'Clothing',
    brand: 'Nike',
    description: 'Lightweight running shoes for daily training',
    price: 129.99,
    specifications: {
      type: 'Running',
      weight: '8.5 oz',
      drop: '10mm'
    },
    tags: ['running', 'athletic', 'lightweight'],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    productId: 'HOME001',
    name: 'Ergonomic Office Chair',
    category: 'Home & Garden',
    brand: 'Herman Miller',
    description: 'Professional ergonomic office chair',
    price: 599.99,
    specifications: {
      material: 'Mesh and fabric',
      adjustable: 'Height, armrests, lumbar',
      warranty: '12 years'
    },
    tags: ['office', 'ergonomic', 'furniture'],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    productId: 'HOME002',
    name: 'Cordless Drill Set',
    category: 'Home & Garden',
    brand: 'DeWalt',
    description: '20V MAX cordless drill with accessories',
    price: 149.99,
    specifications: {
      voltage: '20V MAX',
      battery: 'Lithium-ion',
      torque: '300 UWO'
    },
    tags: ['tools', 'cordless', 'construction'],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    productId: 'BOOK001',
    name: 'The Pragmatic Programmer',
    category: 'Books',
    brand: 'Addison-Wesley',
    description: 'Classic programming book for software developers',
    price: 49.99,
    specifications: {
      pages: '352',
      format: 'Paperback',
      edition: '20th Anniversary Edition'
    },
    tags: ['programming', 'software', 'technical'],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    productId: 'BOOK002',
    name: 'Dune',
    category: 'Books',
    brand: 'Ace Books',
    description: 'Epic science fiction novel by Frank Herbert',
    price: 16.99,
    specifications: {
      pages: '688',
      format: 'Mass Market Paperback',
      genre: 'Science Fiction'
    },
    tags: ['fiction', 'sci-fi', 'classic'],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    productId: 'SPORT001',
    name: 'Yoga Mat',
    category: 'Sports',
    brand: 'Manduka',
    description: 'Premium yoga mat for all practice levels',
    price: 89.99,
    specifications: {
      thickness: '6mm',
      material: 'Natural rubber',
      dimensions: '71" x 24"'
    },
    tags: ['yoga', 'fitness', 'exercise'],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    productId: 'SPORT002',
    name: 'Basketball',
    category: 'Sports',
    brand: 'Spalding',
    description: 'Official size basketball for indoor/outdoor play',
    price: 29.99,
    specifications: {
      size: 'Official (29.5")',
      material: 'Composite leather',
      surface: 'Indoor/Outdoor'
    },
    tags: ['basketball', 'sports', 'outdoor'],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
];

async function populateData() {
  const tableName = 'ProductsTable110320251720';
  
  console.log(`Populating ${sampleProducts.length} products into ${tableName}...`);
  
  for (const product of sampleProducts) {
    try {
      const command = new PutCommand({
        TableName: tableName,
        Item: product
      });
      
      await docClient.send(command);
      console.log(`✓ Added product: ${product.productId} - ${product.name}`);
    } catch (error) {
      console.error(`✗ Failed to add product ${product.productId}:`, error.message);
    }
  }
  
  console.log('Sample data population completed!');
}

populateData().catch(console.error);
