# 🎨 ARTBOT - AI Image Generator

> Transform your words into stunning visuals with cutting-edge AI technology

[![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)](https://github.com/Rhythem2005/ARTBOT)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![React](https://img.shields.io/badge/React-19.1.0-blue)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-7.0.0-green)](https://vitejs.dev/)

## ✨ Features

### 🚀 **Core Functionality**
- **AI-Powered Image Generation**: Convert text prompts into high-quality images
- **User Authentication**: Secure JWT-based login/registration system
- **Credit System**: Manage user credits for image generation
- **Real-time Generation**: Fast image processing with loading states

### 🎨 **Advanced UI/UX**
- **Dark/Light Mode**: Automatic system detection with manual toggle
- **Smooth Animations**: Framer Motion powered transitions
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Glassmorphism Effects**: Modern glass-like UI components
- **Loading States**: Skeleton loaders and shimmer effects

### 🌍 **Internationalization**
- **Multi-language Support**: English, Spanish, French
- **Language Detection**: Automatic browser language detection
- **Easy Translation**: Organized translation keys

### 🔒 **Security & Performance**
- **Rate Limiting**: Prevent API abuse with intelligent limits
- **Input Validation**: Comprehensive form validation
- **Error Boundaries**: Graceful error handling
- **Security Headers**: Helmet.js protection
- **Image Optimization**: Lazy loading and compression

### 📱 **Progressive Web App (PWA)**
- **Offline Support**: Service worker implementation
- **App-like Experience**: Installable web app
- **Push Notifications**: (Ready for implementation)
- **App Shortcuts**: Quick access to features

### 🧪 **Testing & Quality**
- **Unit Tests**: Vitest + React Testing Library
- **Code Formatting**: Prettier + ESLint
- **Type Safety**: TypeScript support
- **Performance Monitoring**: Built-in analytics

### 📊 **Analytics & Monitoring**
- **User Analytics**: Track user interactions
- **Error Tracking**: Comprehensive error logging
- **Performance Metrics**: Monitor app performance
- **A/B Testing Ready**: Event tracking system

## 🛠️ **Tech Stack**

### Frontend
- **React 19.1** - Latest React with concurrent features
- **Vite 7.0** - Lightning fast build tool
- **Tailwind CSS 4.1** - Utility-first CSS framework
- **Framer Motion 12** - Advanced animations
- **React Router 7** - Client-side routing
- **Zustand** - Lightweight state management
- **TanStack Query** - Server state management
- **React Hook Form** - Performant forms
- **Zod** - TypeScript-first schema validation

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **JWT** - Authentication
- **ClipDrop API** - AI image generation
- **Winston** - Logging
- **Helmet** - Security headers

### Development Tools
- **TypeScript** - Type safety
- **Vitest** - Unit testing
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Husky** - Git hooks

## 🚀 **Quick Start**

### Prerequisites
- Node.js 18.0.0 or higher
- npm 9.0.0 or higher
- MongoDB database
- ClipDrop API key

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Rhythem2005/ARTBOT.git
   cd ARTBOT
   ```

2. **Install dependencies**
   ```bash
   # Install client dependencies
   cd client
   npm install

   # Install server dependencies
   cd ../server
   npm install
   ```

3. **Environment Setup**
   
   **Client (.env)**
   ```env
   VITE_BACKEND_URL=http://localhost:3000
   VITE_GA_TRACKING_ID=your_google_analytics_id
   ```
   
   **Server (.env)**
   ```env
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_super_secret_jwt_key
   CLIPDROP_API=your_clipdrop_api_key
   NODE_ENV=development
   PORT=3000
   ```

4. **Start Development Servers**
   ```bash
   # Start server (from server directory)
   npm run dev

   # Start client (from client directory)
   npm run dev
   ```

## 📁 **Project Structure**

```
ARTBOT/
├── client/                 # Frontend React application
│   ├── public/            # Static assets
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Page components
│   │   ├── context/       # React contexts
│   │   ├── hooks/         # Custom React hooks
│   │   ├── utils/         # Utility functions
│   │   ├── tests/         # Test files
│   │   └── assets/        # Images, icons, etc.
│   └── package.json
├── server/                # Backend Node.js application
│   ├── config/           # Configuration files
│   ├── controllers/      # Route controllers
│   ├── middlewares/      # Custom middlewares
│   ├── models/           # Database models
│   ├── routes/           # API routes
│   └── package.json
└── README.md
```

## 🎯 **Available Scripts**

### Client Scripts
```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run test         # Run unit tests
npm run test:ui      # Run tests with UI
npm run lint         # Lint code
npm run format       # Format code with Prettier
npm run type-check   # TypeScript type checking
```

### Server Scripts
```bash
npm start           # Start production server
npm run dev         # Start development server with nodemon
npm run health-check # Check server health
```

## 🔧 **Configuration**

### Customizing Theme
Edit `tailwind.config.js` to customize colors, fonts, and design tokens.

### Adding Languages
1. Add translations to `src/utils/i18n.js`
2. Update language options in `LanguageSelector.jsx`

### API Configuration
Update API endpoints in the environment variables and axios configuration.

## 🧪 **Testing**

```bash
# Run all tests
npm test

# Run tests with coverage
npm run test:coverage

# Run tests in watch mode
npm run test:watch
```

## 📦 **Building for Production**

```bash
# Build client
cd client
npm run build

# Build and start server
cd ../server
npm start
```

## 🌐 **Deployment**

### Frontend (Vercel/Netlify)
1. Connect your GitHub repository
2. Set environment variables
3. Deploy automatically on push

### Backend (Railway/Heroku/DigitalOcean)
1. Set up MongoDB Atlas
2. Configure environment variables
3. Deploy using Docker or direct deployment

## 🤝 **Contributing**

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 **License**

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 **Acknowledgments**

- [ClipDrop API](https://clipdrop.co/) for AI image generation
- [Tailwind CSS](https://tailwindcss.com/) for styling
- [Framer Motion](https://www.framer.com/motion/) for animations
- [React](https://reactjs.org/) team for the amazing framework

## 📞 **Support**

If you have any questions or need help, feel free to:
- Open an issue on GitHub
- Contact: [Your Email]
- Visit: [Your Website]

---

**Made with ❤️ by [Rhythem2005](https://github.com/Rhythem2005)** 


