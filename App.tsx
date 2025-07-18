import { useState } from 'react';
import { OnboardingScreen } from './components/OnboardingScreen';
import { AuthScreen } from './components/AuthScreen';
import { HomeScreen } from './components/HomeScreen';
import { RestaurantScreen } from './components/RestaurantScreen';
import { CartScreen } from './components/CartScreen';
import { ProfileScreen } from './components/ProfileScreen';
import { OrderTrackingScreen } from './components/OrderTrackingScreen';

export type Screen = 'onboarding' | 'auth' | 'home' | 'restaurant' | 'cart' | 'profile' | 'tracking';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  restaurant: string;
}

export interface User {
  name: string;
  email: string;
  phone: string;
  avatar: string;
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('onboarding');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [selectedRestaurant, setSelectedRestaurant] = useState<string>('');

  const addToCart = (item: Omit<CartItem, 'quantity'>) => {
    setCartItems(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => 
          i.id === item.id 
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId: string) => {
    setCartItems(prev => prev.filter(i => i.id !== itemId));
  };

  const updateCartQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCartItems(prev => 
      prev.map(i => 
        i.id === itemId 
          ? { ...i, quantity }
          : i
      )
    );
  };

  const navigate = (screen: Screen) => {
    setCurrentScreen(screen);
  };

  const handleAuth = (userData: User) => {
    setUser(userData);
    setIsAuthenticated(true);
    setCurrentScreen('home');
  };

  const handleLogout = () => {
    setUser(null);
    setIsAuthenticated(false);
    setCurrentScreen('onboarding');
    setCartItems([]);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'onboarding':
        return <OnboardingScreen onGetStarted={() => navigate('auth')} />;
      case 'auth':
        return <AuthScreen onAuth={handleAuth} onBack={() => navigate('onboarding')} />;
      case 'home':
        return (
          <HomeScreen 
            navigate={navigate} 
            cartItemsCount={cartItems.length}
            onRestaurantSelect={(restaurant) => {
              setSelectedRestaurant(restaurant);
              navigate('restaurant');
            }}
          />
        );
      case 'restaurant':
        return (
          <RestaurantScreen 
            navigate={navigate}
            restaurantName={selectedRestaurant}
            onAddToCart={addToCart}
            cartItemsCount={cartItems.length}
          />
        );
      case 'cart':
        return (
          <CartScreen 
            navigate={navigate}
            cartItems={cartItems}
            onUpdateQuantity={updateCartQuantity}
            onRemoveItem={removeFromCart}
            onPlaceOrder={() => navigate('tracking')}
          />
        );
      case 'profile':
        return (
          <ProfileScreen 
            navigate={navigate}
            user={user}
            onLogout={handleLogout}
          />
        );
      case 'tracking':
        return (
          <OrderTrackingScreen 
            navigate={navigate}
            cartItems={cartItems}
          />
        );
      default:
        return <HomeScreen navigate={navigate} cartItemsCount={cartItems.length} onRestaurantSelect={() => {}} />;
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white min-h-screen relative">
      {renderScreen()}
    </div>
  );
}