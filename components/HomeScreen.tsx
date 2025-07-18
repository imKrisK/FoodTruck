import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import { 
  Search, 
  MapPin, 
  Star, 
  ShoppingCart, 
  User, 
  Clock,
  Truck
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Screen } from '../App';

interface HomeScreenProps {
  navigate: (screen: Screen) => void;
  cartItemsCount: number;
  onRestaurantSelect: (restaurant: string) => void;
}

const categories = [
  { id: 1, name: 'Burgers', icon: '🍔', color: 'bg-orange-100' },
  { id: 2, name: 'Pizza', icon: '🍕', color: 'bg-red-100' },
  { id: 3, name: 'Asian', icon: '🍜', color: 'bg-yellow-100' },
  { id: 4, name: 'Desserts', icon: '🍰', color: 'bg-pink-100' },
  { id: 5, name: 'Healthy', icon: '🥗', color: 'bg-green-100' },
  { id: 6, name: 'Coffee', icon: '☕', color: 'bg-amber-100' },
];

const restaurants = [
  {
    id: 1,
    name: 'Burger Palace',
    cuisine: 'American',
    rating: 4.5,
    deliveryTime: '25-30 min',
    deliveryFee: 2.99,
    image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400&h=200&fit=crop&crop=center',
    featured: true
  },
  {
    id: 2,
    name: 'Pizza Corner',
    cuisine: 'Italian',
    rating: 4.3,
    deliveryTime: '30-35 min',
    deliveryFee: 1.99,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=200&fit=crop&crop=center',
    featured: true
  },
  {
    id: 3,
    name: 'Sushi Master',
    cuisine: 'Japanese',
    rating: 4.7,
    deliveryTime: '40-45 min',
    deliveryFee: 3.99,
    image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=200&fit=crop&crop=center',
    featured: false
  },
  {
    id: 4,
    name: 'Taco Fiesta',
    cuisine: 'Mexican',
    rating: 4.4,
    deliveryTime: '20-25 min',
    deliveryFee: 2.49,
    image: 'https://images.unsplash.com/photo-1565299585323-38174c9a83ed?w=400&h=200&fit=crop&crop=center',
    featured: false
  }
];

export function HomeScreen({ navigate, cartItemsCount, onRestaurantSelect }: HomeScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);

  const filteredRestaurants = restaurants.filter(restaurant => {
    const matchesSearch = restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         restaurant.cuisine.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  const featuredRestaurants = filteredRestaurants.filter(r => r.featured);
  const allRestaurants = filteredRestaurants;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white px-4 py-4 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <MapPin className="w-5 h-5 text-orange-500" />
            <div>
              <p className="text-sm text-gray-600">Deliver to</p>
              <p className="font-semibold">123 Main Street</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('cart')}
              className="relative"
            >
              <ShoppingCart className="w-6 h-6" />
              {cartItemsCount > 0 && (
                <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center bg-orange-500 text-xs">
                  {cartItemsCount}
                </Badge>
              )}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('profile')}
            >
              <User className="w-6 h-6" />
            </Button>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            placeholder="Search for restaurants or dishes"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 rounded-xl border-gray-200"
          />
        </div>
      </div>

      <div className="px-4 py-6 space-y-6">
        {/* Categories */}
        <div>
          <h2 className="font-semibold mb-4">Categories</h2>
          <div className="grid grid-cols-3 gap-3">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant="ghost"
                onClick={() => setSelectedCategory(
                  selectedCategory === category.id ? null : category.id
                )}
                className={`flex flex-col items-center p-4 h-auto rounded-xl ${
                  selectedCategory === category.id 
                    ? 'bg-orange-100 border border-orange-200' 
                    : 'bg-white border border-gray-200'
                }`}
              >
                <div className={`w-12 h-12 rounded-full ${category.color} flex items-center justify-center mb-2`}>
                  <span className="text-2xl">{category.icon}</span>
                </div>
                <span className="text-sm font-medium">{category.name}</span>
              </Button>
            ))}
          </div>
        </div>

        {/* Featured Restaurants */}
        {featuredRestaurants.length > 0 && (
          <div>
            <h2 className="font-semibold mb-4">Featured Restaurants</h2>
            <div className="space-y-4">
              {featuredRestaurants.map((restaurant) => (
                <Card 
                  key={restaurant.id} 
                  className="overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
                  onClick={() => onRestaurantSelect(restaurant.name)}
                >
                  <div className="relative">
                    <ImageWithFallback
                      src={restaurant.image}
                      alt={restaurant.name}
                      className="w-full h-48 object-cover"
                    />
                    <Badge className="absolute top-3 left-3 bg-orange-500">
                      Featured
                    </Badge>
                  </div>
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-semibold">{restaurant.name}</h3>
                        <p className="text-sm text-gray-600">{restaurant.cuisine}</p>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium">{restaurant.rating}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm text-gray-600">
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>{restaurant.deliveryTime}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Truck className="w-4 h-4" />
                        <span>${restaurant.deliveryFee}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* All Restaurants */}
        <div>
          <h2 className="font-semibold mb-4">All Restaurants</h2>
          <div className="space-y-4">
            {allRestaurants.map((restaurant) => (
              <Card 
                key={restaurant.id} 
                className="overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => onRestaurantSelect(restaurant.name)}
              >
                <div className="flex">
                  <ImageWithFallback
                    src={restaurant.image}
                    alt={restaurant.name}
                    className="w-24 h-24 object-cover"
                  />
                  <CardContent className="flex-1 p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-semibold">{restaurant.name}</h3>
                        <p className="text-sm text-gray-600">{restaurant.cuisine}</p>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium">{restaurant.rating}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm text-gray-600">
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>{restaurant.deliveryTime}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Truck className="w-4 h-4" />
                        <span>${restaurant.deliveryFee}</span>
                      </div>
                    </div>
                  </CardContent>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}