import React, { useState } from 'react';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface OnboardingScreenProps {
  onGetStarted: () => void;
}

const onboardingSlides = [
  {
    id: 1,
    title: "Fresh & Delicious Food",
    subtitle: "Order your favorite meals from the best restaurants in your area",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=300&h=300&fit=crop&crop=center"
  },
  {
    id: 2,
    title: "Fast Delivery",
    subtitle: "Get your food delivered fast to your doorstep in minutes",
    image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=300&h=300&fit=crop&crop=center"
  },
  {
    id: 3,
    title: "Easy Payment",
    subtitle: "Pay with your preferred method quickly and securely",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300&h=300&fit=crop&crop=center"
  }
];

export function OnboardingScreen({ onGetStarted }: OnboardingScreenProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    if (currentSlide < onboardingSlides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      onGetStarted();
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const currentSlideData = onboardingSlides[currentSlide];

  return (
    <div className="flex flex-col h-screen bg-gradient-to-b from-orange-400 to-orange-500">
      <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
        <div className="mb-12">
          <ImageWithFallback
            src={currentSlideData.image}
            alt={currentSlideData.title}
            className="w-64 h-64 rounded-full object-cover mx-auto shadow-2xl"
          />
        </div>
        
        <div className="text-white space-y-4 max-w-sm">
          <h1 className="text-2xl font-bold">{currentSlideData.title}</h1>
          <p className="text-orange-100 leading-relaxed">
            {currentSlideData.subtitle}
          </p>
        </div>

        <div className="flex space-x-2 mt-8">
          {onboardingSlides.map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full transition-colors ${
                index === currentSlide ? 'bg-white' : 'bg-orange-300'
              }`}
            />
          ))}
        </div>
      </div>

      <div className="p-8 pt-4">
        <div className="flex justify-between items-center mb-4">
          <Button
            variant="ghost"
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className="text-white hover:bg-orange-400 disabled:opacity-50"
          >
            Back
          </Button>
          <Button
            variant="ghost"
            onClick={onGetStarted}
            className="text-white hover:bg-orange-400"
          >
            Skip
          </Button>
        </div>
        
        <Button
          onClick={nextSlide}
          className="w-full bg-white text-orange-500 hover:bg-orange-50 font-semibold py-3 rounded-xl"
          size="lg"
        >
          {currentSlide === onboardingSlides.length - 1 ? 'Get Started' : 'Next'}
        </Button>
      </div>
    </div>
  );
}