'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { 
  Heart, 
  ShoppingCart, 
  Star, 
  Trash2, 
  Filter,
  Grid,
  List,
  Search,
  ChevronDown
} from 'lucide-react'

export default function WishlistPage() {
  const [wishlistItems, setWishlistItems] = useState([
    {
      id: 1,
      name: "Wireless Bluetooth Headphones Premium Noise Cancelling",
      price: 89.99,
      originalPrice: 189.99,
      rating: 4.6,
      reviews: 3421,
      image: "/api/placeholder/300/300",
      discount: 53,
      inStock: true,
      addedDate: "2024-01-15"
    },
    {
      id: 2,
      name: "Smart Watch Series 6 with Health Monitoring",
      price: 249.99,
      originalPrice: 399.99,
      rating: 4.8,
      reviews: 1856,
      image: "/api/placeholder/300/300",
      discount: 38,
      inStock: true,
      addedDate: "2024-01-12"
    },
    {
      id: 3,
      name: "Professional DSLR Camera 4K Video Recording",
      price: 899.99,
      originalPrice: 1299.99,
      rating: 4.7,
      reviews: 987,
      image: "/api/placeholder/300/300",
      discount: 31,
      inStock: false,
      addedDate: "2024-01-10"
    },
    {
      id: 4,
      name: "Ultra-thin Laptop 15.6\" Full HD Display",
      price: 699.99,
      originalPrice: 999.99,
      rating: 4.5,
      reviews: 2234,
      image: "/api/placeholder/300/300",
      discount: 30,
      inStock: true,
      addedDate: "2024-01-08"
    },
    {
      id: 5,
      name: "Wireless Gaming Mouse RGB Lighting",
      price: 29.99,
      originalPrice: 59.99,
      rating: 4.4,
      reviews: 4567,
      image: "/api/placeholder/300/300",
      discount: 50,
      inStock: true,
      addedDate: "2024-01-05"
    },
    {
      id: 6,
      name: "Mechanical Keyboard RGB Backlit",
      price: 79.99,
      originalPrice: 129.99,
      rating: 4.6,
      reviews: 1890,
      image: "/api/placeholder/300/300",
      discount: 38,
      inStock: true,
      addedDate: "2024-01-03"
    }
  ])

  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [sortBy, setSortBy] = useState('dateAdded')
  const [searchTerm, setSearchTerm] = useState('')

  const removeFromWishlist = (id: number) => {
    setWishlistItems(prev => prev.filter(item => item.id !== id))
  }

  const addToCart = (id: number) => {
    console.log('Added to cart:', id)
  }

  const filteredItems = wishlistItems.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const sortedItems = [...filteredItems].sort((a, b) => {
    switch (sortBy) {
      case 'priceLow':
        return a.price - b.price
      case 'priceHigh':
        return b.price - a.price
      case 'rating':
        return b.rating - a.rating
      case 'discount':
        return b.discount - a.discount
      case 'dateAdded':
      default:
        return new Date(b.addedDate).getTime() - new Date(a.addedDate).getTime()
    }
  })

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold flex items-center">
              <Heart className="w-8 h-8 mr-3 text-red-500" />
              My Wishlist
            </h1>
            <p className="text-gray-600 mt-2">
              {wishlistItems.length} {wishlistItems.length === 1 ? 'item' : 'items'} saved
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('grid')}
              >
                <Grid className="w-4 h-4" />
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('list')}
              >
                <List className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Search wishlist items..."
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-600">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
            >
              <option value="dateAdded">Date Added</option>
              <option value="priceLow">Price: Low to High</option>
              <option value="priceHigh">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="discount">Biggest Discount</option>
            </select>
          </div>
        </div>
      </div>

      {/* Wishlist Items */}
      {sortedItems.length === 0 ? (
        <div className="text-center py-16">
          <Heart className="w-16 h-16 mx-auto text-gray-300 mb-4" />
          <h2 className="text-2xl font-semibold mb-2">Your wishlist is empty</h2>
          <p className="text-gray-600 mb-6">Start adding items you love to see them here</p>
          <Link href="/">
            <Button className="bg-orange-600 hover:bg-orange-700">
              Start Shopping
            </Button>
          </Link>
        </div>
      ) : (
        <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}>
          {sortedItems.map((item) => (
            <Card key={item.id} className="group hover:shadow-lg transition-shadow">
              <CardContent className="p-4">
                <div className="relative">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className={`w-full object-cover rounded-lg mb-4 ${
                      viewMode === 'grid' ? 'h-48' : 'h-32 w-32 float-left mr-4'
                    }`}
                  />
                  {item.discount > 0 && (
                    <Badge className="absolute top-2 left-2 bg-red-600">
                      -{item.discount}%
                    </Badge>
                  )}
                  {!item.inStock && (
                    <Badge className="absolute top-2 right-2 bg-gray-600">
                      Out of Stock
                    </Badge>
                  )}
                  <Button
                    variant="ghost"
                    size="sm"
                    className="absolute top-2 right-12 bg-white/80 hover:bg-white"
                    onClick={() => removeFromWishlist(item.id)}
                  >
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </Button>
                </div>

                <div className={viewMode === 'list' ? 'overflow-hidden' : ''}>
                  <h3 className="font-semibold mb-2 group-hover:text-orange-600 transition-colors line-clamp-2">
                    {item.name}
                  </h3>
                  
                  <div className="flex items-center space-x-2 mb-2">
                    <div className="flex items-center">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm ml-1">{item.rating}</span>
                    </div>
                    <span className="text-sm text-gray-500">({item.reviews})</span>
                  </div>

                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <span className="text-xl font-bold text-orange-600">${item.price}</span>
                      {item.originalPrice > item.price && (
                        <span className="text-sm text-gray-500 line-through ml-2">${item.originalPrice}</span>
                      )}
                    </div>
                  </div>

                  <div className="text-xs text-gray-500 mb-3">
                    Added on {new Date(item.addedDate).toLocaleDateString()}
                  </div>

                  <div className="flex space-x-2">
                    <Button 
                      className={`flex-1 ${item.inStock ? 'bg-orange-600 hover:bg-orange-700' : 'bg-gray-400 cursor-not-allowed'}`}
                      disabled={!item.inStock}
                      onClick={() => addToCart(item.id)}
                    >
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      {item.inStock ? 'Add to Cart' : 'Out of Stock'}
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => removeFromWishlist(item.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Summary Section */}
      {wishlistItems.length > 0 && (
        <Card className="mt-8">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div>
                <h3 className="text-lg font-semibold mb-2">Wishlist Summary</h3>
                <p className="text-gray-600">
                  Total value: ${wishlistItems.reduce((sum, item) => sum + item.originalPrice, 0).toFixed(2)}
                </p>
                <p className="text-green-600">
                  You save: ${wishlistItems.reduce((sum, item) => sum + (item.originalPrice - item.price), 0).toFixed(2)}
                </p>
              </div>
              <div className="flex space-x-4 mt-4 md:mt-0">
                <Button variant="outline">
                  Share Wishlist
                </Button>
                <Button className="bg-orange-600 hover:bg-orange-700">
                  Add All to Cart
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}