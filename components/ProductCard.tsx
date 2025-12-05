
'use client';

import React, { useEffect, useState } from 'react';
import { Product, PricingTier } from '../types';
import { useCart } from './CartContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { cartItems, addToCart, updateQuantity, removeFromCart, summary } = useCart();
  
  // Find current quantity in cart
  const cartItem = cartItems.find(item => item.productId === product.id);
  const currentQty = cartItem ? cartItem.quantity : 0;
  
  // Local state for input field
  const [inputValue, setInputValue] = useState(currentQty > 0 ? currentQty.toString() : '');
  const [isFocused, setIsFocused] = useState(false);

  useEffect(() => {
    setInputValue(currentQty > 0 ? currentQty.toString() : '');
  }, [currentQty]);

  // Determine current price based on global tier
  const getCurrentPrice = () => {
    switch (summary.tier) {
      case PricingTier.Diamond: return product.priceDiamond;
      case PricingTier.Platinum: return product.pricePlatinum;
      case PricingTier.Gold: return product.priceGold;
      default: return product.priceSilver;
    }
  };

  const price = getCurrentPrice();
  const formatPrice = (p: number) => new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' }).format(p);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    
    // Only allow positive numbers or empty string
    if (val !== '' && (parseFloat(val) < 0 || isNaN(parseFloat(val)))) return;

    setInputValue(val);

    const numVal = parseFloat(val);
    if (!isNaN(numVal) && numVal > 0) {
      if (cartItem) {
        updateQuantity(product.id, numVal);
      } else {
        addToCart(product.id, numVal);
      }
    } else {
      if (cartItem) {
        removeFromCart(product.id);
      }
    }
  };

  const handleBlur = () => {
      setIsFocused(false);
      if (inputValue === '' || parseFloat(inputValue) === 0) {
          setInputValue('');
      }
  };

  return (
    <div className={`group relative p-5 transition-colors duration-200 ${currentQty > 0 || isFocused ? 'bg-blue-50/40' : 'hover:bg-gray-50'}`}>
       {/* Active indicator bar on left */}
       <div className={`absolute left-0 top-0 bottom-0 w-1 bg-ocean-500 transition-opacity duration-200 ${currentQty > 0 ? 'opacity-100' : 'opacity-0'}`} />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        
        {/* Product Info */}
        <div className="flex-1 min-w-0">
            <div className="flex items-baseline justify-between sm:justify-start gap-3">
                <h3 className="font-bold text-lg text-slate-900 truncate pr-2">{product.englishName}</h3>
                <span className="sm:hidden font-bold text-ocean-700 bg-ocean-50 px-2 py-0.5 rounded text-sm">
                    {formatPrice(price)}<span className="text-xs font-normal text-ocean-600/70">/kg</span>
                </span>
            </div>
            
            <p className="text-slate-500 font-serif text-lg leading-tight mt-0.5">{product.malayalamName}</p>
            
            <div className="flex items-center gap-2 mt-2">
                <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-600 uppercase tracking-wide">
                    {product.sizeSpec}
                </span>
                <span className="text-gray-300">|</span>
                <span className="text-xs text-gray-400 font-medium">
                    {product.preparation}
                </span>
            </div>
        </div>

        {/* Desktop Price & Mobile Input Section */}
        <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto mt-2 sm:mt-0">
            
            {/* Desktop Price */}
            <div className="hidden sm:block text-right min-w-[100px]">
                <div className={`font-bold text-xl transition-colors ${currentQty > 0 ? 'text-ocean-700' : 'text-slate-700'}`}>
                    {formatPrice(price)}
                </div>
                <div className="text-xs text-gray-400 font-medium uppercase tracking-wide">Per KG</div>
            </div>

            {/* Input Field */}
            <div className={`relative flex items-center transition-all duration-200 rounded-xl ${isFocused ? 'ring-2 ring-ocean-500 shadow-lg shadow-ocean-100' : 'border border-gray-200 shadow-sm bg-white'}`}>
                <input 
                    type="number" 
                    min="0"
                    step="1"
                    placeholder="0"
                    value={inputValue}
                    onChange={handleInputChange}
                    onFocus={() => setIsFocused(true)}
                    onBlur={handleBlur}
                    className="w-24 h-12 text-center text-xl font-bold bg-transparent outline-none rounded-xl text-slate-900 placeholder:text-gray-300"
                />
                <span className="absolute right-3 text-xs font-bold text-gray-400 pointer-events-none uppercase">kg</span>
            </div>
        </div>
      </div>
    </div>
  );
};
