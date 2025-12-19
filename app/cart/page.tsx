'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { 
  ShoppingCart, 
  Plus, 
  Minus, 
  Trash2, 
  Heart, 
  Shield,
  Truck,
  RefreshCw,
  Tag,
  ChevronRight
} from 'lucide-react'

export default function CartPage() {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Wireless Bluetooth Headphones Premium Noise Cancelling",
      price: 89.99,
      originalPrice: 189.99,
      quantity: 1,
      image: "/api/placeholder/100/100",
      discount: 53,
      inStock: true,
      seller: "TechStore Official",
      shipping: "Free shipping"
    },
    {
      id: 2,
      name: "Smart Watch Series 6 with Health Monitoring",
      price: 249.99,
      originalPrice: 399.99,
      quantity: 2,
      image: "/api/placeholder/100/100",
      discount: 38,
      inStock: true,
      seller: "SmartGadgets Pro",
      shipping: "Free shipping"
    },
    {
      id: 3,
      name: "Ultra-thin Laptop 15.6\" Full HD Display",
      price: 699.99,
      originalPrice: 999.99,
      quantity: 1,
      image: "/api/placeholder/100/100",
      discount: 30,
      inStock: true,
      seller: "Computer World",
      shipping: "$9.99 shipping"
    }
  ])

  const [promoCode, setPromoCode] = useState('')
  const [appliedPromo, setAppliedPromo] = useState('')

  const updateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity < 1) return
    setCartItems(prev => 
      prev.map(item => 
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    )
  }

  const removeFromCart = (id: number) => {
    setCartItems(prev => prev.filter(item => item.id !== id))
  }

  const applyPromoCode = () => {
    if (promoCode.trim()) {
      setAppliedPromo(promoCode)
      setPromoCode('')
    }
  }

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const shipping = cartItems.reduce((sum, item) => {
    if (item.shipping === "Free shipping") return sum
    const shippingCost = parseFloat(item.shipping.replace(/[^0-9.]/g, ''))
    return sum + shippingCost
  }, 0)
  const discount = cartItems.reduce((sum, item) => sum + ((item.originalPrice - item.price) * item.quantity), 0)
  const tax = subtotal * 0.08 // 8% tax
  const total = subtotal + shipping + tax

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold flex items-center">
          <ShoppingCart className="w-8 h-8 mr-3 text-orange-600" />
          Shopping Cart
        </h1>
        <p className="text-gray-600 mt-2">
          {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} in your cart
        </p>
      </div>

      {cartItems.length === 0 ? (
        <div className="text-center py-16">
          <ShoppingCart className="w-16 h-16 mx-auto text-gray-300 mb-4" />
          <h2 className="text-2xl font-semibold mb-2">Your cart is empty</h2>
          <p className="text-gray-600 mb-6">Add some products to get started</p>
          <Link href="/">
            <Button className="bg-orange-600 hover:bg-orange-700">
              Continue Shopping
            </Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <Card key={item.id}>
                <CardContent className="p-6">
                  <div className="flex gap-4">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-24 h-24 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <div className="flex justify-between start">
                        <div className="flex-1">
                          <h3 className="font-semibold mb-2 line-clamp-2">
                            {item.name}
                          </h3>
                          <p className="text-sm text-gray-600 mb-2">Sold by {item.seller}</p>
                          <div className="flex items-center space-x-4 mb-3">
                            <div className="flex items-center space-x-2">
                              <span className="text-lg font-bold text-orange-600">${item.price}</span>
                              {item.originalPrice > item.price && (
                                <span className="text-sm text-gray-500 line-through">${item.originalPrice}</span>
                              )}
                              {item.discount > 0 && (
                                <Badge className="bg-red-600">-{item.discount}%</Badge>
                              )}
                            </div>
                          </div>
                          <p className="text-sm text-green-600">{item.shipping}</p>
                        </div>
                        <div className="flex flex-col items-end space-y-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeFromCart(item.id)}
                            className="text-red-500 hover:text-red-700"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-gray-500 hover:text-red-500"
                          >
                            <Heart className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center space-x-2">
                          <Label htmlFor={`quantity-${item.id}`} className="text-sm">Quantity:</Label>
                          <div className="flex items-center border border-gray-300 rounded-md">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="h-8 w-8 p-0"
                            >
                              <Minus className="w-3 h-3" />
                            </Button>
                            <Input
                              id={`quantity-${item.id}`}
                              type="number"
                              value={item.quantity}
                              onChange={(e) => updateQuantity(item.id, parseInt(e.target.value) || 1)}
                              className="w-16 h-8 text-center border-0"
                              min="1"
                            />
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="h-8 w-8 p-0"
                            >
                              <Plus className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-600">Subtotal</p>
                          <p className="text-lg font-semibold">${(item.price * item.quantity).toFixed(2)}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            {/* Cart Actions */}
            <Card>
              <CardContent className="p-6">
                <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
                  <Link href="/" className="text-orange-600 hover:underline flex items-center">
                    Continue Shopping
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </Link>
                  <div className="flex space-x-4">
                    <Button variant="outline">
                      Save for Later
                    </Button>
                    <Button variant="outline">
                      Clear Cart
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span>Subtotal ({cartItems.reduce((sum, item) => sum + item.quantity, 0)} items)</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-green-600">
                  <span>Discount</span>
                  <span>-${discount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <Separator />
                <div className="flex justify-between text-lg font-semibold">
                  <span>Total</span>
                  <span className="text-orange-600">${total.toFixed(2)}</span>
                </div>
                
                {/* Promo Code */}
                <div className="space-y-2">
                  <Label htmlFor="promo-code">Promo Code</Label>
                  <div className="flex space-x-2">
                    <Input
                      id="promo-code"
                      placeholder="Enter code"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                    />
                    <Button 
                      variant="outline"
                      onClick={applyPromoCode}
                      disabled={!promoCode.trim()}
                    >
                      Apply
                    </Button>
                  </div>
                  {appliedPromo && (
                    <div className="flex items-center justify-between text-sm text-green-600">
                      <span>Code "{appliedPromo}" applied</span>
                      <Button variant="ghost" size="sm" onClick={() => setAppliedPromo('')}>
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    </div>
                  )}
                </div>

                <Button className="w-full bg-orange-600 hover:bg-orange-700" size="lg">
                  Proceed to Checkout
                </Button>
              </CardContent>
            </Card>

            {/* Trust Badges */}
            <Card>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Shield className="w-5 h-5 text-green-600" />
                    <span className="text-sm">Secure checkout</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <RefreshCw className="w-5 h-5 text-blue-600" />
                    <span className="text-sm">30-day returns</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Truck className="w-5 h-5 text-orange-600" />
                    <span className="text-sm">Fast delivery</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Tag className="w-5 h-5 text-purple-600" />
                    <span className="text-sm">Best price guarantee</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Payment Methods */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">Accepted Payment Methods</h3>
                <div className="grid grid-cols-3 gap-2">
                  <div className="bg-gray-100 rounded p-2 text-center text-xs">Visa</div>
                  <div className="bg-gray-100 rounded p-2 text-center text-xs">Mastercard</div>
                  <div className="bg-gray-100 rounded p-2 text-center text-xs">PayPal</div>
                  <div className="bg-gray-100 rounded p-2 text-center text-xs">Amex</div>
                  <div className="bg-gray-100 rounded p-2 text-center text-xs">Discover</div>
                  <div className="bg-gray-100 rounded p-2 text-center text-xs">Apple Pay</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  )
}