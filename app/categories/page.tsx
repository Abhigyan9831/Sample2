import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Smartphone, Laptop, Shirt, Home, Dumbbell, Car, Book } from 'lucide-react'

export default function CategoriesPage() {
  const categories = [
    {
      id: 'electronics',
      name: 'Electronics',
      icon: <Smartphone className="w-8 h-8" />,
      description: 'Smartphones, laptops, tablets, and more',
      productCount: 1250
    },
    {
      id: 'fashion',
      name: 'Fashion',
      icon: <Shirt className="w-8 h-8" />,
      description: 'Clothing, shoes, accessories for all styles',
      productCount: 890
    },
    {
      id: 'home-garden',
      name: 'Home & Garden',
      icon: <Home className="w-8 h-8" />,
      description: 'Furniture, decor, and outdoor essentials',
      productCount: 567
    },
    {
      id: 'sports',
      name: 'Sports & Outdoors',
      icon: <Dumbbell className="w-8 h-8" />,
      description: 'Athletic wear and fitness equipment',
      productCount: 432
    },
    {
      id: 'beauty',
      name: 'Beauty & Health',
      icon: <Shirt className="w-8 h-8" />,
      description: 'Skincare, makeup, and personal care',
      productCount: 345
    },
    {
      id: 'toys',
      name: 'Toys & Hobbies',
      icon: <Book className="w-8 h-8" />,
      description: 'Educational toys and games for all ages',
      productCount: 678
    },
    {
      id: 'automotive',
      name: 'Automotive',
      icon: <Car className="w-8 h-8" />,
      description: 'Car parts, accessories, and maintenance',
      productCount: 234
    },
    {
      id: 'books',
      name: 'Books & Media',
      icon: <Book className="w-8 h-8" />,
      description: 'Fiction, non-fiction, and educational materials',
      productCount: 456
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Shop by Category</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Browse our wide selection of products organized by category
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Card key={category.id} className="group hover:shadow-lg transition-all cursor-pointer">
              <CardContent className="p-6">
                <div className="flex items-center justify-center mb-4 h-32 bg-gray-100 rounded-lg">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2 text-center group-hover:text-orange-600 transition-colors">
                  {category.name}
                </h3>
                <p className="text-gray-600 text-center mb-3">
                  {category.description}
                </p>
                <div className="flex items-center justify-between mb-4">
                  <Badge variant="secondary">
                    {category.productCount} Products
                  </Badge>
                  <Button size="sm" className="bg-orange-600 hover:bg-orange-700 text-white">
                    Shop Now
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Featured Categories */}
        <Card className="mt-12">
          <CardContent className="p-6">
            <h2 className="text-2xl font-bold text-center text-orange-600 mb-6">Featured Categories</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {['Electronics', 'Fashion', 'Home & Garden', 'Sports & Outdoors'].map((featuredCat) => (
                <div key={featuredCat} className="text-center p-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    {featuredCat === 'Electronics' && <Smartphone className="w-6 h-6 text-orange-600" />}
                    {featuredCat === 'Fashion' && <Shirt className="w-6 h-6 text-pink-600" />}
                    {featuredCat === 'Home & Garden' && <Home className="w-6 h-6 text-green-600" />}
                    {featuredCat === 'Sports & Outdoors' && <Dumbbell className="w-6 h-6 text-blue-600" />}
                  </div>
                  <h3 className="font-semibold text-gray-900">{featuredCat}</h3>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}