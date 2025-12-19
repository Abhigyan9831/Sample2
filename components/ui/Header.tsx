'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { 
  Search, 
  ShoppingCart, 
  Heart, 
  User, 
  Menu,
  ChevronDown,
  Package,
  Settings,
  LogOut,
  HelpCircle,
  Globe
} from 'lucide-react'

export default function Header() {
  const [cartCount] = useState(3)
  const [wishlistCount] = useState(7)

  const categories = [
    { name: 'Electronics', href: '/category/electronics' },
    { name: 'Fashion', href: '/category/fashion' },
    { name: 'Home & Garden', href: '/category/home-garden' },
    { name: 'Sports & Outdoors', href: '/category/sports' },
    { name: 'Beauty & Health', href: '/category/beauty' },
    { name: 'Toys & Hobbies', href: '/category/toys' },
    { name: 'Automotive', href: '/category/automotive' },
    { name: 'Books & Media', href: '/category/books' },
  ]

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      {/* Top Bar */}
      <div className="bg-black text-white py-2">
        <div className="container mx-auto px-4 flex justify-between items-center text-sm">
          <div className="flex items-center space-x-4">
            <span>Save up to 70% off!</span>
            <Badge className="bg-red-600 text-white">Flash Sale</Badge>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" className="text-white hover:text-orange-400">
              <Globe className="w-4 h-4 mr-1" />
              English
            </Button>
            <Button variant="ghost" size="sm" className="text-white hover:text-orange-400">
              Ship to: China
            </Button>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">Z@</span>
            </div>
            <span className="text-2xl font-bold text-black">Zora</span>
          </Link>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl mx-8">
            <div className="relative">
              <Input
                placeholder="Search products..."
                className="w-full pl-4 pr-12 py-3 border border-gray-300 rounded-full focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
              />
              <Button className="absolute right-1 top-1/2 transform -translate-y-1/2 bg-orange-500 hover:bg-orange-600 rounded-full px-6">
                <Search className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Right Icons */}
          <div className="flex items-center space-x-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center space-x-2 hover:text-orange-500">
                  <User className="w-5 h-5" />
                  <span className="hidden sm:inline">Account</span>
                  <ChevronDown className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuItem asChild>
                  <Link href="/signup" className="w-full">Sign Up</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/login" className="w-full">Login</Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/account" className="w-full">
                    <Package className="w-4 h-4 mr-2" />
                    My Orders
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/account" className="w-full">
                    <Heart className="w-4 h-4 mr-2" />
                    Wishlist
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/account" className="w-full">
                    <Settings className="w-4 h-4 mr-2" />
                    Settings
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <HelpCircle className="w-4 h-4 mr-2" />
                  Help Center
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <LogOut className="w-4 h-4 mr-2" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Link href="/wishlist" className="relative">
              <Button variant="ghost" className="hover:text-orange-500">
                <Heart className="w-5 h-5" />
                {wishlistCount > 0 && (
                  <Badge className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center p-0">
                    {wishlistCount}
                  </Badge>
                )}
              </Button>
            </Link>

            <Link href="/cart" className="relative">
              <Button variant="ghost" className="hover:text-orange-500">
                <ShoppingCart className="w-5 h-5" />
                {cartCount > 0 && (
                  <Badge className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center p-0">
                    {cartCount}
                  </Badge>
                )}
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Category Navigation */}
      <nav className="bg-gray-50 border-t border-gray-200">
        <div className="container mx-auto px-4">
          <div className="flex items-center space-x-8 py-3">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center space-x-2 hover:text-orange-500 font-medium">
                  <Menu className="w-5 h-5" />
                  <span>Categories</span>
                  <ChevronDown className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-64">
                {categories.map((category) => (
                  <DropdownMenuItem key={category.name} asChild>
                    <Link href={category.href} className="w-full">{category.name}</Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Link href="/deals" className="text-gray-700 hover:text-orange-500 font-medium transition-colors">
              Today's Deals
            </Link>
            <Link href="/flash-sale" className="text-gray-700 hover:text-orange-500 font-medium transition-colors">
              Flash Sale
            </Link>
            <Link href="/new-arrivals" className="text-gray-700 hover:text-orange-500 font-medium transition-colors">
              New Arrivals
            </Link>
            <Link href="/best-sellers" className="text-gray-700 hover:text-orange-500 font-medium transition-colors">
              Best Sellers
            </Link>
            <Link href="/brands" className="text-gray-700 hover:text-orange-500 font-medium transition-colors">
              Brands
            </Link>
          </div>
        </div>
      </nav>
    </header>
  )
}