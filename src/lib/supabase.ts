import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

// Cria cliente apenas se as variáveis estiverem configuradas
export const supabase = supabaseUrl && supabaseAnonKey 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null

// Helper para verificar se Supabase está configurado
export const isSupabaseConfigured = () => {
  return !!(supabaseUrl && supabaseAnonKey)
}

// Types
export type Product = {
  id: string
  name: string
  description: string
  benefits: string
  origin: string
  quantity: string
  price: number
  image_url?: string
  created_at: string
}

export type UserProfile = {
  id: string
  email: string
  full_name: string
  cpf: string
  address: string
  whatsapp: string
  created_at: string
}

export type Order = {
  id: string
  user_id: string
  status: 'pending' | 'preparing' | 'in_transit' | 'customs' | 'released' | 'delivered'
  total: number
  tracking_code?: string
  created_at: string
}

export type OrderItem = {
  id: string
  order_id: string
  product_id: string
  quantity: number
  price: number
}
