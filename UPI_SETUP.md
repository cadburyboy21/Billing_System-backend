# UPI Configuration Setup

## Quick Setup

Your UPI ID is already configured in the code as a fallback: `7397508715@ptyes`

### Option 1: Use Default (Already Configured)
The system will use `7397508715@ptyes` automatically if no `.env` file is found.

### Option 2: Configure via Environment Variables (Recommended)

Create a `.env` file in the `backend` folder with:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/restaurant_billing

# UPI Payment Configuration
UPI_ID=7397508715@ptyes
UPI_NAME=Restaurant Billing System
```

## Current Configuration

- **UPI ID**: `7397508715@ptyes`
- **UPI Name**: `Restaurant Billing System` (default)

## How It Works

1. When a customer checks out, an order is created
2. The system generates a UPI payment link with:
   - Your UPI ID
   - Order total amount
   - Order ID as transaction note
3. A QR code is generated from this UPI link
4. Customers scan the QR code with any UPI app (PhonePe, Google Pay, Paytm, etc.)
5. Payment opens with the exact amount pre-filled

## Testing

To test the UPI QR code:
1. Create an order in the system
2. Complete checkout
3. Scan the QR code with your UPI app
4. Verify that:
   - UPI ID appears correctly
   - Amount matches the order total
   - Transaction note shows the order ID

## Troubleshooting

If QR code doesn't work:
- Ensure UPI ID format is correct: `number@handle` (e.g., `7397508715@ptyes`)
- Check that the amount is valid (greater than 0)
- Verify your UPI ID is active and can receive payments

