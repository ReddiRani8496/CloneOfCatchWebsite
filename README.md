# CloneOfCatchWebsite

A modern web application for exploring recipes, cooking products, and culinary content. Built with React, Vite, and Tailwind CSS.

## 🌟 Features

- **Product Range**: Browse various spice products (Single Spices, Whole Spices, Mixed Spices, Gravy, Hing)
- **Recipes Section**: Explore recipes with categories including:
  - Quick and Easy Recipes
  - YouTube Video Tutorials
  - Popular Recipes
  - Favorite Recipes
- **Product Showcase**: Comprehensive product display with detailed information
- **Responsive Design**: Mobile-friendly interface optimized for all devices
- **Interactive Components**: Dynamic video players, recipe cards, and product galleries

## 🛠️ Tech Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **CSS Processing**: PostCSS
- **Linting**: ESLint

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── recipies/       # Recipe-related components
│   ├── Header.jsx
│   ├── Footer.jsx
│   ├── HeroSection.jsx
│   └── ... (other product/feature components)
├── assets/             # Images and media files
├── styles.js           # Style configurations
└── App.jsx            # Main application component
```

## 🚀 Getting Started

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Development

Run the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or the port shown in terminal)

### Build

Create a production build:

```bash
npm run build
```

### Preview

Preview the production build locally:

```bash
npm run preview
```

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📦 Dependencies

Key packages used in this project:

- React - UI library
- Vite - Build tool and dev server
- Tailwind CSS - Utility-first CSS framework

## 🎯 Components Overview

- **Header/Footer**: Navigation and footer sections
- **Product Components**: SingleSpices, WholeSpices, MixedSpices, CookingPaste, Hing, Gavies
- **Recipe Components**: Recipies, RecipeCard, Categories, CuisineGrid, VideoGallery, QuickAndEasy
- **Feature Components**: FeaturesSection, ProductShowcase, CatchKitchen, AboutUs, ContactPage
- **Utility Components**: YouTubePlayer, Card, HeroSection

## 📞 Contact

For questions or support, please reach out through the ContactPage component.

## 📄 License

This project is a clone of Catch website for educational purposes.
