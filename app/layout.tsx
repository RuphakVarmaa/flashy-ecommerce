import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import CartProvider from '@/components/CartProvider'
import SessionProvider from '@/components/SessionProvider'
import { Toaster } from 'react-hot-toast'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Modern Ecommerce - Fashion & Lifestyle Store',
  description: 'Discover the latest trends in fashion and lifestyle products',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <SessionProvider>
          <CartProvider>
            <Navbar />
            {children}
            <Toaster position="top-right" />
          </CartProvider>
        </SessionProvider>
      </body>
    </html>
  )
}

