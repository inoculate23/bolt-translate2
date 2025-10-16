import React from 'react'
import { useAuth } from '../contexts/AuthContext'
import { Layout } from '../components/Layout'
import { ProductCard } from '../components/ProductCard'
import { SubscriptionStatus } from '../components/SubscriptionStatus'
import { stripeProducts } from '../stripe-config'
import { Link } from 'react-router-dom'
import { Button } from '../components/ui/Button'

export function Home() {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="max-w-md w-full text-center space-y-6">
          <h1 className="text-3xl font-bold text-gray-900">Welcome to AI Translator</h1>
          <p className="text-gray-600">
            Sign in to access our advanced AI-powered translation services
          </p>
          <div className="space-y-3">
            <Link to="/login">
              <Button className="w-full">Sign In</Button>
            </Link>
            <Link to="/signup">
              <Button variant="outline" className="w-full">Create Account</Button>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <Layout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome back!</h1>
          <p className="text-gray-600">Manage your AI translation services</p>
        </div>

        <SubscriptionStatus />

        <div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Available Products</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {stripeProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </Layout>
  )
}