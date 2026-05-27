import type { Product } from './data/products'

export type CartItem = Product & { quantity: number }

export type Address = {
  fullName: string
  phone: string
  line1: string
  city: string
  state: string
  pincode: string
}

export type Order = {
  id: string
  items: CartItem[]
  total: number
  address: Address
  paymentMethod: 'card' | 'upi' | 'cod'
  placedAt: string
}

export type ToastMsg = {
  id: number
  text: string
  type: 'success' | 'info' | 'error'
}
