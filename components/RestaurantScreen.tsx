import React, { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import { 
  ArrowLeft, 
  Star, 
  Clock, 
  Truck, 
  Plus,
  ShoppingCart,
  Heart
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Screen, CartItem } from '../App';

interface RestaurantScreenProps {
  navigate: (screen: Screen) => void;
  restaurantName: string;
  onAddToCart: (item: Omit<CartItem, 'quantity'>) => void;
  cartItemsCount: number;
}

const menuCategories = ['Popular', 'Burgers', 'Sides', 'Drinks', 'Desserts'];

const menuItems = [
  {
    id: '1',
    name: 'Classic Cheeseburger',
    description: 'Juicy beef patty with cheese, lettuce, tomato, and special sauce',
    price: 12.99,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=200&fit=crop&crop=center',
    category: 'Burgers',
    popular: true,
    spicy: false
  },
  {
    id: '2',
    name: 'BBQ Bacon Burger',
    description: 'Beef patty with BBQ sauce, crispy bacon, onion rings, and cheddar',
    price: 15.99,
    image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=300&h=200&fit=crop&crop=center',
    category: 'Burgers',
    popular: true,
    spicy: false
  },
  {
    id: '3',
    name: 'Spicy Chicken Burger',
    description: 'Crispy chicken breast with spicy mayo, lettuce, and pickles',
    price: 13.99,
    image: 'https://images.unsplash.com/photo-1606755962773-d324e608d3d3?w=300&h=200&fit=crop&crop=center',
    category: 'Burgers',
    popular: false,
    spicy: true
  },
  {
    id: '4',
    name: 'French Fries',
    description: 'Crispy golden fries seasoned with sea salt',
    price: 4.99,
    image: 'https://images.unsplash.com/photo-1576107232684-1279f390859f?w=300&h=200&fit=crop&crop=center',
    category: 'Sides',
    popular: true,
    spicy: false
  },
  {
    id: '5',
    name: 'Onion Rings',
    description: 'Crispy battered onion rings with ranch dipping sauce',
    price: 5.99,
    image: 'https://images.unsplash.com/photo-1639024471283-03518883512d?w=300&h=200&fit=crop&crop=center',
    category: 'Sides',
    popular: false,
    spicy: false
  },
  {
    id: '6',
    name: 'Coca Cola',
    description: 'Refreshing classic Coca Cola',
    price: 2.99,
    image: 'https://images.unsplash.com/photo-1629203851122-3726ecdf080e?w=300&h=200&fit=crop&crop=center',
    category: 'Drinks',
    popular: true,
    spicy: false
  }
];

export function RestaurantScreen({ 
  navigate, 
  restaurantName, 
  onAddToCart, 
  cartItemsCount 
}: RestaurantScreenProps) {
  const [selectedCategory, setSelectedCategory] = useState('Popular');
  const [isFavorite, setIsFavorite] = useState(false);

  const filteredItems = selectedCategory === 'Popular' 
    ? menuItems.filter(item => item.popular)
    : menuItems.filter(item => item.category === selectedCategory);

  const handleAddToCart = (item: typeof menuItems[0]) => {
    onAddToCart({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      restaurant: restaurantName
    });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="relative">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400&h=200&fit=crop&crop=center"
          alt={restaurantName}
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-4 left-4 right-4 flex justify-between">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('home')}
            className="bg-white/80 backdrop-blur-sm"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="flex space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsFavorite(!isFavorite)}
              className="bg-white/80 backdrop-blur-sm"
            >
              <Heart className={`w-5 h-5 ${isFavorite ? 'fill-red-500 text-red-500' : ''}`} />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('cart')}
              className="bg-white/80 backdrop-blur-sm relative"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartItemsCount > 0 && (
                <Badge className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center bg-orange-500 text-xs">
                  {cartItemsCount}
                </Badge>
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Restaurant Info */}
      <div className="px-4 py-6 border-b">
        <h1 className="text-2xl font-bold mb-2">{restaurantName}</h1>
        <p className="text-gray-600 mb-4">American • Fast Food</p>
        
        <div className="flex items-center space-x-6 text-sm">
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="font-medium">4.5</span>
            <span className="text-gray-600">(200+ reviews)</span>
          </div>
          <div className="flex items-center space-x-1">
            <Clock className="w-4 h-4 text-gray-600" />
            <span>25-30 min</span>
          </div>
          <div className="flex items-center space-x-1">
            <Truck className="w-4 h-4 text-gray-600" />
            <span>$2.99</span>
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="px-4 py-4 border-b overflow-x-auto">
        <div className="flex space-x-4 min-w-max">
          {menuCategories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "ghost"}
              onClick={() => setSelectedCategory(category)}
              className={`whitespace-nowrap ${
                selectedCategory === category 
                  ? 'bg-orange-500 text-white' 
                  : 'text-gray-600'
              }`}
            >
              {category}
            </Button>
          ))}
        </div>
      </div>

      {/* Menu Items */}
      <div className="px-4 py-6">
        <div className="space-y-4">
          {filteredItems.map((item) => (
            <Card key={item.id} className="overflow-hidden">
              <CardContent className="p-0">
                <div className="flex">
                  <div className="flex-1 p-4">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold">{item.name}</h3>
                      <div className="flex space-x-1">
                        {item.popular && (
                          <Badge variant="secondary" className="bg-orange-100 text-orange-700">
                            Popular
                          </Badge>
                        )}
                        {item.spicy && (
                          <Badge variant="secondary" className="bg-red-100 text-red-700">
                            🌶️ Spicy
                          </Badge>
                        )}
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                      {item.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-orange-500">
                        ${item.price}
                      </span>
                      <Button
                        onClick={() => handleAddToCart(item)}
                        size="sm"
                        className="bg-orange-500 hover:bg-orange-600 text-white rounded-full"
                      >
                        <Plus className="w-4 h-4 mr-1" />
                        Add
                      </Button>
                    </div>
                  </div>
                  <div className="w-24 h-24 m-4">
                    <ImageWithFallback
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover rounded-lg"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}