# Fresh Fruit Market - E-Commerce Website

A stylish, modern fruit seller website built with React 19, Tailwind CSS 4, and Node.js/Express. Perfect for a sample DevOps build pipeline.

## 🎨 Design Features

- **Vibrant Modern Marketplace Design**: Energetic fruit-inspired color palette (warm oranges, vibrant reds, fresh greens, sunny yellows)
- **Flashy CSS Animations**: Spring bounces, pulse effects, fade-in animations, and smooth transitions
- **Dynamic Layouts**: Asymmetric grids, hover effects, and interactive elements
- **Responsive Design**: Mobile-first approach with full responsiveness across all devices

## 📁 Project Structure

```
fruit-seller-site/
├── client/                 # React frontend
│   ├── src/
│   │   ├── pages/         # Page components (Home, Shop, About, Contact)
│   │   ├── components/    # Reusable UI components
│   │   ├── App.tsx        # Main app with routing
│   │   ├── main.tsx       # React entry point
│   │   └── index.css      # Global styles and animations
│   ├── index.html         # HTML template
│   └── public/            # Static assets
├── server/                # Express server
│   └── index.ts           # Server configuration
├── package.json           # Dependencies and scripts
└── README.md              # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js 22.13.0+
- pnpm 10.4.1+

### Installation

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start
```

The development server will run on `http://localhost:3000` (or next available port).

## 📄 Pages

### Home Page
- Hero section with featured products
- Benefits showcase (Organic, Fast Delivery, Quality Guaranteed)
- Featured products grid with hover animations
- Call-to-action section
- Footer with links and contact info

### Shop Page
- Product catalog with filtering by category
- Sorting options (Featured, Price, Rating)
- Interactive product cards with hover effects
- Responsive grid layout
- Product ratings and pricing

### About Page
- Company story and mission
- Team showcase
- Core values (Sustainability, Quality, Community)
- Impressive statistics
- Call-to-action

### Contact Page
- Contact form with validation
- Business information cards
- Frequently Asked Questions
- Multiple contact methods
- Call-to-action

## 🎯 Features

- **Client-Side Routing**: Using Wouter for smooth navigation
- **Responsive Components**: Built with shadcn/ui and Tailwind CSS
- **Form Validation**: Contact form with error handling
- **Toast Notifications**: Using Sonner for user feedback
- **Smooth Animations**: Custom CSS keyframes and transitions
- **Modern Typography**: Poppins font family for brand consistency
- **Accessible Design**: Focus states, keyboard navigation, semantic HTML

## 🛠 Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS 4
- **UI Components**: shadcn/ui, Lucide React icons
- **Routing**: Wouter
- **Notifications**: Sonner
- **Build Tool**: Vite
- **Server**: Express.js
- **Package Manager**: pnpm

## 📦 Build & Deploy

### Development
```bash
pnpm dev
```

### Production Build
```bash
pnpm build
pnpm start
```

The build creates:
- `dist/public/` - Static frontend files
- `dist/index.js` - Server bundle

## 🎨 Customization

### Colors
Edit the CSS variables in `client/src/index.css`:
```css
:root {
  --primary: #FF6B35;        /* Warm orange */
  --secondary: #E63946;      /* Vibrant red */
  --accent: #2A9D8F;         /* Fresh green */
  --destructive: #FFB703;    /* Sunny yellow */
  /* ... more colors */
}
```

### Fonts
Google Fonts are imported in `client/index.html`:
```html
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
```

### Animations
Custom animations are defined in `client/src/index.css`:
- `springBounce` - Spring-like button animations
- `fruitPulse` - Pulsing badge effects
- `fadeInUp` - Fade-in with slide-up
- `slideInRight` - Slide-in from left
- `glow` - Glowing effect

## 📝 Git Workflow

### Initial Setup
```bash
git init
git add .
git commit -m "Initial commit: Fresh Fruit Market website"
git remote add origin <your-repo-url>
git push -u origin main
```

### .gitignore
The project includes a comprehensive `.gitignore` that excludes:
- `node_modules/`
- `dist/` and `build/`
- `.env` files
- IDE configuration
- OS files
- Logs

## 🔄 DevOps Pipeline

This project is designed to work with CI/CD pipelines:

1. **Install**: `pnpm install`
2. **Build**: `pnpm build`
3. **Test**: Ready for test suite integration
4. **Deploy**: Serve `dist/` folder or run `pnpm start`

### Docker Example
```dockerfile
FROM node:22-alpine
WORKDIR /app
COPY . .
RUN pnpm install
RUN pnpm build
EXPOSE 3000
CMD ["pnpm", "start"]
```

## 📱 Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🚦 Performance

- Optimized images with responsive sizing
- CSS animations use GPU acceleration
- Efficient component rendering with React 19
- Production build with code splitting ready

## 📄 License

MIT License - Feel free to use this project for your portfolio or commercial purposes.

## 🤝 Contributing

Feel free to fork, modify, and improve this project. Some ideas for enhancements:
- Add shopping cart functionality
- Implement user authentication
- Create product detail pages
- Add payment processing
- Build admin dashboard
- Add product reviews and ratings

## 📞 Support

For questions or issues, refer to the contact page or reach out via email: hello@freshmarket.com

---

**Built with ❤️ for fresh fruit lovers everywhere**
