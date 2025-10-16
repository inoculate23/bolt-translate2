export interface StripeProduct {
  id: string
  priceId: string
  name: string
  description: string
  price: number
  currency: string
  mode: 'payment' | 'subscription'
}

export const stripeProducts: StripeProduct[] = [
  {
    id: 'prod_TCv0brKKIDrVVV',
    priceId: 'price_1SGVAiGnYINWwxP601VA9CnM',
    name: 'AI Translator',
    description: 'Advanced AI-powered translation service with support for multiple languages and real-time translation capabilities.',
    price: 29.99,
    currency: 'USD',
    mode: 'payment'
  }
]