# Luma Market — E-Commerce UI

A modern e-commerce storefront built with **React 18**, **TypeScript**, **Material UI**, and **Webpack 5**. Features a beautiful custom theme, responsive product grid, category filtering, and a fully functional cart drawer.

![Luma Market](https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=1200&auto=format&fit=crop&q=80)

## Features

- **Custom Material UI Theme** — Premium dark navy & coral color palette with gradient accents
- **Responsive Product Grid** — Adapts from 2 to 5 columns based on screen size
- **Category Filtering** — Filter products by Audio, Wearables, and Home
- **Cart Drawer** — Slide-out cart with quantity controls, item removal, and subtotal
- **Modern UI Components** — Hover effects, smooth transitions, and polished interactions
- **Sticky Header** — Frosted glass effect with cart badge
- **Hero Section** — Gradient backgrounds with floating stats
- **Dark Highlights Section** — Feature cards with icons

## Tech Stack

- React 18
- TypeScript
- Material UI v9
- Webpack 5
- Emotion (CSS-in-JS)

## Getting Started

```bash
# Install dependencies
npm install

# Start development server (http://localhost:8080)
npm run dev

# Build for production
npm run build

# Type check
npm run typecheck
```

## Project Structure

```
src/
├── components/
│   ├── Header.tsx       # Sticky navigation with cart icon
│   ├── Hero.tsx         # Landing section with CTA
│   ├── ProductSection.tsx # Product grid & highlights
│   ├── CartDrawer.tsx   # Slide-out shopping cart
│   └── Footer.tsx       # Site footer with links
├── data/
│   └── products.ts      # Product catalog
├── types.ts             # TypeScript interfaces
├── App.tsx              # Main app with theme & state
└── index.tsx            # Entry point
```

## Customization

### Theme Colors

Edit the theme in `src/App.tsx`:

```typescript
const theme = createTheme({
  palette: {
    primary: { main: '#1a1a2e' },    // Dark navy
    secondary: { main: '#e94560' },   // Coral red
  },
});
```

### Products

Add or modify products in `src/data/products.ts`:

```typescript
{
  id: 'product-id',
  name: 'Product Name',
  tagline: 'Short description',
  price: 99,
  category: 'audio' | 'wearables' | 'home',
  image: 'https://...',
  badge: 'New', // optional
}
```

## Deployment

The production build outputs static files to `dist/`. Deploy to any static host:

- **Vercel** — `vercel --prod`
- **Netlify** — Drag & drop `dist/` folder
- **GitHub Pages** — Set `output.publicPath` in webpack config

## License

MIT
