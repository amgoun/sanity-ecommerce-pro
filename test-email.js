// Quick test script to verify email functionality
// Run with: node test-email.js

const testOrderData = {
  orderNumber: 'ORD-TEST-123',
  customerEmail: 'amgoundesign02@gmail.com', // Must match your Resend account email
  customerName: 'Test Customer',
  items: [
    {
      productName: 'Wireless Headphones',
      quantity: 1,
      price: 29.99,
      total: 29.99
    }
  ],
  pricing: {
    subtotal: 29.99,
    shipping: 0,
    tax: 0,
    total: 29.99
  },
  shippingAddress: {
    street: '123 Test Street',
    city: 'Test City',
    state: 'Test State',
    zipCode: '12345',
    country: 'United States'
  },
  paymentMethod: 'stripe',
  orderDate: new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
};

async function testEmail() {
  try {
    console.log('Testing email API...');
    
    const response = await fetch('http://localhost:3000/api/send-email', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        type: 'order_confirmation',
        orderData: testOrderData
      }),
    });

    const result = await response.json();
    
    if (response.ok) {
      console.log('✅ Email sent successfully!');
      console.log('Result:', result);
    } else {
      console.log('❌ Email failed to send');
      console.log('Error:', result);
    }
  } catch (error) {
    console.error('❌ Test failed:', error);
  }
}

// Only run if this file is executed directly
if (require.main === module) {
  testEmail();
}

module.exports = { testOrderData, testEmail };
