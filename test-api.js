const https = require('https');

const API_BASE_URL = 'https://j9cwkel4p9.execute-api.us-east-1.amazonaws.com/prod';

function makeRequest(path) {
    return new Promise((resolve, reject) => {
        const url = `${API_BASE_URL}${path}`;
        console.log(`Testing: ${url}`);
        
        https.get(url, (res) => {
            let data = '';
            res.on('data', (chunk) => data += chunk);
            res.on('end', () => {
                try {
                    const jsonData = JSON.parse(data);
                    resolve({ status: res.statusCode, data: jsonData });
                } catch (e) {
                    resolve({ status: res.statusCode, data: data });
                }
            });
        }).on('error', reject);
    });
}

async function runTests() {
    console.log('🚀 Starting Product API Tests\n');
    
    const tests = [
        {
            name: 'Get All Products',
            path: '/products',
            validate: (result) => {
                return result.status === 200 && 
                       result.data.products && 
                       Array.isArray(result.data.products) &&
                       result.data.products.length > 0;
            }
        },
        {
            name: 'Get Product by ID (ELEC001)',
            path: '/products/ELEC001',
            validate: (result) => {
                return result.status === 200 && 
                       result.data.productId === 'ELEC001' &&
                       result.data.name === 'iPhone 15 Pro';
            }
        },
        {
            name: 'Get Product by ID (BOOK001)',
            path: '/products/BOOK001',
            validate: (result) => {
                return result.status === 200 && 
                       result.data.productId === 'BOOK001' &&
                       result.data.category === 'Books';
            }
        },
        {
            name: 'Filter by Category (Electronics)',
            path: '/products?category=Electronics',
            validate: (result) => {
                return result.status === 200 && 
                       result.data.products &&
                       result.data.products.every(p => p.category === 'Electronics') &&
                       result.data.products.length > 0;
            }
        },
        {
            name: 'Filter by Brand (Apple)',
            path: '/products?brand=Apple',
            validate: (result) => {
                return result.status === 200 && 
                       result.data.products &&
                       result.data.products.every(p => p.brand === 'Apple') &&
                       result.data.products.length > 0;
            }
        },
        {
            name: 'Filter by Category (Sports)',
            path: '/products?category=Sports',
            validate: (result) => {
                return result.status === 200 && 
                       result.data.products &&
                       result.data.products.every(p => p.category === 'Sports');
            }
        },
        {
            name: 'Non-existent Product (404 test)',
            path: '/products/NONEXISTENT',
            validate: (result) => {
                return result.status === 404;
            }
        },
        {
            name: 'Pagination Test (limit=5)',
            path: '/products?limit=5',
            validate: (result) => {
                return result.status === 200 && 
                       result.data.products &&
                       result.data.products.length <= 5;
            }
        }
    ];
    
    let passed = 0;
    let failed = 0;
    
    for (const test of tests) {
        try {
            const result = await makeRequest(test.path);
            const isValid = test.validate(result);
            
            if (isValid) {
                console.log(`✅ ${test.name} - PASSED`);
                passed++;
            } else {
                console.log(`❌ ${test.name} - FAILED`);
                console.log(`   Status: ${result.status}`);
                console.log(`   Response: ${JSON.stringify(result.data, null, 2).substring(0, 200)}...`);
                failed++;
            }
        } catch (error) {
            console.log(`❌ ${test.name} - ERROR: ${error.message}`);
            failed++;
        }
        console.log('');
    }
    
    console.log('📊 Test Results:');
    console.log(`✅ Passed: ${passed}`);
    console.log(`❌ Failed: ${failed}`);
    console.log(`📈 Success Rate: ${((passed / (passed + failed)) * 100).toFixed(1)}%`);
    
    if (failed === 0) {
        console.log('\n🎉 All tests passed! The Product API is working correctly.');
    } else {
        console.log('\n⚠️  Some tests failed. Please check the API implementation.');
    }
}

runTests().catch(console.error);
