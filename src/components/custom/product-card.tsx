'use client'

import Image from 'next/image'
import { ShoppingCart } from 'lucide-react'
import type { Product } from '@/lib/supabase'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="group bg-white rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100">
      {/* Image */}
      <div className="relative h-48 bg-gradient-to-br from-blue-50 to-indigo-50 overflow-hidden">
        {product.image_url ? (
          <Image
            src={product.image_url}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full opacity-20" />
          </div>
        )}
        <div className="absolute top-3 right-3 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-semibold text-blue-600">
          {product.origin}
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
          {product.name}
        </h3>
        
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
          {product.description}
        </p>

        <div className="mb-4">
          <p className="text-xs font-medium text-gray-500 mb-1">Benefícios:</p>
          <p className="text-xs text-gray-600 line-clamp-2">{product.benefits}</p>
        </div>

        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-xs text-gray-500">Quantidade</p>
            <p className="text-sm font-semibold text-gray-900">{product.quantity}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-500">Preço (com frete)</p>
            <p className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              R$ {product.price.toFixed(2)}
            </p>
          </div>
        </div>

        <button className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-medium hover:shadow-lg hover:scale-105 transition-all duration-200 flex items-center justify-center space-x-2">
          <ShoppingCart className="w-4 h-4" />
          <span>Adicionar ao Carrinho</span>
        </button>

        <p className="text-xs text-gray-400 text-center mt-3">
          * Produto para uso pessoal, sem registro ANVISA
        </p>
      </div>
    </div>
  )
}
