# Deployment Instructions for Invoice Categorizer

## Quick Deployment Options

### Option 1: Development Server (Recommended for testing)
```bash
cd invoice-categorizer
npm install
npm run dev
```
The app will open at: http://localhost:3000

### Option 2: Production Build
```bash
cd invoice-categorizer
npm install
npm run build
npm run preview
```

### Option 3: Use Setup Scripts
**Windows:** Double-click `setup.bat`
**Mac/Linux:** Run `./setup.sh`

## Configuration

1. **Backend Setup**: Update `src/services/api.js` with your backend URL:
   ```javascript
   const API_BASE_URL = 'http://YOUR_BACKEND_IP:PORT'
   ```

2. **Port Configuration**: Default port is 3000, change in `vite.config.js` if needed

## Testing Without Backend

The app includes mock data functionality, so it works immediately for demonstration even without a backend connection.

## Browser Support
- Chrome (recommended)
- Firefox
- Safari
- Edge

## Troubleshooting
- Make sure Node.js (v16+) is installed
- Clear browser cache if styles don't load
- Check console for API connection errors