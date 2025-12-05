
'use client';

import React from 'react';
import { useCart } from './CartContext';
import { PricingTier } from '../types';
import { TrendingDown, Award } from 'lucide-react';

export const TierProgressBar: React.FC = () => {
  const { summary } = useCart();
  const { nextTier, kgToNextTier, tier } = summary;

  // Diamond Tier (Best Price)
  if (tier === PricingTier.Diamond) {
    return (
        <div className="bg-gradient-to-r from-emerald-500 to-teal-600 rounded-2xl p-5 text-white shadow-lg shadow-emerald-500/20">
            <div className="flex items-center gap-4">
                <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm">
                    <Award className="w-8 h-8 text-white" />
                </div>
                <div>
                    <h3 className="font-bold text-lg leading-tight">Best Prices Activated!</h3>
                    <p className="text-emerald-50 opacity-90 text-sm mt-1">You have unlocked the Diamond Tier. Maximum wholesale discounts applied.</p>
                </div>
            </div>
        </div>
    );
  }

  // Generic Tier Progress
  return (
    <div className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm relative overflow-hidden">
        {/* Decorative background accent */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-60"></div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-4 relative z-10">
            {/* Current Status */}
            <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-medium text-slate-500 uppercase tracking-wide">Current Rates</span>
                </div>
                <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-extrabold text-slate-900 uppercase">{tier === 'Base' ? 'Standard' : tier}</span>
                    <span className="text-sm font-medium text-slate-400">Tier</span>
                </div>
            </div>

            {/* Divider */}
            <div className="hidden sm:block w-px h-12 bg-gray-100 mx-2"></div>

            {/* Action / Motivation */}
            {nextTier && (
                 <div className="flex-1 bg-ocean-50 rounded-xl p-3 border border-ocean-100 flex items-start gap-3">
                    <div className="bg-ocean-100 p-2 rounded-lg text-ocean-600 mt-0.5">
                        <TrendingDown className="w-5 h-5" />
                    </div>
                    <div>
                        <p className="text-slate-900 font-bold text-sm">
                            Unlock {nextTier} Prices
                        </p>
                        <p className="text-slate-600 text-sm mt-0.5">
                            Add <span className="font-bold text-ocean-700">{kgToNextTier.toFixed(1)} kg</span> more to reduce the price per kg for ALL items.
                        </p>
                    </div>
                 </div>
            )}
        </div>
    </div>
  );
};
