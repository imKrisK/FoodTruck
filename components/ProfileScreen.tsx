import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { 
  ArrowLeft,
  User,
  MapPin,
  CreditCard,
  Bell,
  Heart,
  Clock,
  Settings,
  HelpCircle,
  LogOut,
  ChevronRight
} from 'lucide-react';
import { Screen, User as UserType } from '../App';

interface ProfileScreenProps {
  navigate: (screen: Screen) => void;
  user: UserType | null;
  onLogout: () => void;
}

const menuItems = [
  { 
    id: 'orders', 
    icon: Clock, 
    title: 'Order History', 
    subtitle: 'View your past orders',
    hasChevron: true 
  },
  { 
    id: 'favorites', 
    icon: Heart, 
    title: 'Favorites', 
    subtitle: 'Your favorite restaurants',
    hasChevron: true 
  },
  { 
    id: 'addresses', 
    icon: MapPin, 
    title: 'Delivery Addresses', 
    subtitle: 'Manage your addresses',
    hasChevron: true 
  },
  { 
    id: 'payment', 
    icon: CreditCard, 
    title: 'Payment Methods', 
    subtitle: 'Cards and digital wallets',
    hasChevron: true 
  },
  { 
    id: 'notifications', 
    icon: Bell, 
    title: 'Notifications', 
    subtitle: 'Manage your preferences',
    hasChevron: true 
  },
  { 
    id: 'settings', 
    icon: Settings, 
    title: 'Settings', 
    subtitle: 'App preferences',
    hasChevron: true 
  },
  { 
    id: 'help', 
    icon: HelpCircle, 
    title: 'Help & Support', 
    subtitle: 'Get help or contact us',
    hasChevron: true 
  }
];

const recentOrders = [
  {
    id: '1',
    restaurant: 'Burger Palace',
    items: 'Classic Cheeseburger, French Fries',
    total: 17.98,
    date: '2024-01-15',
    status: 'Delivered'
  },
  {
    id: '2',
    restaurant: 'Pizza Corner',
    items: 'Margherita Pizza, Garlic Bread',
    total: 24.50,
    date: '2024-01-12',
    status: 'Delivered'
  }
];

export function ProfileScreen({ navigate, user, onLogout }: ProfileScreenProps) {
  const handleMenuItemClick = (itemId: string) => {
    // Handle menu item clicks - could navigate to specific screens
    console.log(`Clicked ${itemId}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white p-4 border-b">
        <Button
          variant="ghost"
          onClick={() => navigate('home')}
          className="mb-4"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back
        </Button>
        <h1 className="text-2xl font-bold">Profile</h1>
      </div>

      <div className="px-4 py-6 space-y-6">
        {/* User Info */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <Avatar className="w-16 h-16">
                <AvatarImage src={user?.avatar} alt={user?.name} />
                <AvatarFallback>
                  <User className="w-8 h-8" />
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h2 className="text-xl font-bold">{user?.name || 'Kris Kelly'}</h2>
                <p className="text-gray-600">{user?.email || 'imkrisk@icloud.com'}</p>
                <p className="text-gray-600">{user?.phone || '+1234567890'}</p>
              </div>
              <Badge className="bg-orange-100 text-orange-700">
                Gold Member
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Recent Orders */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Recent Orders</h3>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => handleMenuItemClick('orders')}
            >
              View All
            </Button>
          </div>
          <div className="space-y-3">
            {recentOrders.map((order) => (
              <Card key={order.id}>
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-semibold">{order.restaurant}</h4>
                      <p className="text-sm text-gray-600">{order.items}</p>
                    </div>
                    <Badge 
                      variant="secondary"
                      className="bg-green-100 text-green-700"
                    >
                      {order.status}
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600">{order.date}</span>
                    <span className="font-semibold">${order.total}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Menu Items */}
        <div className="space-y-2">
          {menuItems.map((item) => {
            const IconComponent = item.icon;
            return (
              <Card key={item.id}>
                <CardContent className="p-0">
                  <Button
                    variant="ghost"
                    onClick={() => handleMenuItemClick(item.id)}
                    className="w-full justify-start p-4 h-auto"
                  >
                    <div className="flex items-center space-x-4 flex-1">
                      <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                        <IconComponent className="w-5 h-5 text-gray-600" />
                      </div>
                      <div className="flex-1 text-left">
                        <h4 className="font-medium">{item.title}</h4>
                        <p className="text-sm text-gray-600">{item.subtitle}</p>
                      </div>
                      {item.hasChevron && (
                        <ChevronRight className="w-5 h-5 text-gray-400" />
                      )}
                    </div>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Logout Button */}
        <Card>
          <CardContent className="p-0">
            <Button
              variant="ghost"
              onClick={onLogout}
              className="w-full justify-start p-4 h-auto text-red-500 hover:text-red-700 hover:bg-red-50"
            >
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                  <LogOut className="w-5 h-5 text-red-500" />
                </div>
                <div className="text-left">
                  <h4 className="font-medium">Logout</h4>
                  <p className="text-sm text-gray-600">Sign out of your account</p>
                </div>
              </div>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}