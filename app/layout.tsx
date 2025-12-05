
import React from 'react';
import { CartProvider } from '../components/CartContext';

export const metadata = {
  title: 'Kerala Fresh Fish - Wholesale',
  description: 'B2B Wholesale Fish Ordering System',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Using CDN for simplicity in this demo environment. 
            In a production Next.js app, you would use tailwind.css import */}
        <script src="https://cdn.tailwindcss.com"></script>
        <script dangerouslySetInnerHTML={{
          __html: `
            tailwind.config = {
              theme: {
                extend: {
                  colors: {
                    ocean: {
                      50: '#f0f9ff',
                      100: '#e0f2fe',
                      500: '#0ea5e9',
                      600: '#0284c7',
                      800: '#075985',
                      900: '#0c4a6e',
                    },
                  }
                }
              }
            }
          `
        }} />
      </head>
      <body className="bg-gray-50 text-slate-800">
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
