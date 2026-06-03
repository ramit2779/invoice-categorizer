import React, { useState, useEffect } from 'react'
import toast from 'react-hot-toast'
import { getHistory } from '../services/api'

const HistoryPage = () => {
  const [history, setHistory] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchHistory()
  }, [])

  const fetchHistory = async () => {
    try {
      setIsLoading(true)
      const data = await getHistory()
      setHistory(data)
    } catch (error) {
      toast.error(error.message || 'Failed to fetch history')
      setHistory([])
    } finally {
      setIsLoading(false)
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getConfidenceColor = (confidence) => {
    if (confidence >= 90) return 'text-green-600 bg-green-100'
    if (confidence >= 70) return 'text-yellow-600 bg-yellow-100'
    return 'text-red-600 bg-red-100'
  }

  const getCategoryIcon = (category) => {
    const icons = {
      'Electronics': '💻',
      'Food': '🍽️',
      'Travel': '✈️',
      'Healthcare': '🏥',
      'Education': '📚',
      'Entertainment': '🎬',
      'Shopping': '🛍️',
      'Utilities': '💡',
      'Transportation': '🚗',
      'Other': '📄'
    }
    return icons[category] || '📄'
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Prediction History</h1>
            <p className="text-gray-600">View your previously categorized invoices</p>
          </div>
          
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Prediction History</h1>
          <p className="text-gray-600">View your previously categorized invoices</p>
        </div>

        {history.length === 0 ? (
          <div className="text-center py-12">
            <svg className="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l3.5-2 3.5 2 3.5-2 3.5 2z" />
            </svg>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No history found</h3>
            <p className="text-gray-600 mb-4">Start categorizing invoices to see them here</p>
            <button
              onClick={() => window.location.href = '/upload'}
              className="bg-primary-600 text-white px-4 py-2 rounded-md font-medium hover:bg-primary-700 transition-colors"
            >
              Upload First Invoice
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Total Predictions</h3>
                <p className="text-3xl font-bold text-primary-600">{history.length}</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Average Confidence</h3>
                <p className="text-3xl font-bold text-green-600">
                  {Math.round(history.reduce((acc, item) => acc + item.confidence, 0) / history.length)}%
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Unique Categories</h3>
                <p className="text-3xl font-bold text-purple-600">
                  {new Set(history.map(item => item.category)).size}
                </p>
              </div>
            </div>

            {/* History List */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">Recent Predictions</h2>
              </div>
              
              <div className="divide-y divide-gray-200">
                {history.map((item, index) => (
                  <div key={index} className="px-6 py-4 hover:bg-gray-50 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="text-2xl">{getCategoryIcon(item.category)}</div>
                        <div>
                          <h3 className="text-lg font-medium text-gray-900">{item.category}</h3>
                          <p className="text-sm text-gray-500">
                            {item.text?.substring(0, 100)}{item.text?.length > 100 ? '...' : ''}
                          </p>
                          <p className="text-xs text-gray-400 mt-1">{formatDate(item.timestamp)}</p>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getConfidenceColor(item.confidence)}`}>
                          {item.confidence}% confidence
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Refresh Button */}
            <div className="text-center mt-6">
              <button
                onClick={fetchHistory}
                className="bg-primary-600 text-white px-6 py-2 rounded-md font-medium hover:bg-primary-700 transition-colors"
              >
                Refresh History
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default HistoryPage