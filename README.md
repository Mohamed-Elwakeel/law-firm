# 🏛️ Law Firm Fullstack Website

A modern, multilingual law firm website built with Next.js frontend and Strapi CMS backend. This project provides a professional online presence for law firms with comprehensive service management, team profiles, and client engagement features.

## ✨ Features

- **🌐 Multilingual Support** - English and Arabic language support
- **📱 Responsive Design** - Mobile-first approach with Tailwind CSS
- **⚡ Modern Frontend** - Built with Next.js 15, React 19, and TypeScript
- **🔧 Headless CMS** - Strapi backend for easy content management
- **🎨 Beautiful UI** - Professional design with smooth animations
- **🔍 Advanced Search** - Client and service search functionality
- **📝 Blog System** - Content management for legal articles and updates
- **👥 Team Management** - Professional team member profiles
- **📧 Contact Forms** - Client inquiry and subscription management

## 🚀 Tech Stack

### Frontend

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **State Management**: Redux Toolkit
- **Forms**: Formik + Yup validation
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Internationalization**: next-intl
- **Search**: Fuse.js for fuzzy search

### Backend

- **CMS**: Strapi 5
- **Database**: SQLite (development)
- **API**: RESTful API with TypeScript
- **Authentication**: Strapi Users & Permissions plugin
- **File Upload**: Built-in media management

## 📁 Project Structure

```
lawfirm-fullstack/
├── frontend/                 # Next.js frontend application
│   ├── src/
│   │   ├── app/             # App Router pages
│   │   ├── components/      # Reusable UI components
│   │   ├── hooks/          # Custom React hooks
│   │   ├── store/          # Redux store configuration
│   │   ├── lib/            # Utility functions and API
│   │   └── locales/        # Internationalization files
│   └── public/             # Static assets
├── backend/                 # Strapi CMS backend
│   ├── src/
│   │   ├── api/            # API endpoints
│   │   └── extensions/     # Strapi extensions
│   └── config/             # Strapi configuration
├── scripts/                 # Utility scripts
└── design/                  # Design assets and mockups
```

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Git

### Installation

1. **Clone the repository**

   ```bash
   git clone <your-repo-url>
   cd lawfirm-fullstack
   ```

2. **Install dependencies**

   ```bash
   # Install root dependencies
   npm install

   # Install frontend dependencies
   cd frontend && npm install

   # Install backend dependencies
   cd ../backend && npm install
   ```

3. **Environment Setup**

   ```bash
   # Copy environment files (if they exist)
   cp frontend/.env.example frontend/.env.local
   cp backend/.env.example backend/.env
   ```

4. **Start Development Servers**

   ```bash
   # From root directory - starts both frontend and backend
   npm run dev

   # Or start individually:
   npm run dev:frontend    # Frontend on http://localhost:3000
   npm run dev:backend     # Backend on http://localhost:1337
   ```

## 📋 Available Scripts

### Root Directory

- `npm run dev` - Start both frontend and backend in development mode
- `npm run build` - Build both frontend and backend
- `npm run start` - Start both applications in production mode

### Frontend

- `npm run dev` - Start Next.js development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

### Backend

- `npm run develop` - Start Strapi in development mode
- `npm run build` - Build Strapi admin panel
- `npm run start` - Start Strapi in production mode

## 🌍 Internationalization

The application supports multiple languages through next-intl:

- **English** (`/en`) - Default language
- **Arabic** (`/ar`) - RTL support with proper localization

Language switching is handled automatically based on user preferences and URL structure.

## 🎨 Design System

Built with Tailwind CSS 4, featuring:

- Consistent color palette
- Responsive breakpoints
- Component-based design
- Accessibility-first approach
- Dark/light mode support (planned)

## 📱 Responsive Design

- Mobile-first approach
- Tablet and desktop optimizations
- Touch-friendly interactions
- Optimized images for different screen sizes

## 🔧 Development Guidelines

- **Code Style**: ESLint + Prettier configuration
- **Type Safety**: Full TypeScript implementation
- **Component Architecture**: Reusable, composable components
- **State Management**: Redux Toolkit for global state
- **API Integration**: Axios with proper error handling
- **Testing**: Jest and React Testing Library (planned)

## 🚀 Deployment

### Frontend

- **Vercel**: Optimized for Next.js deployment
- **Netlify**: Alternative deployment option
- **Static Export**: Available for static hosting

### Backend

- **Strapi Cloud**: Managed Strapi hosting
- **Self-hosted**: Docker, Heroku, or VPS
- **Database**: PostgreSQL for production

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

For support and questions:

- Create an issue in the GitHub repository
- Contact the development team
- Check the documentation in the respective directories

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Strapi team for the powerful headless CMS
- Tailwind CSS for the utility-first CSS framework
- The open-source community for inspiration and tools

---

**Built with ❤️ for modern law firm websites**
