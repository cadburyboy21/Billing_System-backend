// Test script to verify UPI QR code generation
const QRCode = require('qrcode');

const upiId = '7397508715@ptyes';
const upiName = 'Restaurant Billing System';
const amount = 130.00;
const orderId = 'test12345';

// Generate UPI Link
const upiLink = `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(upiName)}&am=${amount.toFixed(2)}&cu=INR&tn=Order${orderId}`;

console.log('=== UPI QR Code Test ===');
console.log('UPI ID:', upiId);
console.log('UPI Name:', upiName);
console.log('Amount:', amount);
console.log('');
console.log('Generated UPI Link:');
console.log(upiLink);
console.log('');

// Test QR code generation
QRCode.toDataURL(upiLink, { width: 300, margin: 2 })
  .then(url => {
    console.log('✅ QR Code generated successfully!');
    console.log('QR Code is a data URL (starts with data:image):', url.substring(0, 50) + '...');
    console.log('');
    console.log('To test:');
    console.log('1. Copy the UPI link above');
    console.log('2. Open it in a browser or UPI app');
    console.log('3. Or scan the QR code with a UPI scanner');
  })
  .catch(err => {
    console.error('❌ Error generating QR code:', err);
  });

