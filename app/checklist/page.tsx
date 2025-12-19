'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { 
  CheckSquare, 
  Plus, 
  Trash2, 
  Edit, 
  Save, 
  X,
  Star,
  Calendar,
  Tag,
  Search,
  Filter,
  Clock,
  ShoppingCart
} from 'lucide-react'

interface ChecklistItem {
  id: number
  title: string
  description: string
  completed: boolean
  priority: 'low' | 'medium' | 'high'
  category: string
  dueDate: string
  price: number
  link: string
  notes: string
}

export default function ChecklistPage() {
  const [checklists, setChecklists] = useState([
    {
      id: 1,
      name: "Birthday Party Shopping",
      description: "Items needed for Sarah's birthday party",
      items: [
        {
          id: 1,
          title: "Birthday Cake - Chocolate Flavor",
          description: "Large chocolate cake with custom decorations",
          completed: false,
          priority: 'high' as const,
          category: 'Food',
          dueDate: '2024-02-14',
          price: 45.99,
          link: '/product/birthday-cake',
          notes: 'Order 3 days in advance'
        },
        {
          id: 2,
          title: "Party Decorations Bundle",
          description: "Balloons, banners, and table decorations",
          completed: true,
          priority: 'medium' as const,
          category: 'Decorations',
          dueDate: '2024-02-12',
          price: 28.50,
          link: '/product/party-decorations',
          notes: 'Color scheme: pink and gold'
        },
        {
          id: 3,
          title: "Gift Wrap Supplies",
          description: "Wrapping paper, ribbons, and gift bags",
          completed: false,
          priority: 'low' as const,
          category: 'Supplies',
          dueDate: '2024-02-13',
          price: 15.99,
          link: '/product/gift-wrap',
          notes: 'Need various sizes'
        }
      ]
    },
    {
      id: 2,
      name: "Home Office Setup",
      description: "Equipment and supplies for new home office",
      items: [
        {
          id: 4,
          title: "Ergonomic Office Chair",
          description: "Adjustable height with lumbar support",
          completed: false,
          priority: 'high' as const,
          category: 'Furniture',
          dueDate: '2024-02-20',
          price: 299.99,
          link: '/product/office-chair',
          notes: 'Must support 8+ hours of sitting'
        },
        {
          id: 5,
          title: "Desk Organizer Set",
          description: "Pen holders, file organizers, and drawer dividers",
          completed: false,
          priority: 'medium' as const,
          category: 'Organization',
          dueDate: '2024-02-18',
          price: 35.99,
          link: '/product/desk-organizer',
          notes: 'Bamboo material preferred'
        }
      ]
    }
  ])

  const [selectedChecklist, setSelectedChecklist] = useState(checklists[0])
  const [newItemTitle, setNewItemTitle] = useState('')
  const [editingItem, setEditingItem] = useState<number | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterCategory, setFilterCategory] = useState('all')
  const [filterPriority, setFilterPriority] = useState('all')

  const categories = ['all', ...Array.from(new Set(selectedChecklist.items.map(item => item.category)))]
  const priorities = ['all', 'low', 'medium', 'high']

  const toggleItemComplete = (itemId: number) => {
    setSelectedChecklist(prev => ({
      ...prev,
      items: prev.items.map(item =>
        item.id === itemId ? { ...item, completed: !item.completed } : item
      )
    }))
    
    setChecklists(prev => prev.map(checklist =>
      checklist.id === selectedChecklist.id
        ? {
            ...checklist,
            items: checklist.items.map(item =>
              item.id === itemId ? { ...item, completed: !item.completed } : item
            )
          }
        : checklist
    ))
  }

  const addNewItem = () => {
    if (newItemTitle.trim()) {
      const newItem: ChecklistItem = {
        id: Date.now(),
        title: newItemTitle,
        description: '',
        completed: false,
        priority: 'medium',
        category: 'General',
        dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        price: 0,
        link: '',
        notes: ''
      }

      setSelectedChecklist(prev => ({
        ...prev,
        items: [...prev.items, newItem]
      }))

      setChecklists(prev => prev.map(checklist =>
        checklist.id === selectedChecklist.id
          ? { ...checklist, items: [...checklist.items, newItem] }
          : checklist
      ))

      setNewItemTitle('')
    }
  }

  const deleteItem = (itemId: number) => {
    setSelectedChecklist(prev => ({
      ...prev,
      items: prev.items.filter(item => item.id !== itemId)
    }))

    setChecklists(prev => prev.map(checklist =>
      checklist.id === selectedChecklist.id
        ? { ...checklist, items: checklist.items.filter(item => item.id !== itemId) }
        : checklist
    ))
  }

  const filteredItems = selectedChecklist.items.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = filterCategory === 'all' || item.category === filterCategory
    const matchesPriority = filterPriority === 'all' || item.priority === filterPriority
    return matchesSearch && matchesCategory && matchesPriority
  })

  const completedCount = selectedChecklist.items.filter(item => item.completed).length
  const totalCount = selectedChecklist.items.length
  const totalPrice = selectedChecklist.items.reduce((sum, item) => sum + item.price, 0)

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800'
      case 'medium': return 'bg-yellow-100 text-yellow-800'
      case 'low': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold flex items-center">
          <CheckSquare className="w-8 h-8 mr-3 text-orange-600" />
          Shopping Checklists
        </h1>
        <p className="text-gray-600 mt-2">Organize your shopping plans and never forget anything</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar - Checklists */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">My Checklists</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {checklists.map((checklist) => (
                <div
                  key={checklist.id}
                  className={`p-3 rounded-lg cursor-pointer transition-colors ${
                    selectedChecklist.id === checklist.id
                      ? 'bg-orange-100 border-orange-300 border'
                      : 'hover:bg-gray-100'
                  }`}
                  onClick={() => setSelectedChecklist(checklist)}
                >
                  <h3 className="font-medium">{checklist.name}</h3>
                  <p className="text-sm text-gray-600">{checklist.description}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs text-gray-500">
                      {checklist.items.filter(item => item.completed).length}/{checklist.items.length} completed
                    </span>
                    <span className="text-xs font-medium text-orange-600">
                      ${checklist.items.reduce((sum, item) => sum + item.price, 0).toFixed(2)}
                    </span>
                  </div>
                </div>
              ))}
              <Button className="w-full mt-4" variant="outline">
                <Plus className="w-4 h-4 mr-2" />
                New Checklist
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3 space-y-6">
          {/* Checklist Header */}
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4">
                <div>
                  <h2 className="text-2xl font-bold">{selectedChecklist.name}</h2>
                  <p className="text-gray-600">{selectedChecklist.description}</p>
                </div>
                <div className="flex items-center space-x-4 mt-4 md:mt-0">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-orange-600">{completedCount}/{totalCount}</p>
                    <p className="text-sm text-gray-600">Completed</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-green-600">${totalPrice.toFixed(2)}</p>
                    <p className="text-sm text-gray-600">Total Cost</p>
                  </div>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className="bg-orange-600 h-3 rounded-full transition-all"
                  style={{ width: `${totalCount > 0 ? (completedCount / totalCount) * 100 : 0}%` }}
                ></div>
              </div>
            </CardContent>
          </Card>

          {/* Search and Filters */}
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    placeholder="Search items..."
                    className="pl-10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <select
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                >
                  {categories.map(category => (
                    <option key={category} value={category}>
                      {category === 'all' ? 'All Categories' : category}
                    </option>
                  ))}
                </select>
                <select
                  value={filterPriority}
                  onChange={(e) => setFilterPriority(e.target.value)}
                  className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                >
                  {priorities.map(priority => (
                    <option key={priority} value={priority}>
                      {priority === 'all' ? 'All Priorities' : `${priority.charAt(0).toUpperCase() + priority.slice(1)} Priority`}
                    </option>
                  ))}
                </select>
              </div>
            </CardContent>
          </Card>

          {/* Add New Item */}
          <Card>
            <CardContent className="p-6">
              <div className="flex space-x-2">
                <Input
                  placeholder="Add new item to checklist..."
                  value={newItemTitle}
                  onChange={(e) => setNewItemTitle(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addNewItem()}
                />
                <Button onClick={addNewItem}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Item
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Checklist Items */}
          <div className="space-y-4">
            {filteredItems.length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center">
                  <CheckSquare className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No items found</h3>
                  <p className="text-gray-600">Try adjusting your search or filters</p>
                </CardContent>
              </Card>
            ) : (
              filteredItems.map((item) => (
                <Card key={item.id} className={`${item.completed ? 'opacity-75' : ''}`}>
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <Checkbox
                        checked={item.completed}
                        onCheckedChange={() => toggleItemComplete(item.id)}
                        className="mt-1"
                      />
                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h3 className={`font-semibold text-lg ${item.completed ? 'line-through text-gray-500' : ''}`}>
                              {item.title}
                            </h3>
                            {item.description && (
                              <p className="text-gray-600 mt-1">{item.description}</p>
                            )}
                            <div className="flex flex-wrap items-center gap-2 mt-3">
                              <Badge className={getPriorityColor(item.priority)}>
                                {item.priority} priority
                              </Badge>
                              <Badge variant="outline">
                                <Tag className="w-3 h-3 mr-1" />
                                {item.category}
                              </Badge>
                              <Badge variant="outline">
                                <Calendar className="w-3 h-3 mr-1" />
                                {new Date(item.dueDate).toLocaleDateString()}
                              </Badge>
                              {item.price > 0 && (
                                <Badge variant="outline">
                                  <ShoppingCart className="w-3 h-3 mr-1" />
                                  ${item.price.toFixed(2)}
                                </Badge>
                              )}
                            </div>
                            {item.notes && (
                              <p className="text-sm text-gray-500 mt-2">
                                <strong>Notes:</strong> {item.notes}
                              </p>
                            )}
                          </div>
                          <div className="flex space-x-2">
                            {item.link && (
                              <Link href={item.link}>
                                <Button variant="outline" size="sm">
                                  View Product
                                </Button>
                              </Link>
                            )}
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => deleteItem(item.id)}
                              className="text-red-500 hover:text-red-700"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>

          {/* Quick Actions */}
          <Card>
            <CardContent className="p-6">
              <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
                <div className="text-sm text-gray-600">
                  <Clock className="w-4 h-4 inline mr-1" />
                  Last updated: {new Date().toLocaleString()}
                </div>
                <div className="flex space-x-4">
                  <Button variant="outline">
                    Export List
                  </Button>
                  <Button variant="outline">
                    Share Checklist
                  </Button>
                  <Button className="bg-orange-600 hover:bg-orange-700">
                    Add All to Cart
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}