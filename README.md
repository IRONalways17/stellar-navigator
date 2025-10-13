# Stellar Navigator 🌌

A stunning, interactive Next.js 14 application built for the NASA Space Apps Challenge 2025. Experience the cosmos through real NASA data, 3D planetary scenes, and immersive animations.

## ✨ Features

- **🚀 3D Interactive Planets**: React Three Fiber powered planet scenes with orbital animations
- **📡 Live NASA Data**: Real-time integration with NASA APOD and DONKI APIs
- **🌊 Smooth Experience**: Lenis smooth scrolling and Framer Motion animations  
- **📊 Space Weather Dashboard**: Interactive charts showing solar flares and geomagnetic storms
- **🎨 Cosmic Design**: Custom Tailwind animations with aurora and nebula effects
- **⚡ Performance Optimized**: SSR/SSG with hydration-safe rendering

## 🛸 Tech Stack Work

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom cosmic theme
- **3D Graphics**: React Three Fiber + Three.js
- **Animation**: Framer Motion + Lenis smooth scroll
- **Charts**: Chart.js for data visualization
- **Particles**: tsParticles for starfield effects
- **APIs**: NASA APOD & DONKI integration

## 🚀 Quick Start

### Local Development

1. **Clone & Install**
   ```bash
   git clone <repository-url>
   cd stellar-navigator
   npm install
   ```

2. **Environment Setup** (Optional)
   ```bash
   cp .env.example .env.local
   # Add your NASA API key for enhanced data access
   ```

3. **Launch**
   ```bash
   npm run dev
   ```

4. **Visit**: http://localhost:3000

### Production Build
```bash
npm run build
npm start
```

## 🌍 Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Connect to Vercel
3. Deploy automatically

### Environment Variables
- `NASA_API_KEY`: Optional NASA API key for higher rate limits

## 🎯 Project Structure

```
stellar-navigator/
├── app/                    # Next.js 14 App Router
│   ├── api/               # NASA API routes
│   └── page.tsx           # Main landing page
├── components/            # Reusable components
│   ├── sections/         # Page sections
│   ├── three/           # 3D components
│   └── ui/              # UI components
├── lib/                  # Utilities & APIs
└── public/              # Static assets
```

## 🔧 Development Commands

```bash
npm run dev          # Development server
npm run build        # Production build
npm run start        # Production server
npm run lint         # ESLint check
npm run type-check   # TypeScript check
```

## 🌌 Features Deep Dive

### Interactive 3D Planets
- Earth, Mars, and Jupiter with realistic textures
- Orbital mechanics and particle halos
- Hover interactions with emissive lighting

### NASA Data Integration
- **APOD**: Astronomy Picture of the Day
- **DONKI**: Space weather notifications
- Real-time solar flare and geomagnetic storm data

### Performance Optimizations
- Hydration-safe rendering (no SSR/CSR mismatches)
- Optimized particle systems with deterministic generation
- Lazy loading and code splitting

## 🎨 Cosmic Theme

Custom Tailwind configuration with:
- Aurora gradient backgrounds
- Nebula radial gradients  
- Meteor shower animations
- Electric blue & purple accents
- Space-themed typography (Space Grotesk, Space Mono)

## 📱 Responsive Design

Fully responsive across:
- Desktop (1920px+)
- Tablet (768px - 1024px)
- Mobile (320px - 768px)

## 🔒 Security & Best Practices

- TypeScript strict mode
- ESLint configuration
- Environment variable validation
- API rate limiting considerations
- Optimized bundle analysis

## 🚀 NASA Space Apps Challenge 2025

This project demonstrates:
- ✅ Real NASA API integration
- ✅ Interactive data visualization
- ✅ Educational space content
- ✅ Modern web technologies
- ✅ Responsive accessibility

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

MIT License - see LICENSE file for details

## 🙏 Acknowledgments

- NASA for open data APIs
- Three.js community
- Next.js team
- Space enthusiasts worldwide

---

**Built with 💫 for the cosmos**
