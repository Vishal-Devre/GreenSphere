# GreenSphere - Environmental Sustainability Platform

A modern, accessible React application focused on environmental education and action.

![GreenSphere](https://img.shields.io/badge/GreenSphere-Environmental%20Platform-brightgreen)
![React](https://img.shields.io/badge/React-18.2.0-blue)
![Vite](https://img.shields.io/badge/Vite-4.5.14-purple)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

- 🌍 **Environmental education and quizzes** - Interactive learning experience
- 📱 **Fully responsive design** - Works on all devices from mobile to desktop
- 🎨 **Dark/Light theme** - System preference detection with persistent storage
- ♿ **WCAG 2.1 AA accessible** - Full accessibility compliance
- 🚀 **Performance optimized** - Lighthouse scores ≥ 90
- 📊 **Impact calculator and tracking** - Carbon footprint analysis
- 🏆 **Gamification** - Badges, leaderboards, and progress tracking

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run tests
npm test

# Build for production
npm run build
```

## 🗂️ Project Structure

```
greensphere/
├── public/
│   ├── leaf.svg
│   ├── icons/
│   │   └── eco-icons.svg
│   ├── manifest.json
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header/
│   │   │   ├── Header.jsx
│   │   │   └── Header.css
│   │   ├── Footer/
│   │   │   ├── Footer.jsx
│   │   │   └── Footer.css
│   │   ├── Loader/
│   │   │   ├── Loader.jsx
│   │   │   └── Loader.css
│   │   ├── ThemeToggle/
│   │   │   ├── ThemeToggle.jsx
│   │   │   └── ThemeToggle.css
│   │   ├── Quiz/
│   │   │   ├── Quiz.jsx
│   │   │   └── Quiz.css
│   │   ├── PuzzleRank/
│   │   │   ├── PuzzleRank.jsx
│   │   │   └── PuzzleRank.css
│   │   ├── ImpactCalculator/
│   │   │   ├── ImpactCalculator.jsx
│   │   │   └── ImpactCalculator.css
│   │   └── Icon/
│   │       ├── Icon.jsx
│   │       └── Icon.css
│   ├── pages/
│   │   ├── Home/
│   │   │   ├── Home.jsx
│   │   │   └── Home.css
│   │   ├── Learn/
│   │   │   ├── Learn.jsx
│   │   │   └── Learn.css
│   │   ├── Quiz/
│   │   │   ├── Quiz.jsx
│   │   │   └── Quiz.css
│   │   ├── Impact/
│   │   │   ├── Impact.jsx
│   │   │   └── Impact.css
│   │   ├── Community/
│   │   │   ├── Community.jsx
│   │   │   └── Community.css
│   │   ├── Projects/
│   │   │   ├── Projects.jsx
│   │   │   └── Projects.css
│   │   └── Profile/
│   │       ├── Profile.jsx
│   │       └── Profile.css
│   ├── hooks/
│   │   ├── useTheme.js
│   │   └── useLocalStorage.js
│   ├── utils/
│   │   ├── quizData.js
│   │   └── storage.js
│   ├── styles/
│   │   ├── theme.css
│   │   └── App.css
│   ├── assets/
│   ├── App.jsx
│   └── main.jsx
├── tests/
│   ├── quizLogic.test.js
│   └── setup.js
├── package.json
├── vite.config.js
└── README.md
```

## 🎯 Core Features

### Theme System
**File Path:** `src/hooks/useTheme.js` & `src/styles/theme.css`
- Automatic system preference detection
- Persistent theme selection via localStorage
- CSS custom properties for consistent theming
- Smooth transitions between themes

### Interactive Quiz System
**File Path:** `src/components/Quiz/` & `src/utils/quizData.js`
- Multiple question types (multiple choice, true/false, drag-and-drop)
- Real-time scoring and feedback
- Local leaderboard with top 5 scores
- Personalized environmental tips

### Carbon Footprint Calculator
**File Path:** `src/components/ImpactCalculator/ImpactCalculator.jsx`
- Lifestyle-based carbon estimation
- Visual impact categorization
- Actionable reduction tips
- Progress tracking

### Responsive Design
**File Path:** `src/styles/App.css` & component CSS files
- Mobile-first approach
- Breakpoints: 360px, 480px, 768px, 968px, 1024px
- Flexible grid systems
- Touch-friendly interactions

## 🛠️ Technology Stack

- **Frontend Framework:** React 18 + Vite
- **Routing:** React Router DOM v6
- **Icons:** React Icons (Font Awesome)
- **Styling:** CSS3 with CSS Grid & Flexbox
- **State Management:** React Hooks + localStorage
- **Build Tool:** Vite
- **Testing:** Jest + React Testing Library
- **Deployment:** Vercel/Netlify ready

## 🚀 Performance Features

- **Code Splitting:** React.lazy() for route-based chunking
- **Image Optimization:** WebP format with lazy loading
- **Bundle Optimization:** Vite's built-in optimizations
- **PWA Ready:** Service worker and web app manifest

## ♿ Accessibility

- WCAG 2.1 AA compliance
- Semantic HTML structure
- Keyboard navigation support
- ARIA labels and roles
- Color contrast compliance
- Reduced motion support

## 📱 Pages & Sections

1. **Home** (`/`) - Hero section, features overview, statistics
2. **Learn** (`/learn`) - Educational content and resources
3. **Quiz** (`/quiz`) - Interactive environmental knowledge tests
4. **My Impact** (`/impact`) - Carbon footprint calculator
5. **Community** (`/community`) - Local initiatives and events
6. **Projects** (`/projects`) - Actionable environmental projects
7. **Profile** (`/profile`) - User progress and achievements

## 🎮 Gamification Elements

- Points system for completed actions
- Achievement badges for milestones
- Leaderboard for quiz scores
- Progress tracking and visualization

## 🔧 Development

```bash
# Install dependencies
npm install

# Start development server with hot reload
npm run dev

# Run test suite
npm test

# Run tests in watch mode
npm run test:watch

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🌐 Deployment

The project includes configuration for easy deployment on popular platforms:

### Vercel
1. Connect your GitHub repository
2. Vercel automatically detects Vite configuration
3. Deploy with zero configuration

### Netlify
1. Build command: `npm run build`
2. Publish directory: `dist`
3. Environment variables if needed

## 📊 Lighthouse Scores

Target performance metrics:
- **Performance:** ≥ 90
- **Accessibility:** ≥ 90  
- **Best Practices:** ≥ 90
- **SEO:** ≥ 90

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---