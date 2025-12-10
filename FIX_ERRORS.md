# Fixed Server Errors

## Issues Fixed:

### 1. ✅ Port 5000 Already in Use (EADDRINUSE)
**Problem**: Another process was using port 5000
**Solution**: Killed the process (PID 37848) that was blocking the port

### 2. ✅ Deprecated MongoDB Connection Options
**Problem**: `useNewUrlParser` and `useUnifiedTopology` are deprecated in MongoDB Driver v4.0.0+
**Solution**: Removed these deprecated options from `server.js`

## What Was Changed:

### `backend/server.js`
```javascript
// BEFORE (with deprecated options):
mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})

// AFTER (cleaned up):
mongoose.connect(MONGODB_URI)
```

## Now You Can Start the Server:

```bash
cd backend
npm start
```

OR for development with auto-reload:

```bash
npm run dev
```

## If Port 5000 is Still in Use:

If you still get the port error, you can:

1. **Kill all Node processes:**
   ```powershell
   taskkill /F /IM node.exe
   ```

2. **Or use a different port:**
   - Create/edit `backend/.env`:
     ```
     PORT=5001
     ```

## Expected Output:

When you start the server, you should see:
```
MongoDB Connected
Server running on port 5000
```

No more warnings about deprecated options! 🎉



