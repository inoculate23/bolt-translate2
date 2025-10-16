import React from 'react'
import { Link } from 'react-router-dom'
import { Layout } from '../components/Layout'
import { Button } from '../components/ui/Button'
import { CircleCheck as CheckCircle } from 'lucide-react'

export function Success() {
  return (
    <Layout>
      <div className="max-w-md mx-auto text-center space-y-6">
        <div className="flex justify-center">
          <CheckCircle className="w-16 h-16 text-green-500" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Payment Successful!</h1>
          <p className="text-gray-600">
            Thank you for your purchase. Your payment has been processed successfully.
          </p>
        </div>
        <Link to="/">
          <Button>Return to Dashboard</Button>
        </Link>
      </div>
    </Layout>
  )
}