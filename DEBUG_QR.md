# Debugging QR Code Issues

## Check if QR code is generating UPI link

1. **Check Backend Logs**: When you call the QR endpoint, you should see:
   ```
   Generated UPI Link: upi://pay?pa=7397508715%40ptyes&pn=...
   UPI ID: 7397508715@ptyes
   Order Total: [amount]
   ```

2. **Test the Endpoint Directly**:
   ```bash
   curl http://localhost:5000/api/orders/[ORDER_ID]/qr
   ```

3. **Check Response**: The response should contain:
   ```json
   {
     "success": true,
     "qrCode": "data:image/png;base64,...",
     "upiLink": "upi://pay?pa=7397508715%40ptyes&pn=...",
     "order": {...}
   }
   ```

## Common Issues

### Issue: QR code shows JSON instead of UPI link
**Solution**: Restart the backend server
```bash
cd backend
npm run dev
```

### Issue: QR code doesn't open UPI app
**Check**:
- UPI ID format: Should be `number@handle` (e.g., `7397508715@ptyes`)
- UPI link format: Should start with `upi://pay?`
- Test the UPI link manually in a browser or UPI app

### Issue: Frontend shows old QR code
**Solution**: 
- Clear browser cache
- Hard refresh (Ctrl+Shift+R or Cmd+Shift+R)
- Check browser console for errors

## Verify UPI Link Format

The UPI link should be:
```
upi://pay?pa=7397508715@ptyes&pn=Restaurant%20Billing%20System&am=130.00&cu=INR&tn=Order[ID]
```

You can test this link by:
1. Opening it in a browser
2. Using a QR code scanner that shows the URL
3. Directly pasting in a UPI app

