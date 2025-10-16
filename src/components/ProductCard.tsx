import React, { useState } from 'react'
import { StripeProduct } from '../stripe-config'
import { Button } from './ui/Button'
import { useAuth } from '../contexts/AuthContext'
import { supabase } from '../lib/supabase'

interface ProductCardProps {
  product: StripeProduct
}

export function ProductCard({ product }: ProductCardProps) {
  const [loading, setLoading] = useState(false)
  const { session } = useAuth()

  const handlePurchase = async () => {
    if (!session) return

    setLoading(true)
    try {
      const response = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/stripe-checkout`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({
          price_id: product.priceId,
          mode: product.mode,
          success_url: `${window.location.origin}/success`,
          cancel_url: `${window.location.origin}/`,
        }),
      })

      const data = await response.json()

      if (data.error) {
        throw new Error(data.error)
      }

      if (data.url) {
        window.location.href = data.url
      }
    } catch (error) {
      console.error('Error creating checkout session:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
      <h3 className="text-xl font-semibold text-gray-900 mb-2">{product.name}</h3>
      <p className="text-gray-600 mb-4">{product.description}</p>
      <div className="flex items-center justify-between">
        <div className="text-2xl font-bold text-gray-900">
          ${product.price}
          <span className="text-sm font-normal text-gray-500 ml-1">{product.currency}</span>
        </div>
        <Button
          onClick={handlePurchase}
          loading={loading}
          disabled={!session}
        >
          {product.mode === 'subscription' ? 'Subscribe' : 'Purchase'}
        </Button>
      </div>
    </div>
  )
}