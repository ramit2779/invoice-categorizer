import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { predictInvoice } from '../services/api'

const UploadPage = () => {
  const navigate = useNavigate()
  const [invoiceText, setInvoiceText] = useState('')
  const [selectedFile, setSelectedFile] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [prediction, setPrediction] = useState(null)

  const handleFileUpload = (event) => {
    const file = event.target.files[0]
    if (file) {
      const allowedTypes = ['text/plain', 'application/pdf', 'text/csv']
      if (allowedTypes.includes(file.type) || file.name.endsWith('.txt') || file.name.endsWith('.pdf') || file.name.endsWith('.csv')) {
        setSelectedFile(file)
        setInvoiceText('')
        toast.success(`File "${file.name}" selected successfully!`)
      } else {
        toast.error('Please upload a valid file (.txt, .pdf, or .csv)')
      }
    }
  }

  const handleTextChange = (e) => {
    setInvoiceText(e.target.value)
    setSelectedFile(null)
  }

  const readFileContent = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = (e) => {
        resolve(e.target.result)
      }
      reader.onerror = (error) => {
        reject(error)
      }
      
      if (file.type === 'text/plain' || file.name.endsWith('.txt')) {
        reader.readAsText(file)
      } else if (file.name.endsWith('.csv')) {
        reader.readAsText(file)
      } else {
        // For PDF files, we'll just send the filename for now
        // In a real app, you'd use a PDF parser library
        resolve(`PDF file uploaded: ${file.name}. Please extract text manually or use text input.`)
      }
    })
  }

  const handleSubmit = async () => {
    if (!invoiceText.trim() && !selectedFile) {
      toast.error('Please upload a file or paste invoice text')
      return
    }

    setIsLoading(true)
    setPrediction(null)

    try {
      let textToSend = invoiceText

      if (selectedFile) {
        try {
          textToSend = await readFileContent(selectedFile)
        } catch (error) {
          toast.error('Error reading file. Please try again or use text input.')
          setIsLoading(false)
          return
        }
      }

      const result = await predictInvoice({ text: textToSend })
      setPrediction(result)
      toast.success('Invoice categorized successfully!')
    } catch (error) {
      toast.error(error.message || 'Failed to categorize invoice')
    } finally {
      setIsLoading(false)
    }
  }

  const handleReset = () => {
    setInvoiceText('')
    setSelectedFile(null)
    setPrediction(null)
    setIsLoading(false)
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Upload Invoice</h1>
          <p className="text-gray-600">Upload a file or paste invoice text to categorize it automatically</p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          {/* File Upload Section */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Upload Invoice File
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-primary-400 transition-colors">
              <input
                type="file"
                accept=".txt,.pdf,.csv"
                onChange={handleFileUpload}
                className="hidden"
                id="file-upload"
                disabled={isLoading}
              />
              <label htmlFor="file-upload" className="cursor-pointer">
                <svg className="mx-auto h-12 w-12 text-gray-400 mb-4" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                  <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="text-sm text-gray-600">
                  {selectedFile ? (
                    <span className="text-primary-600 font-medium">Selected: {selectedFile.name}</span>
                  ) : (
                    <>
                      <span className="text-primary-600 font-medium">Click to upload</span> or drag and drop
                      <br />
                      <span className="text-xs text-gray-500">TXT, PDF, or CSV files only</span>
                    </>
                  )}
                </span>
              </label>
            </div>
          </div>

          {/* Divider */}
          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">or</span>
            </div>
          </div>

          {/* Text Input Section */}
          <div className="mb-6">
            <label htmlFor="invoice-text" className="block text-sm font-medium text-gray-700 mb-2">
              Paste Invoice Text
            </label>
            <textarea
              id="invoice-text"
              rows={6}
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 resize-none"
              placeholder="Paste your invoice text here..."
              value={invoiceText}
              onChange={handleTextChange}
              disabled={isLoading || selectedFile}
            />
          </div>

          {/* Submit Button */}
          <div className="flex justify-center space-x-4">
            <button
              onClick={handleSubmit}
              disabled={isLoading || (!invoiceText.trim() && !selectedFile)}
              className="bg-primary-600 text-white px-6 py-3 rounded-md font-medium hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isLoading ? (
                <span className="flex items-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processing...
                </span>
              ) : (
                'Categorize Invoice'
              )}
            </button>

            {prediction && (
              <button
                onClick={handleReset}
                className="bg-gray-600 text-white px-6 py-3 rounded-md font-medium hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-colors"
              >
                Try Another Invoice
              </button>
            )}
          </div>
        </div>

        {/* Results Section */}
        {prediction && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Categorization Result</h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-primary-50 p-4 rounded-lg">
                <h3 className="text-lg font-semibold text-primary-800 mb-2">Predicted Category</h3>
                <p className="text-2xl font-bold text-primary-600">{prediction.category}</p>
              </div>
              
              <div className="bg-green-50 p-4 rounded-lg">
                <h3 className="text-lg font-semibold text-green-800 mb-2">Confidence Score</h3>
                <p className="text-2xl font-bold text-green-600">{prediction.confidence}%</p>
              </div>
            </div>

            {prediction.confidence < 80 && (
              <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <div className="flex">
                  <svg className="h-5 w-5 text-yellow-400 mr-2 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  <p className="text-sm text-yellow-800">
                    Low confidence detected. Consider reviewing the invoice text or trying a different input method.
                  </p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default UploadPage