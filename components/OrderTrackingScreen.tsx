import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { 
  ArrowLeft,
  Clock,
  CheckCircle,
  MapPin,
  Phone,
  MessageCircle
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Screen, CartItem } from '../App';

interface OrderTrackingScreenProps {
  navigate: (screen: Screen) => void;
  cartItems: CartItem[];
}

const orderStatuses = [
  { id: 1, title: 'Order Confirmed', description: 'Your order has been confirmed', completed: true },
  { id: 2, title: 'Preparing Food', description: 'Restaurant is preparing your food', completed: true },
  { id: 3, title: 'Out for Delivery', description: 'Your order is on the way', completed: true },
  { id: 4, title: 'Delivered', description: 'Order delivered successfully', completed: false }
];

export function OrderTrackingScreen({ navigate, cartItems }: OrderTrackingScreenProps) {
  const [currentStep, setCurrentStep] = useState(3);
  const [estimatedTime, setEstimatedTime] = useState(12);
  const [progress, setProgress] = useState(75);

  useEffect(() => {
    // Simulate order progress
    const interval = setInterval(() => {
      setEstimatedTime(prev => {
        if (prev > 0) {
          return prev - 1;
        }
        return 0;
      });
      
      if (progress < 100) {
        setProgress(prev => Math.min(prev + 5, 100));
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [progress]);

  const orderTotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0) + 2.99 + 1.50;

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
          Back to Home
        </Button>
        <h1 className="text-2xl font-bold">Order Tracking</h1>
        <p className="text-gray-600">Order #12345</p>
      </div>

      <div className="px-4 py-6 space-y-6">
        {/* Delivery Status */}
        <Card>
          <CardContent className="p-6">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-orange-500" />
              </div>
              <h2 className="text-xl font-bold mb-2">Your order is on the way!</h2>
              <p className="text-gray-600">
                Estimated delivery: {estimatedTime} minutes
              </p>
            </div>

            <div className="mb-4">
              <Progress value={progress} className="w-full h-2" />
            </div>

            <div className="space-y-4">
              {orderStatuses.map((status, index) => (
                <div key={status.id} className="flex items-center space-x-4">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    index < currentStep 
                      ? 'bg-green-500' 
                      : index === currentStep 
                        ? 'bg-orange-500' 
                        : 'bg-gray-200'
                  }`}>
                    {index < currentStep ? (
                      <CheckCircle className="w-5 h-5 text-white" />
                    ) : (
                      <div className={`w-3 h-3 rounded-full ${
                        index === currentStep ? 'bg-white' : 'bg-gray-400'
                      }`} />
                    )}
                  </div>
                  <div className="flex-1">
                    <h3 className={`font-medium ${
                      index <= currentStep ? 'text-gray-900' : 'text-gray-400'
                    }`}>
                      {status.title}
                    </h3>
                    <p className={`text-sm ${
                      index <= currentStep ? 'text-gray-600' : 'text-gray-400'
                    }`}>
                      {status.description}
                    </p>
                  </div>
                  {index === currentStep && (
                    <Badge className="bg-orange-100 text-orange-700">
                      In Progress
                    </Badge>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Delivery Person */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-4">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=center"
                alt="Delivery person"
                className="w-12 h-12 rounded-full object-cover"
              />
              <div className="flex-1">
                <h3 className="font-semibold">Mike Johnson</h3>
                <p className="text-sm text-gray-600">Your delivery partner</p>
                <div className="flex items-center space-x-1 mt-1">
                  <span className="text-xs text-yellow-600">★★★★★</span>
                  <span className="text-xs text-gray-600">4.9 (500+ deliveries)</span>
                </div>
              </div>
              <div className="flex space-x-2">
                <Button size="sm" variant="outline" className="rounded-full">
                  <Phone className="w-4 h-4" />
                </Button>
                <Button size="sm" variant="outline" className="rounded-full">
                  <MessageCircle className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Delivery Address */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <MapPin className="w-5 h-5 text-blue-500" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold mb-1">Delivery Address</h3>
                <p className="text-gray-600">123 Main Street</p>
                <p className="text-gray-600">New York, NY 10001</p>
                <p className="text-sm text-gray-500 mt-2">
                  Apartment 4B, Ring the doorbell
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Order Summary */}
        <Card>
          <CardContent className="p-4">
            <h3 className="font-semibold mb-4">Order Summary</h3>
            <div className="space-y-3">
              {cartItems.map((item) => (
                <div key={item.id} className="flex items-center space-x-3">
                  <ImageWithFallback
                    src={item.image}
                    alt={item.name}
                    className="w-12 h-12 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h4 className="font-medium">{item.name}</h4>
                    <p className="text-sm text-gray-600">{item.restaurant}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{item.quantity}x</p>
                    <p className="text-sm text-gray-600">${item.price}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="border-t pt-4 mt-4">
              <div className="flex justify-between font-bold">
                <span>Total Paid</span>
                <span className="text-orange-500">${orderTotal.toFixed(2)}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="space-y-3 pb-6">
          <Button
            variant="outline"
            className="w-full rounded-xl"
            onClick={() => navigate('home')}
          >
            Order Again
          </Button>
          <Button
            variant="ghost"
            className="w-full text-gray-600"
          >
            Need Help?
          </Button>
        </div>
      </div>
    </div>
  );
}