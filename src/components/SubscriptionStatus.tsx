import React, { useEffect, useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { supabase } from '../lib/supabase'
import { stripeProducts } from '../stripe-config'
import { CircleCheck as CheckCircle, Clock, Circle as XCircle } from 'lucide-react'

interface Subscription {
  subscription_status: string
  price_id: string | null
}

export function SubscriptionStatus() {
  const { user } = useAuth()
  const [subscription, setSubscription] = useState<Subscription | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) {
      setLoading(false)
      return
    }

    fetchSubscription()
  }, [user])

  const fetchSubscription = async () => {
    try {
      const { data, error } = await supabase
        .from('stripe_user_subscriptions')
        .select('subscription_status, price_id')
        .maybeSingle()

      if (error) {
        console.error('Error fetching subscription:', error)
        return
      }

      setSubscription(data)
    } catch (error) {
      console.error('Error fetching subscription:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-1/4 mb-2"></div>
          <div className="h-3 bg-gray-200 rounded w-1/2"></div>
        </div>
      </div>
    )
  }

  if (!subscription || !subscription.price_id) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
        <div className="flex items-center">
          <Clock className="w-5 h-5 text-gray-400 mr-2" />
          <div>
            <h3 className="font-medium text-gray-900">No Active Subscription</h3>
            <p className="text-sm text-gray-500">Purchase a product to get started</p>
          </div>
        </div>
      </div>
    )
  }

  const product = stripeProducts.find(p => p.priceId === subscription.price_id)
  const isActive = subscription.subscription_status === 'active'

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
      <div className="flex items-center">
        {isActive ? (
          <CheckCircle className="w-5 h-5 text-green-500 mr-2" />
        ) : (
          <XCircle className="w-5 h-5 text-red-500 mr-2" />
        )}
        <div>
          <h3 className="font-medium text-gray-900">
            {product ? product.name : 'Unknown Product'}
          </h3>
          <p className="text-sm text-gray-500 capitalize">
            Status: {subscription.subscription_status.replace('_', ' ')}
          </p>
        </div>
      </div>
    </div>
  )
}