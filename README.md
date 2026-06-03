# Invoice Categorization System - Frontend

A modern, responsive React application for the Invoice Categorization System that automatically categorizes invoices using NLP and DistilBERT technology.

## Features

- 🏠 **Home Page**: Welcome page with system overview and features
- 📤 **Upload Page**: File upload and text input for invoice categorization
- 📊 **History Page**: View previously categorized invoices with statistics
- 🎨 **Modern UI**: Built with TailwindCSS for a clean, professional design
- 📱 **Responsive**: Works seamlessly on desktop and mobile devices
- 🔄 **Real-time**: Instant categorization with confidence scores
- 🔔 **Notifications**: Toast notifications for user feedback

## Tech Stack

- **React 18** - Frontend framework
- **Vite** - Build tool and development server
- **React Router** - Client-side routing
- **TailwindCSS** - Utility-first CSS framework
- **Axios** - HTTP client for API calls
- **React Hot Toast** - Toast notifications

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure backend URL:**
   Edit `src/services/api.js` and update the `API_BASE_URL`:
   ```javascript
   const API_BASE_URL = 'http://YOUR_BACKEND_IP:PORT'
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

## API Endpoints

The frontend connects to a backend API with the following endpoints:

- `POST /predict` - Submit invoice text for categorization
  - Request: `{ text: "invoice text" }`
  - Response: `{ category: "Electronics", confidence: 96.5 }`

- `GET /history` - Get prediction history
  - Response: Array of prediction objects with timestamps

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.jsx      # Navigation component
│   └── Footer.jsx      # Footer component
├── pages/              # Page components
│   ├── HomePage.jsx    # Landing page
│   ├── UploadPage.jsx  # File upload and categorization
│   └── HistoryPage.jsx # Prediction history
├── services/           # API service functions
│   └── api.js         # Backend API integration
└── App.jsx            # Main application component
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Configuration

### Backend URL
Update the backend URL in `src/services/api.js`:

```javascript
const API_BASE_URL = 'http://your-backend-server:port'
```

### Styling
TailwindCSS configuration is in `tailwind.config.js`. The project uses a blue color palette with custom primary colors.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is developed by Ramit & Arun Eswaran – SRM Institute of Science and Technology.