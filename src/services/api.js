import axios from 'axios'

// Configure your backend URL here
const API_BASE_URL = 'http://localhost:8000'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Mock data for demonstration when backend is not available
const mockCategories = ['Electronics', 'Food', 'Travel', 'Healthcare', 'Education', 'Entertainment', 'Shopping', 'Utilities', 'Transportation', 'Other']
const mockHistoryData = [
  {
    id: 1,
    text: 'Laptop purchase from Dell Technologies - $1,299',
    category: 'Electronics',
    confidence: 96.5,
    timestamp: new Date(Date.now() - 3600000).toISOString()
  },
  {
    id: 2,
    text: 'Restaurant bill at Italian Bistro - $85.50',
    category: 'Food',
    confidence: 92.3,
    timestamp: new Date(Date.now() - 7200000).toISOString()
  },
  {
    id: 3,
    text: 'Flight booking to New York - $450',
    category: 'Travel',
    confidence: 88.7,
    timestamp: new Date(Date.now() - 10800000).toISOString()
  }
]

export const predictInvoice = async (invoiceData) => {
  try {
    // Try to connect to real backend first
    const response = await api.post('/predict', invoiceData)
    return response.data
  } catch (error) {
    // Fallback to mock response if backend is not available
    console.warn('Backend not available, using mock data')
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // Generate mock prediction based on text content
    const text = invoiceData.text.toLowerCase()
    let category = 'Other'
    let confidence = Math.floor(Math.random() * 20) + 75 // 75-95%
    
    if (text.includes('laptop') || text.includes('computer') || text.includes('phone')) {
      category = 'Electronics'
      confidence = Math.floor(Math.random() * 10) + 90 // 90-99%
    } else if (text.includes('restaurant') || text.includes('food') || text.includes('meal')) {
      category = 'Food'
      confidence = Math.floor(Math.random() * 15) + 85 // 85-99%
    } else if (text.includes('flight') || text.includes('hotel') || text.includes('travel')) {
      category = 'Travel'
      confidence = Math.floor(Math.random() * 15) + 85 // 85-99%
    } else if (text.includes('doctor') || text.includes('hospital') || text.includes('medical')) {
      category = 'Healthcare'
      confidence = Math.floor(Math.random() * 15) + 85 // 85-99%
    } else if (text.includes('book') || text.includes('course') || text.includes('education')) {
      category = 'Education'
      confidence = Math.floor(Math.random() * 15) + 85 // 85-99%
    }
    
    return { category, confidence }
  }
}

export const getHistory = async () => {
  try {
    // Try to connect to real backend first
    const response = await api.get('/history')
    return response.data
  } catch (error) {
    // Fallback to mock data if backend is not available
    console.warn('Backend not available, using mock history data')
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500))
    
    return mockHistoryData
  }
}

export default api