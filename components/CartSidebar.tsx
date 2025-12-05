
'use client';

import React from 'react';
import { useCart } from './CartContext';
import { X, Trash2, ArrowRight, AlertCircle } from 'lucide-react';
import { MIN_ORDER_WEIGHT } from '../constants';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onCheckout: () => void;
}

export const CartSidebar: React.FC<CartSidebarProps> = ({ isOpen, onClose, onCheckout }) => {
  const { summary, removeFromCart } = useCart();
  const formatPrice = (p: number) => new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' }).format(p);

  const isValidOrder = summary.totalWeight >= MIN_ORDER_WEIGHT;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      <div className="absolute inset-y-0 right-0 w-full max-w-md bg-white shadow-xl flex flex-col transform transition-transform duration-300">
        <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-ocean-50">
          <h2 className="text-xl font-bold text-ocean-900">Current Order</h2>
          <button onClick={onClose} className="p-2 hover:bg-white rounded-full transition-colors text-slate-500">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {summary.items.length === 0 ? (
            <div className="text-center text-gray-500 py-10">
              <p>Your cart is empty.</p>
              <button onClick={onClose} className="mt-4 text-ocean-600 underline">Browse Products</button>
            </div>
          ) : (
            summary.items.map((item) => (
              <div key={item.productId} className="flex justify-between items-start border-b border-gray-100 pb-4">
                <div>
                  <h4 className="font-semibold text-slate-800">{item.product.englishName}</h4>
                  <p className="text-sm text-slate-500">{item.product.preparation} • {item.product.packaging}</p>
                  <p className="text-xs text-ocean-600 font-medium mt-1">
                    {formatPrice(item.price)} / kg
                  </p>
                </div>
                <div className="text-right">
                  <div className="font-bold text-slate-900">{item.quantity} kg</div>
                  <div className="font-medium text-slate-600">{formatPrice(item.lineTotal)}</div>
                  <button 
                    onClick={() => removeFromCart(item.productId)}
                    className="text-red-400 text-xs mt-2 hover:text-red-600 flex items-center justify-end gap-1 ml-auto"
                  >
                    <Trash2 className="w-3 h-3" /> Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-6 bg-slate-50 border-t border-slate-200">
          <div className="space-y-2 mb-6">
            <div className="flex justify-between text-slate-600">
              <span>Total Weight</span>
              <span className="font-medium">{summary.totalWeight.toFixed(2)} kg</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>Tier Applied</span>
              <span className="font-medium text-ocean-600 uppercase">{summary.tier}</span>
            </div>
            <div className="flex justify-between text-xl font-bold text-slate-900 pt-2 border-t border-slate-200">
              <span>Total</span>
              <span>{formatPrice(summary.subtotal)}</span>
            </div>
          </div>

          {!isValidOrder && (
            <div className="mb-4 p-3 bg-red-50 text-red-700 text-sm rounded-md flex items-start gap-2">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <p>Minimum order is {MIN_ORDER_WEIGHT}kg. Please add {(MIN_ORDER_WEIGHT - summary.totalWeight).toFixed(1)}kg more.</p>
            </div>
          )}

          <button
            disabled={!isValidOrder}
            onClick={onCheckout}
            className={`w-full py-4 px-6 rounded-lg font-bold text-lg flex items-center justify-center gap-2 transition-all ${
              isValidOrder 
              ? 'bg-ocean-600 hover:bg-ocean-700 text-white shadow-lg hover:shadow-ocean-500/30' 
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            Proceed to Checkout <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
