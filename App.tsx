import React, { useState } from 'react';
import { CartProvider, useCart } from './components/CartContext';
import { products } from './data';
import { ProductCard } from './components/ProductCard';
import { CartSidebar } from './components/CartSidebar';
import { CheckoutModal } from './components/CheckoutModal';
import { TierProgressBar } from './components/TierProgressBar';
import { ShoppingCart, Package, Box, Check, Info } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-40 border-b border-gray-100">
      <div className="max-w-3xl mx-auto px-6 py-4 flex justify-between items-center">
        <div>
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Kerala Fresh Fish</h1>
            <p className="text-slate-500 text-sm font-medium">Wholesale Order Form</p>
        </div>
        <div className="hidden sm:block bg-green-50 text-green-700 px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wide border border-green-100">
            No Login Required
        </div>
      </div>
    </header>
  );
};

const StickyFooter = ({ onOpenCart }: { onOpenCart: () => void }) => {
  const { summary } = useCart();
  
  if (summary.items.length === 0) return null;

  return (
    <div className="fixed bottom-6 left-0 right-0 px-4 z-50 pointer-events-none">
        <div className="max-w-3xl mx-auto pointer-events-auto">
            <button 
                onClick={onOpenCart}
                className="w-full bg-slate-900 hover:bg-slate-800 text-white rounded-2xl shadow-2xl shadow-slate-900/20 p-4 flex items-center justify-between transition-transform active:scale-[0.99]"
            >
                <div className="flex flex-col items-start">
                    <span className="text-slate-400 text-xs font-medium uppercase tracking-wider">Estimated Total</span>
                    <div className="flex items-baseline gap-2">
                        <span className="text-xl font-bold text-white">
                            {new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' }).format(summary.subtotal)}
                        </span>
                        <span className="text-slate-400 text-sm">
                            • {summary.totalWeight.toFixed(1)} kg
                        </span>
                    </div>
                </div>
                <div className="flex items-center gap-3 bg-white/10 px-4 py-2 rounded-xl backdrop-blur-sm border border-white/5">
                    <span className="font-bold">Review Order</span>
                    <ShoppingCart className="w-5 h-5" />
                </div>
            </button>
        </div>
    </div>
  );
};

const AppContent = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [packagingType, setPackagingType] = useState<'Thermal Box' | 'Vacuum Pack'>('Thermal Box');

  // Filter products based on the selection
  const filteredProducts = products.filter(p => p.packaging === packagingType);

  return (
    <div className="min-h-screen bg-gray-50 font-sans pb-32">
      <Header />
      
      <main className="max-w-3xl mx-auto px-4 py-8 space-y-8">
        
        {/* Step 1: Packaging Selection */}
        <section>
            <div className="flex items-center gap-2 mb-4 px-1">
                <span className="bg-slate-900 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold">1</span>
                <h2 className="text-lg font-bold text-slate-900">Choose Packaging</h2>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button 
                    onClick={() => setPackagingType('Thermal Box')}
                    className={`relative flex items-center p-5 rounded-2xl border-2 transition-all duration-200 text-left group ${
                        packagingType === 'Thermal Box' 
                        ? 'border-ocean-600 bg-white shadow-lg shadow-ocean-100 ring-1 ring-ocean-600' 
                        : 'border-transparent bg-white shadow-sm hover:bg-gray-50'
                    }`}
                >
                    <div className={`p-3 rounded-xl mr-4 ${packagingType === 'Thermal Box' ? 'bg-ocean-100 text-ocean-700' : 'bg-gray-100 text-gray-500'}`}>
                        <Box className="w-6 h-6" />
                    </div>
                    <div>
                        <span className={`block font-bold text-lg ${packagingType === 'Thermal Box' ? 'text-slate-900' : 'text-slate-600'}`}>Thermal Box</span>
                        <span className="text-sm text-gray-500">Standard bulk packing</span>
                    </div>
                    {packagingType === 'Thermal Box' && (
                        <div className="absolute top-4 right-4 bg-ocean-600 text-white rounded-full p-1">
                            <Check className="w-3 h-3" />
                        </div>
                    )}
                </button>

                <button 
                    onClick={() => setPackagingType('Vacuum Pack')}
                    className={`relative flex items-center p-5 rounded-2xl border-2 transition-all duration-200 text-left group ${
                        packagingType === 'Vacuum Pack' 
                        ? 'border-ocean-600 bg-white shadow-lg shadow-ocean-100 ring-1 ring-ocean-600' 
                        : 'border-transparent bg-white shadow-sm hover:bg-gray-50'
                    }`}
                >
                    <div className={`p-3 rounded-xl mr-4 ${packagingType === 'Vacuum Pack' ? 'bg-ocean-100 text-ocean-700' : 'bg-gray-100 text-gray-500'}`}>
                        <Package className="w-6 h-6" />
                    </div>
                    <div>
                        <span className={`block font-bold text-lg ${packagingType === 'Vacuum Pack' ? 'text-slate-900' : 'text-slate-600'}`}>Vacuum Pack</span>
                        <span className="text-sm text-gray-500">Sealed for extra freshness</span>
                    </div>
                    {packagingType === 'Vacuum Pack' && (
                        <div className="absolute top-4 right-4 bg-ocean-600 text-white rounded-full p-1">
                            <Check className="w-3 h-3" />
                        </div>
                    )}
                </button>
            </div>
        </section>

        {/* Step 2: Pricing Info */}
        <section>
             <div className="flex items-center gap-2 mb-4 px-1">
                <span className="bg-slate-900 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold">2</span>
                <h2 className="text-lg font-bold text-slate-900">Current Pricing Tier</h2>
            </div>
            <TierProgressBar />
        </section>

        {/* Step 3: Product List (Form Style) */}
        <section>
            <div className="flex items-center justify-between mb-4 px-1">
                <div className="flex items-center gap-2">
                    <span className="bg-slate-900 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold">3</span>
                    <h2 className="text-lg font-bold text-slate-900">Order Items</h2>
                </div>
                <span className="text-sm font-medium text-slate-500 bg-white px-3 py-1 rounded-full border border-gray-200 shadow-sm">
                    {filteredProducts.length} Items Available
                </span>
            </div>
            
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                {/* Table Header (Hidden on mobile for cleaner look, handled in card) */}
                <div className="hidden sm:flex bg-gray-50/80 px-6 py-3 border-b border-gray-100 text-xs font-bold uppercase tracking-wider text-slate-500">
                    <div className="flex-1">Fish Variety</div>
                    <div className="w-32 text-right mr-6">Price / kg</div>
                    <div className="w-24 text-center">Quantity</div>
                </div>

                <div className="divide-y divide-gray-100">
                    {filteredProducts.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </section>
      </main>

      <StickyFooter onOpenCart={() => setIsCartOpen(true)} />

      <CartSidebar 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        onCheckout={() => {
            setIsCartOpen(false);
            setIsCheckoutOpen(true);
        }}
      />
      
      <CheckoutModal 
        isOpen={isCheckoutOpen} 
        onClose={() => setIsCheckoutOpen(false)} 
      />
    </div>
  );
};

const App = () => {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
};

export default App;