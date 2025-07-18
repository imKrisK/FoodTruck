# Interactive Food Delivery App

A modern, responsive food delivery application built with React, TypeScript, and Tailwind CSS. Features include restaurant browsing, cart management, order tracking, and user authentication.

## 🚀 Features

- **Onboarding & Authentication**: Smooth user onboarding experience
- **Restaurant Discovery**: Browse restaurants with ratings and delivery times
- **Menu Browsing**: View detailed menu items with images and descriptions
- **Cart Management**: Add, remove, and modify cart items
- **Order Tracking**: Real-time order status updates
- **User Profile**: Manage user information and preferences
- **Responsive Design**: Mobile-first design that works on all devices

## 🛠️ Tech Stack

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui (built on Radix UI)
- **Icons**: Lucide React
- **State Management**: React Hooks
- **Image Optimization**: Custom ImageWithFallback component

## 📦 Installation

1. **Clone the repository** (if using git):
   ```bash
   git clone <repository-url>
   cd FoodTruck
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser** and navigate to `http://localhost:3000`

## 🏗️ Project Structure

```
FoodTruck/
├── components/          # React components
│   ├── ui/             # Reusable UI components (shadcn/ui)
│   ├── figma/          # Custom Figma components
│   ├── AuthScreen.tsx  # Authentication screen
│   ├── HomeScreen.tsx  # Main dashboard
│   ├── CartScreen.tsx  # Shopping cart
│   └── ...            # Other screen components
├── styles/             # Global styles and CSS
│   └── globals.css     # Tailwind CSS configuration
├── App.tsx            # Main application component
├── main.tsx           # Application entry point
└── ...               # Configuration files
```

## 🎯 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint for code quality

## 🎨 UI Components

This project uses [shadcn/ui](https://ui.shadcn.com/) components, which provide:
- Consistent design system
- Accessibility features
- Dark mode support
- Customizable themes

## 📱 Screen Navigation

The app includes several main screens:
- **Onboarding**: Welcome and app introduction
- **Authentication**: Sign up / Sign in
- **Home**: Restaurant discovery and categories
- **Restaurant**: Menu browsing for selected restaurant
- **Cart**: Shopping cart management
- **Profile**: User profile and settings
- **Order Tracking**: Real-time order status

## 🔧 Configuration

### Tailwind CSS
The app uses a custom Tailwind configuration with design tokens for colors, spacing, and typography. See `tailwind.config.js` for customization options.

### TypeScript
Strict TypeScript configuration is enabled for better development experience and type safety.

### Vite
Fast development server with Hot Module Replacement (HMR) for instant updates during development.

## 🎨 Styling & Theming

The application supports:
- Light and dark themes
- Responsive design for mobile and desktop
- Custom CSS variables for easy theming
- Consistent color palette and typography

## 🚀 Deployment

To deploy the application:

1. **Build for production**:
   ```bash
   npm run build
   ```

2. **Preview the build locally**:
   ```bash
   npm run preview
   ```

3. **Deploy the `dist` folder** to your hosting platform of choice (Vercel, Netlify, etc.)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project includes components from:
- [shadcn/ui](https://ui.shadcn.com/) under [MIT license](https://github.com/shadcn-ui/ui/blob/main/LICENSE.md)
- Photos from [Unsplash](https://unsplash.com) under [Unsplash license](https://unsplash.com/license)

## 🔧 Troubleshooting

### Common Issues

1. **Dependencies not installing**: Clear npm cache and try again
   ```bash
   npm cache clean --force
   npm install
   ```

2. **Build errors**: Ensure all TypeScript errors are resolved
   ```bash
   npm run lint
   ```

3. **Styling issues**: Verify Tailwind CSS is properly configured and imported

### Development Tips

- Use the browser dev tools for responsive design testing
- Check the console for any JavaScript errors
- Ensure all images are optimized for web use
- Test the app on different screen sizes

## 📞 Support

For questions or issues, please refer to the documentation or create an issue in the repository.
