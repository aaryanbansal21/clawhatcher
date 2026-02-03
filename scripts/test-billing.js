// scripts/test-billing.js
// Run with: node scripts/test-billing.js

const fetch = require('node-fetch'); // You might need to install node-fetch if using older node, or use native fetch in Node 18+

async function testProxy() {
    const url = 'http://localhost:3000/api/proxy';

    // Mock payload
    const payload = {
        model: 'gpt-4',
        messages: [
            { role: 'user', content: 'Hello, world! This is a test message to count tokens.' }
        ],
        temperature: 0.7
    };

    console.log('Testing Proxy at:', url);
    console.log('Payload:', JSON.stringify(payload, null, 2));

    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer mock-secret-key'
            },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            const text = await response.text();
            console.error(`Error: ${response.status} - ${text}`);
            return;
        }

        const data = await response.json();
        console.log('Success! Response:', data);

        if (data.usage) {
            console.log('Token Usage:', data.usage);
            const cost = (data.usage.total_tokens / 1000) * 0.03; // Approx GPT-4 cost
            console.log(`Estimated Cost: $${cost.toFixed(4)}`);
        }

    } catch (error) {
        console.error('Test Failed:', error);
    }
}

// Check if server is running
console.log("Ensure your Next.js server is running on localhost:3000 before running this script.");
// testProxy(); 
